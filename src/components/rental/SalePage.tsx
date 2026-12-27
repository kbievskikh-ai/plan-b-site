import Gallery from '@/components/rental/Gallery';
import VideoPlayer from '@/components/rental/VideoPlayer';
import { parseYouTube } from '@/lib/video';
import { priceCut } from '@/lib/price-cut';
import ContactButtons from '@/components/rental/ContactButtons';
import FloatingContact from '@/components/rental/FloatingContact';
import ShareButton from '@/components/rental/ShareButton';
import { objectShareUrl, saleShareText } from '@/lib/share';
import { Sale, SALE_TAG_LABELS, saleWaLink, saleTgLink } from '@/lib/sales';
import { CONTACTS, TYPE_LABEL, brl, galleryPhoto } from '@/lib/rentals';

export default function SalePage({ s }: { s: Sale }) {
  const cut = priceCut(s.old_price, s.price, s.price_cut_at);
  const sold = s.status === 'sold';
  const contact = CONTACTS.konstantin; // на продаже контакт всегда Константин
  const list = [...(s.photos || [])];
  const ci = s.cover_index ?? 0;
  if (ci > 0 && list[ci]) list.unshift(...list.splice(ci, 1));
  const photos = list.map((p) => galleryPhoto(p)).filter((u): u is string => !!u);
  const tags = ['urgent', 'below_market'].filter((t) => s.tags?.includes(t));
  const rows: [string, string | null][] = [
    ['Тип', s.type ? TYPE_LABEL[s.type] : null],
    ['Район', s.district],
    ['Спальни', s.bedrooms != null ? String(s.bedrooms) : null],
    ['Санузлы', s.bathrooms != null ? String(s.bathrooms) : null],
    ['Площадь дома', s.area_m2 ? `${Number(s.area_m2)} м²` : null],
    ['Участок', s.lot_m2 ? `${Number(s.lot_m2)} м²` : null],
    ['Парковка', s.parking || null],
    ['Кондоминиум', s.condo != null ? brl(Number(s.condo)) + ' / мес' : null],
  ];
  return (
    <main className="min-h-screen bg-cream-100 text-navy-900">
      <article className="pt-28 pb-16 px-4 max-w-5xl mx-auto">
        <a href="/arenda#hot-sale" className="text-sm text-gray-600 hover:text-gold-700">← Все предложения</a>
        {sold && (
          <div className="mt-3 rounded-xl bg-cream-200 text-navy-900 border border-gold-500/40 px-4 py-4">
            <div className="text-lg font-semibold">Этот объект уже продан</div>
            <a href="/arenda" className="mt-3 inline-block rounded-xl bg-navy-900 px-5 py-3 text-base font-semibold text-cream-50 hover:bg-navy-800">Смотреть доступные объекты</a>
          </div>
        )}
        <div className="mt-4 flex items-baseline justify-between flex-wrap gap-2">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-navy-900">{s.type ? TYPE_LABEL[s.type] : 'Объект'} · {s.district}</h1>
          <div className="text-sm font-semibold text-navy-900 bg-gold-400/25 border border-gold-500/40 rounded-lg px-3 py-1.5">{s.code}</div>
        </div>
        <div className="mt-5"><Gallery photos={photos} video={parseYouTube(s.video_url) ? null : s.video_url} alt={`${s.code}, ${s.district}`} /></div>
        <VideoPlayer url={s.video_url} />
        <div className="mt-6 grid md:grid-cols-5 gap-6">
          <div className="md:col-span-3">
            <div className="relative rounded-2xl bg-cream-50 border border-gold-500/25 p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="text-gray-600">Цена</div>
                <ShareButton variant="full" kind="sale" code={s.code} text={saleShareText(s)} url={objectShareUrl(s.code)} className="!px-3 !py-1.5 !text-sm" />
              </div>
              {cut && <div className="text-xl text-gray-400 line-through">{brl(cut.old)}</div>}
              <div className={`text-4xl md:text-5xl font-bold font-heading ${cut ? 'text-gold-700' : 'text-navy-900'}`}>{brl(Number(s.price))}</div>
              {cut && <div className="mt-2 inline-block rounded-full border border-gold-400 bg-navy-900 px-3 py-1 text-sm font-bold text-gold-400">Снижение цены: −{brl(cut.diff)}</div>}
            </div>
            {tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((t) => <span key={t} className={`px-3 py-1.5 rounded-full text-sm ${t === 'urgent' ? 'bg-gold-400 text-navy-900 font-semibold' : 'bg-cream-200 text-navy-900 border border-gold-500/30'}`}>{SALE_TAG_LABELS[t]}</span>)}
              </div>
            )}
            {s.description && <p className="mt-5 text-navy-900/90 text-lg leading-relaxed whitespace-pre-line">{s.description}</p>}
          </div>
          <div className="md:col-span-2">
            <dl className="rounded-2xl bg-cream-50 border border-gold-500/25 p-5 shadow-sm divide-y divide-gold-500/20">
              {rows.filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5"><dt className="text-gray-600">{k}</dt><dd className="font-medium text-right text-navy-900">{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
        {!sold && (
          <div className="mt-8 rounded-2xl bg-cream-50 border border-gold-500/40 p-5 text-navy-900">
            <div className="text-2xl font-bold mb-1">Код объекта: {s.code}</div>
            <div className="text-gray-600 mb-4">Ведёт объект: {contact.name}</div>
            <ContactButtons code={s.code} tg={saleTgLink(s)} wa={saleWaLink(s)} name={contact.name} />
          </div>
        )}
      </article>
      <FloatingContact wa={saleWaLink(s)} tg={saleTgLink(s)} name={contact.name} />
    </main>
  );
}
