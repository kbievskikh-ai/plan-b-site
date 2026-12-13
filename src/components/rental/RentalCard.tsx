import Link from 'next/link';
import { Rental, TAG_LABELS, computeTags, coverPhoto, cardPhoto, monthlyTotal, brl, TYPE_LABEL } from '@/lib/rentals';

export default function RentalCard({ r }: { r: Rental }) {
  const cover = cardPhoto(coverPhoto(r));
  const { value, complete } = monthlyTotal(r);
  const tags = computeTags(r);
  const meta = [
    r.bedrooms != null ? `${r.bedrooms} спальн.` : null,
    r.area_m2 ? `${Number(r.area_m2)} м²` : null,
    r.type ? TYPE_LABEL[r.type] : null,
  ].filter(Boolean).join(' · ');
  return (
    <Link href={`/arenda/${r.code}`} className="group block rounded-lg overflow-hidden bg-white shadow-sm border border-black/5 hover:shadow-lg transition-shadow">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-200">
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={`${r.code}, ${r.district}`} width={800} height={600} loading="lazy" decoding="async"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        )}
        {/* Мягкий градиент под текстом: без плашки, читаемость на любом фото */}
        <div className="absolute inset-x-0 bottom-0 h-3/5 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(8,12,22,0.72) 0%, rgba(8,12,22,0.42) 45%, rgba(8,12,22,0) 100%)' }} />
        <span className="absolute top-3 left-3 bg-navy-900/90 text-white text-sm font-semibold tracking-wide px-3 py-1 rounded-md">{r.code}</span>
        {r.status === 'booked' && (
          <span className="absolute top-3 right-3 bg-amber-500 text-white text-sm font-semibold px-3 py-1 rounded-md">Забронирована</span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <div className="text-sm text-white/90 [text-shadow:0_1px_3px_rgba(0,0,0,.5)]">{r.district}</div>
          <div className="text-2xl font-bold leading-tight [text-shadow:0_1px_4px_rgba(0,0,0,.55)]">
            {complete ? '' : 'от '}{brl(value)}<span className="text-base font-normal text-white/85"> / мес</span>
          </div>
          {tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <span key={t} className={`text-xs px-2.5 py-1 rounded-full ${t === 'plan_b_choice' ? 'bg-gold-400 text-navy-900 font-semibold' : 'bg-white/90 text-gray-800'}`}>{TAG_LABELS[t]}</span>
              ))}
            </div>
          )}
        </div>
      </div>
      {meta && <div className="px-4 py-3 text-gray-700">{meta}</div>}
    </Link>
  );
}
