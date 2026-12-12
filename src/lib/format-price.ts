// Единый формат USD-цены в каталоге.
// RU: «от $370 000» · EN: «from $370,000» · PT: «a partir de US$ 370.000»
export type PriceLang = 'ru' | 'en' | 'pt';

const NBSP = '\u00A0';

export function formatUsdFrom(amount: number, lang: PriceLang): string {
  if (!amount || amount <= 0) return '';
  const n = Math.round(amount);
  if (lang === 'ru') {
    const s = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
    return `от${NBSP}$${s}`;
  }
  if (lang === 'pt') {
    const s = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `a partir de US$${NBSP}${s}`;
  }
  const s = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `from $${s}`;
}

// Если числа нет (например, «по запросу») — показываем как есть, без «$».
export function displayUsdPrice(
  p: { priceUsdNum?: number; priceUsd?: string },
  lang: PriceLang
): string {
  if (p.priceUsdNum && p.priceUsdNum > 0) return formatUsdFrom(p.priceUsdNum, lang);
  return '';
}

// Беды/санузлы: 0, null, undefined — поле не показываем.
export function hasCount(v: number | null | undefined): v is number {
  return typeof v === 'number' && v > 0;
}

// Разбор денежного значения из базы.
// «974000.00» (Postgres numeric) → 974000: точка + 1–2 цифры = десятичная часть.
// «213.000», «370,000», «From $370,000», «От $213.000» → 213000 / 370000: группы по 3 цифры = разделитель тысяч.
export function parseMoney(v: string | number | null | undefined): number {
  if (v === null || v === undefined || v === '') return 0;
  if (typeof v === 'number') return Math.round(v);
  const m = String(v).match(/\d[\d.,]*/);
  if (!m) return 0;
  const t = m[0].replace(/[.,]+$/, '');
  if (/^\d+\.\d{1,2}$/.test(t)) return Math.round(parseFloat(t));
  const digits = t.replace(/[.,]/g, '');
  return digits ? Number(digits) : 0;
}

// Подпись спален для объектов со смешанными типами юнитов (в базе beds пустой).
const BEDS_LABEL_OVERRIDE: Record<string, Record<PriceLang, string>> = {
  'vivace-home-center': {
    ru: 'студия — 4 спальни',
    en: 'studio – 4 bedrooms',
    pt: 'estúdio – 4 quartos',
  },
};

export function bedsLabelOverride(slug: string | undefined, lang: PriceLang): string {
  return (slug && BEDS_LABEL_OVERRIDE[slug]?.[lang]) || '';
}
