// Снижение цены: «старая цена» + дата снижения. Показываем 30 дней, потом остаётся только новая цена (поле в базе не трогаем).
const DAYS = 30;

export function priceCut(oldV: unknown, cur: unknown, cutAt?: string | null): { old: number; diff: number } | null {
  const o = Number(oldV), c = Number(cur);
  if (!o || !c || o <= c || !cutAt) return null;
  const t = Date.parse(String(cutAt).slice(0, 10) + 'T00:00:00-03:00'); // день снижения по Бразилии
  if (!Number.isFinite(t)) return null;
  const days = (Date.now() - t) / 86_400_000;
  if (days < 0 || days >= DAYS) return null;
  return { old: o, diff: o - c };
}
