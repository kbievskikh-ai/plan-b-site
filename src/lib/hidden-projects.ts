// Жёстко скрытые объекты — не показывать на сайте ни при каких условиях,
// независимо от того, что сейчас отдаёт API (защита от протухшего ISR-кеша
// или будущих рассинхронов с базой).
// Запрос Константина, 28.10.2026.
export const HIDDEN_PROJECT_SLUGS: string[] = [
  'garnet-florianopolis',
  'esmeralda-florianopolis',
  'summit-balneario-camboriu',
  'arbor-florianopolis',
  'la-mare',
  'luxury-penthouse-bombinhas',
  'celeto-vivara-canasvieiras',
];

export function isHiddenProjectSlug(slug: string | null | undefined): boolean {
  if (!slug) return false;
  return HIDDEN_PROJECT_SLUGS.includes(slug.toLowerCase());
}
