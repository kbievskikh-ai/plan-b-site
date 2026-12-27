// «Поделиться»: тексты сообщений, ссылки с utm, og-картинка, параметры фильтров в адресе.
import { Rental, brl, isNoDeposit, TermFilter, TypeFilter, DepositFilter } from '@/lib/rentals';
import type { Sale } from '@/lib/sales';

export const SITE = 'https://planbbrazil.com';

/** Ссылка на объект для пересылки: ?utm_source=share (canonical страницы остаётся чистым). */
export const objectShareUrl = (code: string) => `${SITE}/arenda/${code}?utm_source=share`;

const endDot = (t: string) => (t.endsWith('.') ? t : t + '.');
const TYPE_WORD: Record<string, string> = { apartment: 'квартира', house: 'дом', studio: 'студия', land: 'участок' };

function bedsWord(n: number) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return `${n} спальня`;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} спальни`;
  return `${n} спален`;
}

/** «Смотри, квартира в аренду без комиссии: ING-032, Ingleses, 3 спальни, R$ 8 000/мес, залог 2 мес.» */
export function rentalShareText(r: Rental): string {
  const word = (r.type && TYPE_WORD[r.type]) || 'жильё';
  const parts = [r.code, r.district];
  if (r.type !== 'studio' && r.bedrooms) parts.push(bedsWord(r.bedrooms));
  parts.push(`${brl(Number(r.rent))}/мес`);
  if (isNoDeposit(r)) parts.push('без залога');
  else if (r.deposit_months != null) parts.push(`залог ${r.deposit_months} мес.`);
  return endDot(`Смотри, ${word} в аренду без комиссии: ${parts.join(', ')}`);
}

export function saleShareText(s: Sale): string {
  const word = (s.type && TYPE_WORD[s.type]) || 'объект';
  const parts = [s.code, s.district];
  if (s.type !== 'studio' && s.bedrooms) parts.push(bedsWord(s.bedrooms));
  parts.push(brl(Number(s.price)));
  return endDot(`Смотри, ${word} на продажу: ${parts.join(', ')}`);
}

/** og:image 1200x630 из Cloudinary: лёгкий JPEG (WhatsApp не показывает превью тяжелее ~300 КБ). */
export function ogImage(photo?: { url: string; improve?: boolean } | null): string | undefined {
  if (!photo?.url) return undefined;
  const m = photo.url.match(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/);
  if (!m) return photo.url;
  const fix = photo.improve === false ? '' : 'e_improve/e_auto_color/';
  return `${m[1]}c_fill,g_auto,w_1200,h_630/${fix}q_auto:good,f_jpg/${m[2]}`;
}

// ── фильтры в адресе: /arenda?spalni=2&do=6000&zalog=1&srok=dolgo&tip=kvartira ──
export type Filters = { beds: string; maxPrice: string; deposit: DepositFilter; term: TermFilter; type: TypeFilter };
export const EMPTY_FILTERS: Filters = { beds: '', maxPrice: '', deposit: '', term: '', type: '' };

const DEP_TO_URL: Record<string, string> = { zero: '0', '1': '1', '2': '2', '3': '3' };
const URL_TO_DEP: Record<string, DepositFilter> = { '0': 'zero', '1': '1', '2': '2', '3': '3' };
const TERM_TO_URL: Record<string, string> = { long: 'dolgo', monthly: 'mesyac' };
const URL_TO_TERM: Record<string, TermFilter> = { dolgo: 'long', mesyac: 'monthly', oba: '' };   // oba = любой срок
const TYPE_TO_URL: Record<string, string> = { apartment: 'kvartira', house: 'dom', studio: 'studiya', land: 'zemlya' };
const URL_TO_TYPE: Record<string, TypeFilter> = { kvartira: 'apartment', dom: 'house', studiya: 'studio', zemlya: 'land' };

export const FILTER_KEYS = ['spalni', 'do', 'zalog', 'srok', 'tip'];

export function filtersFromSearch(search: string): Filters {
  const p = new URLSearchParams(search);
  const spalni = (p.get('spalni') || '').replace(/\D/g, '');
  const to = (p.get('do') || '').replace(/\D/g, '');
  return {
    beds: spalni, maxPrice: to,
    deposit: URL_TO_DEP[p.get('zalog') || ''] || '',
    term: URL_TO_TERM[p.get('srok') || ''] || '',
    type: URL_TO_TYPE[p.get('tip') || ''] || '',
  };
}

/** Параметры фильтров (без utm и прочего). */
export function filtersToParams(f: Filters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.beds) p.set('spalni', f.beds);
  if (f.maxPrice) p.set('do', f.maxPrice);
  if (f.deposit) p.set('zalog', DEP_TO_URL[f.deposit]);
  if (f.term) p.set('srok', TERM_TO_URL[f.term]);
  if (f.type) p.set('tip', TYPE_TO_URL[f.type]);
  return p;
}

export function selectionShareUrl(f: Filters) {
  const p = filtersToParams(f); p.set('utm_source', 'share');
  return `${SITE}/arenda?${p.toString()}`;
}

/** «Подборка квартир в аренду без комиссии: 2 спальни, до R$ 6 000» */
export function selectionShareText(f: Filters): string {
  const what: Record<string, string> = { apartment: 'квартир', house: 'домов', studio: 'студий', land: 'участков' };
  const parts: string[] = [];
  if (f.beds) parts.push(bedsWord(Number(f.beds)).replace(/^(\d+) (спальня|спальни|спален)$/, (_, n, w) => `${n} ${w}`));
  if (f.maxPrice) parts.push(`до ${brl(Number(f.maxPrice))}`);
  if (f.deposit) parts.push(f.deposit === 'zero' ? 'без залога' : f.deposit === '3' ? 'залог 3 мес.' : `залог ${f.deposit} мес.`);
  if (f.term) parts.push(f.term === 'long' ? 'долгосрочно' : 'помесячно');
  return endDot(`Подборка ${(f.type && what[f.type]) || 'квартир'} в аренду без комиссии${parts.length ? ': ' + parts.join(', ') : ''}`);
}
