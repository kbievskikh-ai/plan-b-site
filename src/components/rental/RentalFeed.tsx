'use client';

import { useMemo, useState } from 'react';
import { Rental, DepositFilter, matchesDeposit, sortRentals } from '@/lib/rentals';
import RentalCard from './RentalCard';

export default function RentalFeed({ rentals }: { rentals: Rental[] }) {
  const [beds, setBeds] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [deposit, setDeposit] = useState<DepositFilter>('');

  const bedOptions = useMemo(() => Array.from(new Set(rentals.map((r) => r.bedrooms).filter((b): b is number => b != null))).sort(), [rentals]);

  const list = useMemo(() => {
    const max = Number(maxPrice) || 0;
    return sortRentals(rentals).filter((r) => {
      if (beds && String(r.bedrooms) !== beds) return false;
      if (max && Number(r.rent) > max) return false;
      return matchesDeposit(r, deposit);
    });
  }, [rentals, beds, maxPrice, deposit]);

  const sel = 'w-full rounded-xl border border-gold-500/30 bg-cream-50 text-navy-900 placeholder:text-gray-500 px-3 py-3 text-base focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500';

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input className={sel} inputMode="numeric" placeholder="Аренда в месяц до, R$" value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value.replace(/\D/g, ''))} aria-label="Цена до" />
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
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((r) => <RentalCard key={r.code} r={r} />)}
      </div>
      {list.length === 0 && <p className="mt-10 text-center text-gray-600">По этим фильтрам ничего нет. Сбросьте часть условий.</p>}
    </div>
  );
}
