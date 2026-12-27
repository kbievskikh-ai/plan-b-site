import { priceCut } from './price-cut';
// Витрина долгосрочной аренды (только RU). Данные — из plan-b-admin-api (/api/rentals).

const API_URL = process.env.RENTALS_API_URL || 'https://plan-b-admin-api-production.up.railway.app';

export interface RentalPhoto { url: string; w?: number; h?: number; improve?: boolean; fy?: number }

export interface Rental {
  code: string;
  type?: string | null;
  district: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  area_m2?: string | number | null;
  furnished?: 'yes' | 'partial' | 'no' | null;
  rent: string | number;
  condo?: string | number | null;
  iptu?: string | number | null;
  deposit_text: string;
  deposit_months?: number | null; // 0 = без залога, null/undefined = не указано
  min_term?: string | null;
  old_rent?: number | string | null;   // цена до снижения
  price_cut_at?: string | null;       // дата снижения (плашка 30 дней)
  notes?: string[] | null;            // короткие пометки на карточке и странице
  term_kind?: 'monthly' | 'long' | 'both' | null; // помесячно / долгосрочно / оба; null = не указано
  available_from?: string | null;
  pets?: 'yes' | 'no' | null;
  parking?: string | null;
  sea_distance_m?: number | null;
  description?: string | null;
  contact: 'konstantin' | 'julia' | string;
  tags: string[];
  status: 'active' | 'booked' | 'rented';
  photos: RentalPhoto[];
  cover_index?: number | null;
  video_url?: string | null;
  created_at: string;
  booked_at?: string | null;
  rented_at?: string | null;
}

export const CONTACTS: Record<string, { name: string; telegram: string; whatsapp: string }> = {
  konstantin: { name: 'Константин', telegram: 'https://t.me/KBIEVSKIKH', whatsapp: '5548988117424' },
  julia: { name: 'Юлия', telegram: 'https://t.me/ubievskikh', whatsapp: '5548988634141' },
};

/** Текст первого сообщения: понятно, о чём речь (аренда или покупка), с кодом и ссылкой. */
export function contactText(kind: 'rent' | 'sale', code: string) {
  return `Здравствуйте! Интересует ${kind === 'rent' ? 'аренда' : 'покупка'}: объект ${code} (https://planbbrazil.com/arenda/${code})`;
}
export function waUrl(c: { whatsapp: string }, text: string) {
  return `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(text)}`;
}
export function tgUrl(c: { telegram: string }, text: string) {
  return `${c.telegram}?text=${encodeURIComponent(text)}`;
}
/** Аренда всегда ведёт на Юлию (правило Константина, 18.12), независимо от поля contact в базе. */
export const RENT_GENERIC_TEXT = 'Здравствуйте! Хочу подобрать аренду во Флорианополисе.';
export function rentWaLink(code?: string) {
  return waUrl(CONTACTS.julia, code ? contactText('rent', code) : RENT_GENERIC_TEXT);
}
export function rentTgLink(code?: string) {
  return tgUrl(CONTACTS.julia, code ? contactText('rent', code) : RENT_GENERIC_TEXT);
}
export function waLink(r: Rental) { return rentWaLink(r.code); }
export function tgLink(r: Rental) { return tgUrl(CONTACTS.julia, contactText('rent', r.code)); }

const num = (v: unknown) => (v === null || v === undefined || v === '' ? null : Number(v));
export const brl = (v: number) => 'R$\u00a0' + Math.round(v).toLocaleString('ru-RU').replace(/\u00a0/g, '\u00a0');

// Итого в месяц. Если кондо или IPTU не указаны — честно пишем «от».
export function monthlyTotal(r: Rental) {
  const rent = num(r.rent) || 0, condo = num(r.condo), iptu = num(r.iptu);
  const complete = condo !== null && iptu !== null;
  return { value: rent + (condo || 0) + (iptu || 0), complete };
}

export const NEW_DAYS = 7;
export function isNew(r: Rental, now = Date.now()) {
  return now - new Date(r.created_at).getTime() < NEW_DAYS * 86400000;
}

