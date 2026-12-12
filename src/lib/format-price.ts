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
