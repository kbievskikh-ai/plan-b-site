// Отзывы Google на витрине /arenda. Данные вручную ведёт Константин через Андрея (scripts/reviews.py).
// Тексты показываем дословно, ничего не сокращаем и не правим.
const API_URL = process.env.RENTALS_API_URL || 'https://plan-b-admin-api-production.up.railway.app';

export interface Review {
  id: number;
  author: string;
  stars: number;
  text: string;
  date_text?: string | null;
  month_label?: string | null;
  kind: string;
  source_url?: string | null;
}
export interface ReviewSummary { rating?: number; count?: number; profile_url?: string }
export interface ReviewsData { summary: ReviewSummary | null; reviews: Review[] }

export async function getReviews(): Promise<ReviewsData> {
  try {
    const res = await fetch(`${API_URL}/api/reviews?kind=rental&limit=3`, { next: { revalidate: 3600, tags: ['reviews'] } });
    if (!res.ok) return { summary: null, reviews: [] };
    return (await res.json()).data as ReviewsData;
  } catch { return { summary: null, reviews: [] }; }
}

/** «1 отзыв», «2 отзыва», «5 отзывов», «11 отзывов», «21 отзыв» */
export function reviewsWord(n: number) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'отзыв';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'отзыва';
  return 'отзывов';
}
