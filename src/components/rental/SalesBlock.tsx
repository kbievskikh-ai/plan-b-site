import ContactPair from './ContactPair';
import ShareButton from './ShareButton';
import { objectShareUrl, saleShareText } from '@/lib/share';
import { priceCut } from '@/lib/price-cut';
import { Sale, SALE_TAG_LABELS, saleWaLink, saleTgLink } from '@/lib/sales';
import { CONTACTS, TYPE_LABEL, brl, cardPhoto } from '@/lib/rentals';

function SaleCard({ s }: { s: Sale }) {
  const cut = priceCut(s.old_price, s.price, s.price_cut_at);
  const hasVideo = !!s.video_url;
  const p = s.photos?.[s.cover_index ?? 0] || s.photos?.[0];
  const cover = cardPhoto(p);
  const meta = [
    s.bedrooms != null ? `${s.bedrooms} спальн.` : null,
    s.area_m2 ? `${Number(s.area_m2)} м²` : null,
    s.type ? TYPE_LABEL[s.type] : null,
  ].filter(Boolean).join(' · ');
  const tags = ['urgent', 'below_market'].filter((t) => s.tags?.includes(t));
  return (
    <a href={`/arenda/${s.code}`}
      className="group block rounded-xl overflow-hidden bg-cream-50 border border-gold-500/25 shadow-sm hover:shadow-md hover:border-gold-500/60 transition-all">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={`${s.code}, ${s.district}`} width={800} height={600} loading="lazy" decoding="async"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        )}
        <span className="absolute top-3 left-3 bg-cream-50/95 text-navy-900 border border-gold-500/60 text-sm font-semibold tracking-wide px-3 py-1 rounded-md">{s.code}</span>
        {tags.length > 0 && (
          <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
            {tags.map((t) => (
              <span key={t} className={`text-xs font-semibold px-2.5 py-1 rounded-full ${t === 'urgent' ? 'bg-gold-400 text-navy-900' : 'bg-cream-50/95 text-navy-900 border border-gold-500/50'}`}>{SALE_TAG_LABELS[t]}</span>
            ))}
          </div>
        )}
        {cut && (
          <span className="absolute bottom-3 left-3 rounded-full border border-gold-400 bg-navy-900 px-3.5 py-2 text-base font-extrabold leading-none text-gold-400 shadow-lg sm:text-lg">−{brl(cut.diff)}</span>
        )}
        {hasVideo && (
          <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-2.5 py-1 text-xs font-semibold text-white">▶ Видео</span>
        )}
      </div>
      <div className="relative p-4">
        <ShareButton variant="icon" kind="sale" code={s.code} text={saleShareText(s)} url={objectShareUrl(s.code)} className="absolute right-3 top-3" />
        <div className="text-sm text-gray-600 pr-12">{s.district}</div>
        {cut && <div className="mb-0.5 text-sm leading-none text-gray-400 line-through">{brl(cut.old)}</div>}
        <div className={`text-2xl font-bold leading-tight font-heading ${cut ? 'text-gold-700' : 'text-navy-900'}`}>{brl(Number(s.price))}</div>
        {meta && <div className="mt-1 text-gray-700">{meta}</div>}
        <div className="mt-3 text-sm font-semibold text-gold-700">Смотреть объект →</div>
      </div>
    </a>
  );
}

export default function SalesBlock({ sales }: { sales: Sale[] }) {
  if (!sales.length) return null; // блок не показываем, пока в нём нет объектов
  const c = CONTACTS.konstantin;
  return (
    <section className="mt-16 pt-10 border-t border-gold-500/30" id="hot-sale">
      <h2 className="font-heading text-2xl md:text-4xl font-bold text-navy-900">Горячие предложения по покупке</h2>
      <p className="mt-2 text-gray-600">Эти объекты у нас на эксклюзиве. Мы договариваемся с собственником напрямую, чтобы вы получили лучшую цену, рассрочку и удобную форму оплаты.</p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {sales.slice(0, 4).map((s) => <SaleCard key={s.code} s={s} />)}
      </div>
      <div className="mt-8 rounded-2xl bg-cream-50 border-2 border-gold-500/50 p-6 sm:p-8 text-center shadow-sm">
        <div className="font-heading text-xl md:text-2xl font-bold text-navy-900">Хотите обсудить покупку? Напишите, расскажу условия</div>
        <div className="mt-5">
          <ContactPair wa={saleWaLink()} tg={saleTgLink()} name={c.name} />
        </div>
      </div>
    </section>
  );
}
