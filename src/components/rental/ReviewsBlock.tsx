'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import type { Review, ReviewSummary } from '@/lib/reviews';

function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${n} из 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className={`w-5 h-5 ${i <= n ? 'text-gold-500' : 'text-gray-300'}`} fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8 4.8 17.6l1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

// Текст — дословно (переносы строк сохраняются). Длинный: первые 5 строк + «Читать полностью».
function ReviewCard({ r }: { r: Review }) {
  const [open, setOpen] = useState(false);
  const [overflow, setOverflow] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (el && !open) setOverflow(el.scrollHeight > el.clientHeight + 1);
  }, [r.text, open]);

  return (
    <article className="shrink-0 w-[86%] sm:w-[62%] md:w-auto snap-center rounded-2xl bg-white border border-gold-500/25 shadow-sm p-5 flex flex-col">
      <header className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-navy-900 text-gold-400 font-semibold text-lg flex items-center justify-center shrink-0" aria-hidden="true">
          {r.author.trim().charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <div className="font-semibold text-navy-900 leading-tight break-words">{r.author}</div>
          <div className="text-sm text-gray-500 mt-0.5">{r.month_label || r.date_text} · Google</div>
        </div>
      </header>
      <div className="mt-3"><Stars n={r.stars} /></div>
      <p
        ref={ref}
        className={`mt-3 text-gray-800 leading-relaxed whitespace-pre-line break-words ${open ? '' : 'line-clamp-5'}`}
      >{r.text}</p>
      {(overflow || open) && (
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
          className="mt-2 self-start text-sm font-semibold text-gold-700 hover:text-navy-900 underline underline-offset-4">
          {open ? 'Свернуть' : 'Читать полностью'}
        </button>
      )}
    </article>
  );
}

export default function ReviewsBlock({ reviews, summary }: { reviews: Review[]; summary: ReviewSummary | null }) {
  if (!reviews.length) return null;
  return (
    <section id="reviews" className="mt-12" aria-label="Отзывы клиентов">
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-navy-900">Отзывы клиентов</h2>
      <p className="mt-1 text-gray-600">Реальные отзывы из Google о нашей работе с арендой.</p>
      <div className="mt-5 flex md:grid md:grid-cols-3 md:items-start gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {reviews.map((r) => <ReviewCard key={r.id} r={r} />)}
      </div>
      {summary?.profile_url && (
        <div className="mt-4 text-center md:text-left">
          <a href={summary.profile_url} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center font-semibold text-navy-900 hover:text-gold-700 underline underline-offset-4">
            Все отзывы в Google →
          </a>
        </div>
      )}
    </section>
  );
}
