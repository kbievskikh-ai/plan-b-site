import Link from 'next/link';
import DepositBadge from './DepositBadge';
import { Rental, TAG_LABELS, computeTags, depositBadge, coverPhoto, cardPhoto, brl, TYPE_LABEL } from '@/lib/rentals';

export default function RentalCard({ r }: { r: Rental }) {
  const cover = cardPhoto(coverPhoto(r));
  const tags = computeTags(r);
  const meta = [
    r.bedrooms != null ? `${r.bedrooms} спальн.` : null,
    r.area_m2 ? `${Number(r.area_m2)} м²` : null,
    r.type ? TYPE_LABEL[r.type] : null,
  ].filter(Boolean).join(' · ');
  return (
    <Link href={`/arenda/${r.code}`} className="group block rounded-xl overflow-hidden bg-cream-50 border border-gold-500/25 shadow-sm hover:shadow-md hover:border-gold-500/60 transition-all">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={`${r.code}, ${r.district}`} width={800} height={600} loading="lazy" decoding="async"
            className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${r.status === 'rented' ? 'opacity-60 grayscale-[40%]' : ''}`} />
        )}
        <span className="absolute top-3 left-3 bg-cream-50/95 text-navy-900 border border-gold-500/60 text-sm font-semibold tracking-wide px-3 py-1 rounded-md">{r.code}</span>
        {r.status === 'rented' && (
          <span className="absolute top-3 right-3 bg-navy-900 text-cream-50 text-sm font-semibold px-3 py-1 rounded-md">Сдана</span>
        )}
        {r.status === 'booked' && (
          <span className="absolute top-3 right-3 bg-gold-400 text-navy-900 text-sm font-semibold px-3 py-1 rounded-md">Забронирована</span>
        )}
      </div>
      <div className="p-4">
        <div className="text-sm text-gray-600">{r.district}</div>
        <div className="text-2xl font-bold leading-tight text-navy-900 font-heading">
          {brl(Number(r.rent))}<span className="text-base font-normal text-gray-600 font-body"> / мес</span>
        </div>
        {depositBadge(r) && <div className="mt-2"><DepositBadge r={r} /></div>}
        {meta && <div className="mt-1 text-gray-700">{meta}</div>}
        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <span key={t} className={`text-xs px-2.5 py-1 rounded-full ${t === 'plan_b_choice' ? 'bg-gold-400 text-navy-900 font-semibold' : 'bg-cream-200 text-navy-900 border border-gold-500/30'}`}>{TAG_LABELS[t]}</span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
