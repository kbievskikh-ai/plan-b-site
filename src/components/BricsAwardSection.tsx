'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';

// Cover photo: Konstantin on stage at BRICS Construction Week 2026 (Kazan),
// keynote slide "Brazil as a new growth point for RU/CIS investors" visible
// behind him with Plan B Brazil branding.
const COVER_IMAGE = '/images/kazan-brics/konstantin-keynote-slide.jpg';

// Extended BRICS Property Awards jury section, shown under the About block.
// "moreHref" points to the De Olho na Ilha coverage of the delegation until
// article 3 (Kazan recap) is published on the blog — swap it to the
// internal /blog/<slug> URL once that article is live.
const TEXT = {
  ru: {
    sectionLabel: 'Международное признание',
    pre: '',
    link1: 'Строительная неделя БРИКС',
    mid: ', Казань, 10–13 ноября 2026. Член международного жюри ',
    link2: 'BRICS Property Awards 2026',
    post: '. Руководитель и модератор бразильской делегации, спикер деловой программы: доклад о том, куда идут деньги иностранных инвесторов в недвижимости Бразилии, и панель «Бразилия: экономика и развитие».',
    moreHref: 'https://www.deolhonailha.com.br/florianopolis/noticias/delegacao-brasileira-brics-construction-week-2026-kazan-florianopolis/',
    moreText: 'Подробнее о делегации — De Olho na Ilha',
  },
  en: {
    sectionLabel: 'International Recognition',
    pre: '',
    link1: 'BRICS Construction Week',
    mid: ', Kazan, 10–13 November 2026. International jury member, ',
    link2: 'BRICS Property Awards 2026',
    post: ". Head and moderator of the Brazilian delegation and speaker in the business programme: a talk on where foreign investors' money goes in Brazilian real estate, and the panel 'Brazil: Economy and Development'.",
    moreHref: 'https://www.deolhonailha.com.br/florianopolis/noticias/delegacao-brasileira-brics-construction-week-2026-kazan-florianopolis/',
    moreText: 'More on the delegation — De Olho na Ilha',
  },
  pt: {
    sectionLabel: 'Reconhecimento Internacional',
    pre: '',
    link1: 'Semana da Construção do BRICS',
    mid: ', Kazan, 10 a 13 de novembro de 2026. Membro do júri internacional do ',
    link2: 'BRICS Property Awards 2026',
    post: ". Líder e moderador da delegação brasileira e palestrante da programação de negócios: palestra sobre para onde vai o dinheiro do investidor estrangeiro no mercado imobiliário brasileiro e painel 'Brasil: economia e desenvolvimento'.",
    moreHref: 'https://www.deolhonailha.com.br/florianopolis/noticias/delegacao-brasileira-brics-construction-week-2026-kazan-florianopolis/',
    moreText: 'Mais sobre a delegação — De Olho na Ilha',
  },
};

export default function BricsAwardSection() {
  const { language } = useLanguage();
  const t = TEXT[language] || TEXT.en;

  return (
    <section className="py-14 sm:py-16 bg-navy-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="mb-8 rounded-xl overflow-hidden border border-gold-400/20 shadow-lg shadow-black/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={COVER_IMAGE}
              alt="Konstantin Bievskikh speaking at BRICS Construction Week 2026, Kazan"
              className="w-full h-auto object-cover max-h-[420px]"
              loading="lazy"
            />
          </div>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gold-400/50" />
            <span className="text-gold-400 text-xs tracking-[0.25em] uppercase font-semibold">
              {t.sectionLabel}
            </span>
            <div className="w-8 h-[1px] bg-gold-400/50" />
          </div>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed">
            <a
              href="https://bricsweek.ru/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 underline hover:no-underline"
            >
              {t.link1}
            </a>
            {t.mid}
            <a
              href="https://bricsweek.ru/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 underline hover:no-underline"
            >
              {t.link2}
            </a>
            {t.post}
          </p>
          <p className="mt-4">
            <a
              href={t.moreHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400/80 text-sm underline hover:no-underline"
            >
              {t.moreText}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
