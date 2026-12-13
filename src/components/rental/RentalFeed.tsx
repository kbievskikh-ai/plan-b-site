'use client';

import { useMemo, useState } from 'react';
import { Rental, TagKey, TAG_LABELS, computeTags, monthlyTotal, sortRentals } from '@/lib/rentals';
import RentalCard from './RentalCard';

const FILTER_TAGS: TagKey[] = ['plan_b_choice', 'new', 'no_deposit', 'below_market', 'pets', 'furnished', 'sea'];

export default function RentalFeed({ rentals }: { rentals: Rental[] }) {
  const [district, setDistrict] = useState('');
  const [beds, setBeds] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [tags, setTags] = useState<TagKey[]>([]);

  const districts = useMemo(() => Array.from(new Set(rentals.map((r) => r.district))).sort(), [rentals]);
  const bedOptions = useMemo(() => Array.from(new Set(rentals.map((r) => r.bedrooms).filter((b): b is number => b != null))).sort(), [rentals]);

  const list = useMemo(() => {
    const max = Number(maxPrice) || 0;
    return sortRentals(rentals).filter((r) => {
      if (district && r.district !== district) return false;
      if (beds && String(r.bedrooms) !== beds) return false;
      if (max && monthlyTotal(r).value > max) return false;
      if (tags.length) { const own = computeTags(r); if (!tags.every((t) => own.includes(t))) return false; }
      return true;
    });
  }, [rentals, district, beds, maxPrice, tags]);

  const toggle = (t: TagKey) => setTags((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  const sel = 'w-full rounded-xl border border-black/10 bg-white px-3 py-3 text-base';

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <select className={sel} value={district} onChange={(e) => setDistrict(e.target.value)} aria-label="Район">
          <option value="">Все районы</option>
          {districts.map((d) => <option key={d}>{d}</option>)}
        </select>
        <select className={sel} value={beds} onChange={(e) => setBeds(e.target.value)} aria-label="Спальни">
          <option value="">Любое число спален</option>
          {bedOptions.map((b) => <option key={b} value={b}>{b} спальн.</option>)}
        </select>
        <input className={sel} inputMode="numeric" placeholder="Итого в месяц до, R$" value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value.replace(/\D/g, ''))} aria-label="Цена до" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {FILTER_TAGS.map((t) => (
          <button key={t} onClick={() => toggle(t)} aria-pressed={tags.includes(t)}
            className={`px-4 py-2 rounded-full text-sm border transition-colors ${tags.includes(t) ? 'bg-navy-900 text-white border-navy-900' : 'bg-white text-gray-700 border-black/10'}`}>
            {TAG_LABELS[t]}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((r) => <RentalCard key={r.code} r={r} />)}
      </div>
      {list.length === 0 && <p className="mt-10 text-center text-gray-500">По этим фильтрам ничего нет. Сбросьте часть условий.</p>}
    </div>
  );
}
