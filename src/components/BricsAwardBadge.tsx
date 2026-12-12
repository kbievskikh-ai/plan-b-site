'use client';

import { useLanguage } from '@/lib/i18n';

// BRICS Property Awards 2026 jury badge.
const TEXT = {
  ru: {
    pre: 'Член международного жюри ',
    linkText: 'BRICS Property Awards 2026',
  },
  en: {
    pre: 'International Jury Member, ',
    linkText: 'BRICS Property Awards 2026',
  },
  pt: {
    pre: 'Membro do júri internacional do ',
    linkText: 'BRICS Property Awards 2026',
  },
};

export default function BricsAwardBadge({ className = '' }: { className?: string }) {
  const { language } = useLanguage();
  const t = TEXT[language] || TEXT.en;

  return (
    <span className={className}>
      {t.pre}
      <a
        href="https://bricsweek.ru/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:no-underline"
      >
        {t.linkText}
      </a>
    </span>
  );
}
