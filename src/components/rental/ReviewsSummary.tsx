import type { ReviewSummary } from '@/lib/reviews';
import { reviewsWord } from '@/lib/reviews';

// Строка под заголовком: «★ 5,0 · 16 отзывов в Google» со ссылкой на наш профиль.
// Рейтинг и число ведутся вручную; нет данных — строку не показываем.
export default function ReviewsSummary({ summary }: { summary: ReviewSummary | null }) {
  if (!summary || summary.rating == null || summary.count == null) return null;
  const rating = Number(summary.rating).toFixed(1).replace('.', ',');
  const body = (
    <>
      <span className="text-gold-500 text-lg leading-none" aria-hidden="true">★</span>
      <span className="font-semibold text-navy-900">{rating}</span>
      <span aria-hidden="true">·</span>
      <span>{summary.count} {reviewsWord(summary.count)} в Google</span>
    </>
  );
  const cls = 'mt-4 inline-flex items-center gap-2 text-base text-gray-700';
  return summary.profile_url ? (
    <a href={summary.profile_url} target="_blank" rel="noopener noreferrer" className={`${cls} hover:text-navy-900 underline-offset-4 hover:underline`}
      aria-label={`Рейтинг ${rating} из 5, ${summary.count} ${reviewsWord(summary.count)} в Google`}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}
