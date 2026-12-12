// Единый формат USD-цены в каталоге.
// RU: «от $370 000» · EN: «from $370,000» · PT: «a partir de US$ 370.000»
export type PriceLang = 'ru' | 'en' | 'pt';

// Курс для расчёта USD из BRL, если в базе нет цены в USD. Менять только здесь.
export const USD_BRL_RATE = 5.7;

export function brlToUsd(brl: number): number {
  return brl > 0 ? Math.round(brl / USD_BRL_RATE) : 0;
}

const NBSP = '\u00A0';

// «от ...» округляем до тысяч: $112 319 → $112 000. R$ не округляем.
export function roundToThousands(n: number): number {
  const r = Math.round(n / 1000) * 1000;
  return r > 0 ? r : Math.round(n);
}

export function formatUsdFrom(amount: number, lang: PriceLang): string {
  if (!amount || amount <= 0) return '';
  const n = roundToThousands(amount);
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

// Склонения: RU 1 / 2–4 / 5+ (11–14 → «много»); EN и PT — единственное/множественное.
function ruPlural(n: number, one: string, few: string, many: string): string {
  const m100 = n % 100, m10 = n % 10;
  if (m100 >= 11 && m100 <= 14) return many;
  if (m10 === 1) return one;
  if (m10 >= 2 && m10 <= 4) return few;
  return many;
}

export type CountLang = PriceLang | 'es';

export function formatBeds(n: number, lang: CountLang): string {
  if (lang === 'ru') return `${n} ${ruPlural(n, 'спальня', 'спальни', 'спален')}`;
  if (lang === 'pt') return `${n} ${n === 1 ? 'quarto' : 'quartos'}`;
  if (lang === 'es') return `${n} ${n === 1 ? 'dormitorio' : 'dormitorios'}`;
  return `${n} ${n === 1 ? 'bedroom' : 'bedrooms'}`;
}

export function formatBaths(n: number, lang: CountLang): string {
  if (lang === 'ru') return `${n} ${ruPlural(n, 'санузел', 'санузла', 'санузлов')}`;
  if (lang === 'pt') return `${n} ${n === 1 ? 'banheiro' : 'banheiros'}`;
  if (lang === 'es') return `${n} ${n === 1 ? 'baño' : 'baños'}`;
  return `${n} ${n === 1 ? 'bathroom' : 'bathrooms'}`;
}

// Подписи полей (для сеток «Спальни / Санузлы / Площадь»).
export function bedsTitle(lang: CountLang): string {
  return { ru: 'Спальни', pt: 'Quartos', es: 'Dormitorios', en: 'Bedrooms' }[lang];
}
export function bathsTitle(lang: CountLang): string {
  return { ru: 'Санузлы', pt: 'Banheiros', es: 'Baños', en: 'Bathrooms' }[lang];
}
export function areaTitle(lang: CountLang): string {
  return { ru: 'Площадь', pt: 'Área total', es: 'Área total', en: 'Total area' }[lang];
}

// Юнит: 0 спален = студия, иначе обычное склонение.
export function formatUnitBeds(n: number, lang: CountLang): string {
  if (n === 0) return { ru: 'Студия', pt: 'Estúdio', es: 'Estudio', en: 'Studio' }[lang];
  return formatBeds(n, lang);
}
