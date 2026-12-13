import { Rental, depositBadge } from '@/lib/rentals';

/** Метка залога. «Нет залога» — самая яркая: золотой фон, крупнее остальных меток. */
export default function DepositBadge({ r, large = false }: { r: Rental; large?: boolean }) {
  const b = depositBadge(r);
  if (!b) return null;
  if (b.kind === 'zero') {
    return (
      <span className={`inline-flex items-center bg-gold-400 text-navy-900 font-bold rounded-full shadow-md ring-2 ring-gold-500/60 leading-tight ${large ? 'text-lg md:text-xl px-5 py-2' : 'text-base px-4 py-1.5'}`}>
        {b.label}
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center bg-cream-50 text-navy-900 font-semibold rounded-full border-2 border-gold-500 leading-tight ${large ? 'text-base md:text-lg px-4 py-1.5' : 'text-sm px-3 py-1'}`}>
      {b.label}
    </span>
  );
}
