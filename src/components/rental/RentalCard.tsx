import Link from 'next/link';
import { Rental, TAG_LABELS, computeTags, coverUrl, monthlyTotal, brl, TYPE_LABEL } from '@/lib/rentals';

export default function RentalCard({ r }: { r: Rental }) {
  const cover = coverUrl(r);
  const { value, complete } = monthlyTotal(r);
  const tags = computeTags(r);
  const meta = [
    r.bedrooms != null ? `${r.bedrooms} спальн.` : null,
    r.area_m2 ? `${Number(r.area_m2)} м²` : null,
    r.type ? TYPE_LABEL[r.type] : null,
  ].filter(Boolean).join(' · ');
  return (
    <Link href={`/arenda/${r.code}`} className="block rounded-2xl overflow-hidden bg-white shadow-sm border border-black/5 hover:shadow-lg transition-shadow">
      <div className="relative aspect-[4/3] bg-gray-200">
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={`${r.code}, ${r.district}`} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        )}
        <span className="absolute top-3 left-3 bg-navy-900/90 text-white text-sm font-semibold tracking-wide px-3 py-1 rounded-lg">{r.code}</span>
        {r.status === 'booked' && (
          <span className="absolute top-3 right-3 bg-amber-500 text-white text-sm font-semibold px-3 py-1 rounded-lg">Забронирована</span>
        )}
      </div>
      <div className="p-4">
        <div className="text-gray-500 text-sm">{r.district}</div>
        <div className="mt-1 text-2xl font-bold text-navy-900">
          {complete ? '' : 'от '}{brl(value)}<span className="text-base font-normal text-gray-500"> / мес</span>
        </div>
        {meta && <div className="mt-1 text-gray-700">{meta}</div>}
        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <span key={t} className={`text-xs px-2.5 py-1 rounded-full ${t === 'plan_b_choice' ? 'bg-gold-400 text-navy-900 font-semibold' : 'bg-cream-200 text-gray-700'}`}>{TAG_LABELS[t]}</span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
