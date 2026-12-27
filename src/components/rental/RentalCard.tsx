import Link from 'next/link';
import DepositBadge from './DepositBadge';
import ShareButton from './ShareButton';
import { objectShareUrl, rentalShareText } from '@/lib/share';
import { priceCut } from '@/lib/price-cut';
import { Rental, TAG_LABELS, computeTags, depositBadge, coverPhoto, cardPhoto, brl, TYPE_LABEL, isNoDeposit } from '@/lib/rentals';

export default function RentalCard({ r }: { r: Rental }) {
  const cover = cardPhoto(coverPhoto(r));
  const tags = computeTags(r);
  const meta = [
    r.bedrooms ? `${r.bedrooms} спальн.` : null,   // у студии (0) не пишем «0 спальн.»
    r.area_m2 ? `${Number(r.area_m2)} м²` : null,
    r.type ? TYPE_LABEL[r.type] : null,
  ].filter(Boolean).join(' · ');
  const cut = r.status !== 'rented' ? priceCut(r.old_rent, r.rent, r.price_cut_at) : null;
  const hasVideo = !!r.video_url;
  const hot = isNoDeposit(r) && r.status !== 'rented'; // без залога: золотая рамка + плашка на фото
  return (
    <Link href={`/arenda/${r.code}`} className={`group block rounded-xl overflow-hidden bg-cream-50 transition-all ${hot ? 'border-2 border-gold-500 shadow-[0_0_0_3px_rgba(201,168,76,0.25),0_10px_30px_rgba(201,168,76,0.35)] hover:shadow-[0_0_0_3px_rgba(201,168,76,0.4),0_14px_36px_rgba(201,168,76,0.45)]' : 'border border-gold-500/25 shadow-sm hover:shadow-md hover:border-gold-500/60'}`}>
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
        {hot && (
          <span className="nodep-pulse absolute top-3 right-3 bg-gold-400 text-navy-900 font-extrabold text-lg sm:text-xl leading-none px-4 py-2.5 rounded-full ring-2 ring-white/80 shadow-lg">Без залога!</span>
        )}
        {r.status === 'booked' && (
          <span className={`absolute right-3 ${hot ? 'top-[4.5rem]' : 'top-3'} bg-gold-400 text-navy-900 text-sm font-semibold px-3 py-1 rounded-md`}>Забронирована</span>
        )}
        {cut && (
          <span className="absolute bottom-3 left-3 rounded-full border border-gold-400 bg-navy-900 px-3.5 py-2 text-base font-extrabold leading-none text-gold-400 shadow-lg sm:text-lg">−{brl(cut.diff)}</span>
        )}
        {hasVideo && (
          <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-2.5 py-1 text-xs font-semibold text-white">▶ Видео</span>
        )}
      </div>
      <div className="relative p-4">
        <ShareButton variant="icon" kind="rental" code={r.code} text={rentalShareText(r)} url={objectShareUrl(r.code)} className="absolute right-3 top-3" />
        <div className="text-sm text-gray-600 pr-12">{r.district}</div>
        {cut && <div className="mb-0.5 text-sm leading-none text-gray-400 line-through">{brl(cut.old)}</div>}
        <div className={`text-2xl font-bold leading-tight font-heading ${cut ? 'text-gold-700' : 'text-navy-900'}`}>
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
        {r.notes && r.notes.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {r.notes.map((n) => (
              <span key={n} className="rounded-full border border-gold-500 bg-gold-400/15 px-2.5 py-1 text-xs font-semibold text-navy-900">{n}</span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
