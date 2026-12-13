import { Sale, SALE_TAG_LABELS, saleWaLink } from '@/lib/sales';
import { CONTACTS, TYPE_LABEL, brl, cardPhoto } from '@/lib/rentals';

function SaleCard({ s }: { s: Sale }) {
  const p = s.photos?.[s.cover_index ?? 0] || s.photos?.[0];
  const cover = cardPhoto(p);
  const meta = [
    s.bedrooms != null ? `${s.bedrooms} спальн.` : null,
    s.area_m2 ? `${Number(s.area_m2)} м²` : null,
    s.type ? TYPE_LABEL[s.type] : null,
  ].filter(Boolean).join(' · ');
  const tags = ['urgent', 'below_market'].filter((t) => s.tags?.includes(t));
  return (
    <a href={saleWaLink(s)} target="_blank" rel="noopener noreferrer"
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
      </div>
      <div className="p-4">
        <div className="text-sm text-gray-600">{s.district}</div>
        <div className="text-2xl font-bold leading-tight text-navy-900 font-heading">{brl(Number(s.price))}</div>
        {meta && <div className="mt-1 text-gray-700">{meta}</div>}
        <div className="mt-3 text-sm font-semibold text-gold-700">Запросить подробности →</div>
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
      <p className="mt-2 text-gray-600">Отобранные объекты для жизни. Условия, которые стоит увидеть первыми.</p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {sales.slice(0, 4).map((s) => <SaleCard key={s.code} s={s} />)}
      </div>
      <div className="mt-8 rounded-2xl bg-cream-50 border border-gold-500/40 p-6 text-center">
        <div className="font-heading text-xl md:text-2xl font-bold text-navy-900">Нужно другое? Напишите, подберу под вашу задачу</div>
        <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <a href={saleWaLink()} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#25D366] text-white font-semibold px-6 py-3.5">WhatsApp</a>
          <a href={c.telegram} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#229ED9] text-white font-semibold px-6 py-3.5">Telegram</a>
        </div>
      </div>
    </section>
  );
}