export type TagKey = 'plan_b_choice' | 'new' | 'below_market' | 'pets' | 'furnished' | 'sea';
export const TAG_LABELS: Record<TagKey, string> = {
  plan_b_choice: 'Выбор Plan B',
  new: 'Новое',
  below_market: 'Ниже рынка',
  pets: 'Можно с животными',
  furnished: 'С мебелью',
  sea: 'У моря (до 500 м)',
};
const ORDER: TagKey[] = ['plan_b_choice', 'new', 'below_market', 'pets', 'furnished', 'sea'];

export function computeTags(r: Rental): TagKey[] {
  const s = new Set<TagKey>();
  (r.tags || []).forEach((t) => { if (t in TAG_LABELS) s.add(t as TagKey); });
  if (isNew(r)) s.add('new');
  if (r.pets === 'yes') s.add('pets');
  if (r.furnished === 'yes') s.add('furnished');
  if (r.sea_distance_m != null && r.sea_distance_m <= 500) s.add('sea');
  return ORDER.filter((t) => s.has(t));
}

// ── Залог ─────────────────────────────────────────────────────────────────
export type DepositBadgeInfo = { kind: 'zero' | 'low'; label: string };
/** Метка залога: 0 → «нет залога» (главная), 1 и 2 → «Всего N залога», 3+ и не указано → без метки. */
export function depositBadge(r: Rental): DepositBadgeInfo | null {
  const m = r.deposit_months;
  if (m === 0) return { kind: 'zero', label: 'Супер предложение — нет залога!' };
  if (m === 1) return { kind: 'low', label: 'Всего 1 залог' };
  if (m === 2) return { kind: 'low', label: 'Всего 2 залога' };
  return null;
}
/** Строка «Залог» в параметрах. 3+ — нейтрально, без выделения. */
export function depositRowValue(r: Rental): string {
  const m = r.deposit_months;
  if (m != null && m >= 3) return `Стандартный (${m} ${m >= 5 ? 'месяцев' : 'месяца'})`;
  return r.deposit_text;
}
export type DepositFilter = '' | 'zero' | '1' | '2' | '3';
export type TermFilter = '' | 'monthly' | 'long';
/** «Оба варианта» подходит под любой выбор; срок не указан — только под «любой». */
export function matchesTerm(r: Rental, f: TermFilter) {
  if (!f) return true;
  if (!r.term_kind) return false;
  return r.term_kind === 'both' || r.term_kind === f;
}
export type TypeFilter = '' | 'apartment' | 'house' | 'studio' | 'land';
export function matchesType(r: Rental, f: TypeFilter) {
  return !f || r.type === f;
}
export const isNoDeposit = (r: Rental) => r.deposit_months === 0;
/** Точное совпадение: 0 / 1 / 2, «3» = 3 и больше (стандарт). Не указан — только под «любой». */
export function matchesDeposit(r: Rental, f: DepositFilter) {
  if (!f) return true;
  const m = r.deposit_months;
  if (m == null) return false;
  return f === 'zero' ? m === 0 : f === '3' ? m >= 3 : m === Number(f);
}

/** Порядок ленты: сданные в конец → без залога первыми → «Выбор Plan B» → новые (до 7 дней) → остальные.
 *  Внутри одной группы: меньше залог выше (0, 1, 2…; не указан — ниже), затем свежесть. */
export function sortRentals(list: Rental[]) {
  const dep = (r: Rental) => (r.deposit_months == null ? 99 : r.deposit_months);
  return [...list].sort((a, b) => {
    const ra = a.status === 'rented' ? 1 : 0, rb = b.status === 'rented' ? 1 : 0; // сданные — в конец ленты
    if (ra !== rb) return ra - rb;
    const za = isNoDeposit(a) ? 1 : 0, zb = isNoDeposit(b) ? 1 : 0; // «без залога» — первыми
    if (za !== zb) return zb - za;
    const da = priceCut(a.old_rent, a.rent, a.price_cut_at) ? 1 : 0, db = priceCut(b.old_rent, b.rent, b.price_cut_at) ? 1 : 0; // со скидкой — сразу после «без залога»
    if (da !== db) return db - da;
    const ca = a.tags?.includes('plan_b_choice') ? 1 : 0, cb = b.tags?.includes('plan_b_choice') ? 1 : 0;
    if (ca !== cb) return cb - ca;
    const na = isNew(a) ? 1 : 0, nb = isNew(b) ? 1 : 0;
    if (na !== nb) return nb - na;
    if (dep(a) !== dep(b)) return dep(a) - dep(b);
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });
}

