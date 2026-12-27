import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import Gallery from '@/components/rental/Gallery';
import VideoPlayer from '@/components/rental/VideoPlayer';
import { parseYouTube } from '@/lib/video';
import { priceCut } from '@/lib/price-cut';
import ContactButtons from '@/components/rental/ContactButtons';
import FloatingContact from '@/components/rental/FloatingContact';
import RentalCard from '@/components/rental/RentalCard';
import DepositBadge from '@/components/rental/DepositBadge';
import SalePage from '@/components/rental/SalePage';
import { getSale } from '@/lib/sales';
import ShareButton from '@/components/rental/ShareButton';
import { objectShareUrl, rentalShareText, ogImage } from '@/lib/share';
import {
  getRental, getRentals, getRentalAlias, galleryPhoto, similarRentals, computeTags, depositBadge, depositRowValue, isNoDeposit, brl, tgLink, waLink,
  TAG_LABELS, TYPE_LABEL, FURN_LABEL, CONTACTS,
} from '@/lib/rentals';

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getRentals()).map((r) => ({ code: r.code }));
}

export async function generateMetadata({ params }: { params: { code: string } }): Promise<Metadata> {
  const r = await getRental(params.code);
  if (!r) {
    const s = await getSale(params.code);
    if (s) {
      return {
        title: `${s.code} — продажа, ${s.district}, ${brl(Number(s.price))} | Plan B Brazil`,
        description: `${s.type ? TYPE_LABEL[s.type] + ', ' : ''}${s.district}. ${s.description?.slice(0, 140) || ''}`,
        alternates: { canonical: `https://planbbrazil.com/arenda/${s.code}` },
        robots: s.status === 'sold' ? { index: false, follow: true } : undefined,
        ...socialCards(
          `${s.code} · ${s.district} · ${brl(Number(s.price))}`,
          `${s.type ? TYPE_LABEL[s.type] + ', ' : ''}${s.district}.${s.bedrooms ? ` ${s.bedrooms} спальн.` : ''} Продажа ${brl(Number(s.price))}. Plan B Brazil.`,
          `https://planbbrazil.com/arenda/${s.code}`,
          ogImage(s.photos?.[s.cover_index ?? 0]),
        ),
      };
    }
  }
  if (!r) return { title: 'Объект не найден | Plan B Brazil', robots: { index: false } };
  const title = `${r.code} — аренда, ${r.district}, ${brl(Number(r.rent))} в месяц | Plan B Brazil`;
  return {
    title,
    description: `${r.type ? TYPE_LABEL[r.type] + ', ' : ''}${r.district}. Без комиссии. Аренда ${brl(Number(r.rent))} в месяц.`,
    alternates: { canonical: `https://planbbrazil.com/arenda/${r.code}` },
    robots: r.status === 'rented' ? { index: false, follow: true } : undefined,
    ...socialCards(
      `${r.code} · ${r.district} · ${brl(Number(r.rent))}/мес`,
      `${r.type ? TYPE_LABEL[r.type] + ', ' : ''}${r.district}.${r.type !== 'studio' && r.bedrooms ? ` ${r.bedrooms} спальн.` : ''} Без комиссии. ${isNoDeposit(r) ? 'Без залога.' : r.deposit_months != null ? `Залог ${r.deposit_months} мес.` : ''}`.trim(),
      `https://planbbrazil.com/arenda/${r.code}`,
      ogImage(r.photos?.[r.cover_index ?? 0]),
    ),
  };
}

// Превью ссылки в Telegram/WhatsApp: свои og:title, og:description, og:image (обложка объекта 1200x630) и twitter:card
function socialCards(title: string, description: string, url: string, image?: string): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: { type: 'website', siteName: 'Plan B Brazil', locale: 'ru_RU', url, title, description, images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined },
    twitter: { card: 'summary_large_image', title, description, images: image ? [image] : undefined },
  };
}

