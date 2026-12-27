'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Rental, DepositFilter, TermFilter, TypeFilter,
  matchesDeposit, matchesTerm, matchesType, sortRentals,
} from '@/lib/rentals';
import { FILTER_KEYS, filtersFromSearch, filtersToParams, selectionShareText, selectionShareUrl } from '@/lib/share';
import RentalCard from './RentalCard';
import ShareButton from './ShareButton';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export default function RentalFeed({ rentals }: { rentals: Rental[] }) {
  const [beds, setBeds] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [deposit, setDeposit] = useState<DepositFilter>('');
  const [term, setTerm] = useState<TermFilter>('');
  const [type, setType] = useState<TypeFilter>('');
  const [open, setOpen] = useState(false); // только телефон: фильтры свёрнуты в кнопку
  const ready = useRef(false);             // первый проход эффекта записи пропускаем, чтобы не стереть фильтры из адреса

  // Фильтры из адреса: /arenda?spalni=2&do=6000&zalog=1&srok=dolgo&tip=kvartira.
  // Читаем на клиенте (HTML на сервере остаётся полным списком для поисковиков).
  useIsoLayoutEffect(() => {
    const f = filtersFromSearch(window.location.search);
    setBeds(f.beds); setMaxPrice(f.maxPrice); setDeposit(f.deposit); setTerm(f.term); setType(f.type);
    if (Object.values(f).some(Boolean)) setOpen(true);
  }, []);

  // Выбор фильтров пишем в адрес через replaceState: «Назад» уводит со страницы, а не листает фильтры.
  useEffect(() => {
    if (!ready.current) { ready.current = true; return; }   // первый проход (до применения адреса) адрес не трогает
    const p = new URLSearchParams(window.location.search);
    FILTER_KEYS.forEach((k) => p.delete(k));
    filtersToParams({ beds, maxPrice, deposit, term, type }).forEach((v, k) => p.set(k, v));
    const qs = p.toString();
    const next = window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash;
    if (next !== window.location.pathname + window.location.search + window.location.hash) window.history.replaceState(window.history.state, '', next);
  }, [beds, maxPrice, deposit, term, type]);

  const bedOptions = useMemo(() => Array.from(new Set(rentals.map((r) => r.bedrooms).filter((b): b is number => b != null))).sort(), [rentals]);

  const list = useMemo(() => {
    const max = Number(maxPrice) || 0;
    return sortRentals(rentals).filter((r) => {
      if (beds && String(r.bedrooms) !== beds) return false;
      if (max && Number(r.rent) > max) return false;
      return matchesDeposit(r, deposit) && matchesTerm(r, term) && matchesType(r, type);
    });
  }, [rentals, beds, maxPrice, deposit, term, type]);

  const active = [maxPrice, beds, deposit, term, type].filter(Boolean).length;
  const reset = () => { setMaxPrice(''); setBeds(''); setDeposit(''); setTerm(''); setType(''); };
  const filters = { beds, maxPrice, deposit, term, type };

  const sel = 'w-full rounded-xl border border-gold-500/30 bg-cream-50 text-navy-900 placeholder:text-gray-500 px-3 py-3 text-base focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500';

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="rental-filters"
        className="sm:hidden w-full flex items-center justify-between rounded-xl border-2 border-gold-500/60 bg-cream-50 text-navy-900 font-semibold px-4 py-3 text-base"
      >
        <span>Фильтры{active > 0 ? ` (${active})` : ''}</span>
        <svg className={`w-5 h-5 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
      </button>

      <div id="rental-filters" className={`${open ? 'grid' : 'hidden'} sm:grid mt-3 sm:mt-0 grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3`}>
        <input className={sel} inputMode="numeric" placeholder="Аренда до, R$" value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value.replace(/\D/g, ''))} aria-label="Аренда до, R$" />
        <select className={sel} value={beds} onChange={(e) => setBeds(e.target.value)} aria-label="Спальни">
          <option value="">Любое число спален</option>
          {bedOptions.map((b) => <option key={b} value={b}>{b} спальн.</option>)}
        </select>
        <select className={sel} value={deposit} onChange={(e) => setDeposit(e.target.value as DepositFilter)} aria-label="Залог">
          <option value="">Залог: любой</option>
          <option value="zero">Без залога</option>
          <option value="1">1 залог</option>
          <option value="2">2 залога</option>
          <option value="3">3 (стандартный)</option>
        </select>
        <select className={sel} value={term} onChange={(e) => setTerm(e.target.value as TermFilter)} aria-label="Срок">
          <option value="">Срок: любой</option>
          <option value="monthly">Помесячно</option>
          <option value="long">Долгосрочно</option>
        </select>
        <select className={sel} value={type} onChange={(e) => setType(e.target.value as TypeFilter)} aria-label="Тип жилья">
          <option value="">Тип жилья: любой</option>
          <option value="apartment">Квартира</option>
          <option value="house">Дом</option>
          <option value="studio">Студия</option>
        </select>
      </div>

      {active > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
          <ShareButton variant="full" kind="selection" label="Поделиться подборкой" text={selectionShareText(filters)} url={selectionShareUrl(filters)} />
          <button type="button" onClick={reset} className="text-sm font-semibold text-gold-700 hover:text-navy-900 underline underline-offset-4">
            Сбросить фильтры
          </button>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((r) => <RentalCard key={r.code} r={r} />)}
      </div>
      {list.length === 0 && <p className="mt-10 text-center text-gray-600">По этим фильтрам ничего нет. Сбросьте часть условий.</p>}
    </div>
  );
}