export function coverUrl(r: Rental) {
  const p = r.photos?.[r.cover_index ?? 0] || r.photos?.[0];
  return p?.url || null;
}

export const TYPE_LABEL: Record<string, string> = { apartment: 'Квартира', house: 'Дом', studio: 'Студия' };
export const FURN_LABEL: Record<string, string> = { yes: 'Да', partial: 'Частично', no: 'Нет' };

export async function getRentals(): Promise<Rental[]> {
  try {
    const res = await fetch(`${API_URL}/api/rentals`, { next: { revalidate: 3600, tags: ['rentals'] } });
    if (!res.ok) return [];
    return (await res.json()).data as Rental[];
  } catch { return []; }
}

export async function getRental(code: string): Promise<Rental | null> {
  try {
    const res = await fetch(`${API_URL}/api/rentals/${encodeURIComponent(code)}`, { next: { revalidate: 3600, tags: ['rentals'] } });
    if (!res.ok) return null;
    return (await res.json()).data as Rental;
  } catch { return null; }
}

/** Старый код (до сквозной нумерации) -> новый. null, если алиаса нет. */
export async function getRentalAlias(code: string): Promise<string | null> {
  try {
    const res = await fetch(`${API_URL}/api/rentals/alias/${encodeURIComponent(code)}`, { next: { revalidate: 300, tags: ['rentals'] } });
    if (!res.ok) return null;
    return ((await res.json()).new_code as string) || null;
  } catch { return null; }
}

export function similarRentals(all: Rental[], r: Rental, n = 3) {
  const price = num(r.rent) || 0;
  return all
    .filter((x) => x.code !== r.code && x.status !== 'rented')
    .map((x) => ({ x, score: (x.district === r.district ? 2 : 0) + (Math.abs((num(x.rent) || 0) - price) <= price * 0.3 ? 1 : 0) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((s) => s.x);
}

// ── Фото: все трансформации на лету через URL Cloudinary ──────────────────
// Оригиналы лежат как есть. e_improve + e_auto_color — реалистичная автокоррекция;
// для кадра, который она пересвечивает, в базе стоит improve:false (тогда коррекции нет).
function cld(p: RentalPhoto | undefined, size: string): string | null {
  if (!p?.url) return null;
  const m = p.url.match(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/);
  if (!m) return p.url;
  const fix = p.improve === false ? '' : 'e_improve/e_auto_color/';
  return `${m[1]}${size}/${fix}q_auto:good,f_auto/${m[2]}`;
}
/** Обложка ленты: 4:3, обрезка по содержимому. */
export function cardPhoto(p?: RentalPhoto) { return cld(p, 'c_fill,g_auto,ar_4:3,w_800'); }
/** Галерея: единая рамка 4:3 для всех фото, c_fill + g_auto (обрезка по содержимому кадра).
 *  Без полей и c_pad. Трансформации на лету, оригиналы не трогаем. */
export function galleryPhoto(p?: RentalPhoto) {
  // ручная точка фокуса по вертикали (fy 0..1) для отдельных вертикальных кадров, где g_auto режет главное
  if (p?.fy != null && p.w && p.h && p.w / p.h < 4 / 3) {
    const ch = Math.round((p.w * 3) / 4);
    const cy = Math.round(p.fy * p.h);
    return cld(p, `c_crop,w_${p.w},h_${ch},g_xy_center,x_${Math.round(p.w / 2)},y_${cy}/c_scale,w_1400`);
  }
  return cld(p, 'c_fill,g_auto,ar_4:3,w_1400');
}
export function coverPhoto(r: Rental): RentalPhoto | undefined {
  return r.photos?.[r.cover_index ?? 0] || r.photos?.[0];
}