export default async function RentalPage({ params }: { params: { code: string } }) {
  const code = params.code.toUpperCase();
  const r = await getRental(code);
  if (!r) {
    const sale = await getSale(code);
    if (sale) return <SalePage s={sale} />;
    const next = await getRentalAlias(code); // старая ссылка (до сквозной нумерации) -> 308 на новый код
    if (next) permanentRedirect(`/arenda/${next}`);
    notFound();
  }
  const all = await getRentals();
  const similar = similarRentals(all, r, 3);
  const tags = computeTags(r);
  const rented = r.status === 'rented';
  const contact = CONTACTS.julia;
  const cut = r.status !== 'rented' ? priceCut(r.old_rent, r.rent, r.price_cut_at) : null; // аренда всегда ведёт на Юлию

  // Порядок: обложка первой
  const list = [...(r.photos || [])];
  const ci = r.cover_index ?? 0;
  if (ci > 0 && list[ci]) list.unshift(...list.splice(ci, 1));
  const photos = list.map((p) => galleryPhoto(p)).filter((u): u is string => !!u);

  const rows: [string, string | null][] = [
    ['Тип', r.type ? TYPE_LABEL[r.type] : null],
    ['Район', r.district],
    ['Спальни', r.bedrooms ? String(r.bedrooms) : null],
    ['Санузлы', r.bathrooms != null ? String(r.bathrooms) : null],
    ['Площадь', r.area_m2 ? `${Number(r.area_m2)} м²` : null],
    ['Мебель', r.furnished ? FURN_LABEL[r.furnished] : null],
    ['Аренда', brl(Number(r.rent)) + ' / мес'],
    ['Кондоминиум', r.condo != null ? brl(Number(r.condo)) + ' / мес' : null],
    ['IPTU', r.iptu != null ? brl(Number(r.iptu)) + ' / мес' : null],
    ['Залог', depositRowValue(r)],
    ['Мин. срок', r.min_term || null],
    ['Свободна с', r.available_from || null],
    ['Животные', r.pets ? (r.pets === 'yes' ? 'Можно' : 'Нельзя') : null],
    ['Парковка', r.parking || null],
    ['До моря', r.sea_distance_m != null ? `${r.sea_distance_m} м` : null],
  ];

  return (
    <main className="min-h-screen bg-cream-100 text-navy-900">
      <article className="pt-28 pb-16 px-4 max-w-5xl mx-auto">
        <a href="/arenda" className="text-sm text-gray-600 hover:text-gold-700">← Все объекты</a>
        {rented && (
          <div className="mt-3 rounded-xl bg-cream-200 text-navy-900 border border-gold-500/40 px-4 py-4">
            <div className="text-lg font-semibold">Этот объект уже сдан</div>
            <a href="/arenda" className="mt-3 inline-block rounded-xl bg-navy-900 px-5 py-3 text-base font-semibold text-cream-50 hover:bg-navy-800">Смотреть доступные квартиры</a>
          </div>
        )}
        {!rented && r.status === 'booked' && (
          <div className="mt-3 rounded-xl bg-gold-400 text-navy-900 px-4 py-3 text-lg font-semibold">Забронирована</div>
        )}
        <div className="mt-4 flex items-baseline justify-between flex-wrap gap-2">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-navy-900">
            {r.type ? TYPE_LABEL[r.type] : 'Объект'} · {r.district}
          </h1>
          <div className="text-sm font-semibold text-navy-900 bg-gold-400/25 border border-gold-500/40 rounded-lg px-3 py-1.5">{r.code}</div>
        </div>

        <div className="mt-5"><Gallery photos={photos} video={parseYouTube(r.video_url) ? null : r.video_url} alt={`${r.code}, ${r.district}`} /></div>
        <VideoPlayer url={r.video_url} />

        <div className="mt-6 grid md:grid-cols-5 gap-6">
          <div className="md:col-span-3">
            <div className="relative rounded-2xl bg-cream-50 border border-gold-500/25 p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="text-gray-600">Аренда в месяц</div>
                <ShareButton variant="full" kind="rental" code={r.code} text={rentalShareText(r)} url={objectShareUrl(r.code)} className="!px-3 !py-1.5 !text-sm" />
              </div>
              {cut && <div className="text-xl text-gray-400 line-through">{brl(cut.old)}</div>}
              <div className={`text-4xl md:text-5xl font-bold ${cut ? 'text-gold-700' : 'text-navy-900'}`}>{brl(Number(r.rent))}</div>
              {cut && <div className="mt-2 inline-block rounded-full border border-gold-400 bg-navy-900 px-3 py-1 text-sm font-bold text-gold-400">Снижение цены: −{brl(cut.diff)}</div>}
              <div className="mt-1 text-gold-700 font-semibold">Без комиссии</div>
              {depositBadge(r) && <div className="mt-3"><DepositBadge r={r} large /></div>}
              {r.notes && r.notes.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {r.notes.map((n) => (
                    <span key={n} className="rounded-full border border-gold-500 bg-gold-400/15 px-3 py-1.5 text-sm font-semibold text-navy-900">{n}</span>
                  ))}
                </div>
              )}
            </div>
            {tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((t) => <span key={t} className={`px-3 py-1.5 rounded-full text-sm ${t === 'plan_b_choice' ? 'bg-gold-400 text-navy-900 font-semibold' : 'bg-cream-200 text-navy-900 border border-gold-500/30'}`}>{TAG_LABELS[t]}</span>)}
              </div>
            )}
            {r.description && <p className="mt-5 text-navy-900/90 text-lg leading-relaxed whitespace-pre-line">{r.description}</p>}
          </div>
          <div className="md:col-span-2">
            <dl className="rounded-2xl bg-cream-50 border border-gold-500/25 p-5 shadow-sm divide-y divide-gold-500/20">
              {rows.filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5"><dt className="text-gray-600">{k}</dt><dd className="font-medium text-right text-navy-900">{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>

        {!rented && (
          <div className="mt-8 rounded-2xl bg-cream-50 border border-gold-500/40 p-5 text-navy-900">
            <div className="text-2xl font-bold mb-1">Код объекта: {r.code}</div>
            <div className="text-gray-600 mb-4">Ведёт объект: {contact.name}</div>
            <ContactButtons code={r.code} tg={tgLink(r)} wa={waLink(r)} name={contact.name} />
          </div>
        )}

        {similar.length > 0 && (
          <section className="mt-12">
            <h2 className="font-heading text-2xl font-bold text-navy-900 mb-4">{rented ? 'Посмотрите другие объекты' : 'Похожие объекты'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">{similar.map((s) => <RentalCard key={s.code} r={s} />)}</div>
          </section>
        )}
      </article>
      <FloatingContact wa={waLink(r)} tg={tgLink(r)} name={contact.name} />
    </main>
  );
}
