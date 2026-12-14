'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';

// "Professional Network" trust section: real photos with named industry
// contacts (real estate, legal, architecture, construction associations),
// plus two infinite marquee rows of organization/event logos (8 + 8).
// Photos: person + name + role, circular crop (consistent with existing
// avatar treatment elsewhere on the site). Logos: rectangular cards on a
// light plate so no logo gets cropped regardless of its native aspect ratio.

const PEOPLE = [
  { key: 'ildar', img: '/images/trust/ildar-khusainov.jpg' },
  { key: 'carlos', img: '/images/trust/carlos-leite.jpg' },
  { key: 'wilian', img: '/images/trust/wilian-campos.jpg' },
  { key: 'robson', img: '/images/trust/robson-nascimento.jpg' },
  { key: 'ilya', img: '/images/trust/ilya-piskulin.jpg' },
] as const;

type Logo = { img: string; alt: string; href?: string; darkIcon?: boolean };

const LOGOS: Logo[] = [
  { img: '/images/trust/bewiki-home.svg', alt: 'BeWiki', darkIcon: true },
  { img: '/images/trust/logo-real-parque.png', alt: 'Real Parque — Novo Norte' },
  { img: '/images/trust/logo-etazhi.jpg', alt: 'ЭТАЖИ (Etazhi)' },
  { img: '/images/trust/logo-sinduscon-fpolis.jpg', alt: 'SINDUSCON Grande Florianópolis' },
  { img: '/images/trust/logo-wk.jpg', alt: 'WK International Services' },
  { img: '/images/trust/logo-robson-studio.jpg', alt: 'R. Nascimento Arquitetura e Urbanismo' },
  { img: '/images/trust/logo-dvizhenie.jpg', alt: 'Dvizhenie Real Estate Forum' },
  { img: '/images/trust/logo-brics-week.jpg', alt: 'BRICS Construction Week' },
  { img: '/images/trust/logo-brics-awards.jpg', alt: 'BRICS Property Awards 2026' },
  { img: '/images/trust/logo-sinduscon-bc.jpg', alt: 'SINDUSCON Balneário Camboriú' },
  { img: '/images/trust/logo-kalinka.jpg', alt: 'Kalinka Group' },
  { img: '/images/trust/logo-swoi.jpg', alt: 'SWOI' },
  { img: '/images/trust/logo-mipif.jpg', alt: 'MIPIF' },
  { img: '/images/trust/logo-alphaplan.jpg', alt: 'Alphaplan' },
  { img: '/partners/gralha-imoveis-logo.jpg', alt: 'Gralha Imóveis', href: 'https://www.gralhaimoveis.com.br/' },
  { img: '/partners/dashcity-logo.jpg', alt: 'DASHCiTY', href: 'https://dashcity.com.br/' },
];

function LogoCard({ logo, hidden }: { logo: Logo; hidden?: boolean }) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo.img}
      alt={hidden ? '' : logo.alt}
      draggable={false}
      className="marquee-logo"
      style={logo.darkIcon ? { color: '#14213D' } : undefined}
    />
  );
  return logo.href ? (
    <a
      href={logo.href}
      target="_blank"
      rel="noopener noreferrer"
      className="marquee-card"
      aria-label={hidden ? undefined : logo.alt}
      tabIndex={hidden ? -1 : undefined}
    >
      {img}
    </a>
  ) : (
    <div className="marquee-card">{img}</div>
  );
}

// Infinite marquee row. The group of logos is rendered twice and the track is
// translated by exactly -50% (one group width incl. trailing gap), so the loop
// seam is invisible. Pauses on hover/focus. With prefers-reduced-motion the
// row becomes static and finger-scrollable (see globals.css).
function MarqueeRow({ logos, direction }: { logos: Logo[]; direction: 'left' | 'right' }) {
  return (
    <div className="marquee" data-direction={direction}>
      <div className="marquee-track">
        <div className="marquee-group">
          {logos.map((l) => (
            <LogoCard key={l.alt} logo={l} />
          ))}
        </div>
        <div className="marquee-group marquee-dup" aria-hidden="true">
          {logos.map((l) => (
            <LogoCard key={l.alt} logo={l} hidden />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TrustNetwork() {
  const { t } = useLanguage();

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-navy-50/40">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">
            {t('trustNetwork.sectionLabel')}
          </span>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold text-navy-900">
            {t('trustNetwork.title')}
          </h2>
          <p className="mt-4 text-navy-900/60 text-base leading-relaxed">
            {t('trustNetwork.subtitle')}
          </p>
        </motion.div>

        {/* People — horizontal swipeable carousel on mobile (next card peeks
            on the right edge), grid from sm breakpoint up. */}
        <div className="flex sm:grid overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none -mx-4 px-4 sm:mx-0 sm:px-0 gap-6 sm:grid-cols-3 lg:grid-cols-5 mb-16 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PEOPLE.map((p, i) => (
            <motion.div
              key={p.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex flex-col items-center text-center shrink-0 w-[38%] sm:w-auto snap-start"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden ring-2 ring-gold-400/30 mb-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.img}
                  alt={t(`trustNetwork.people.${p.key}.name`)}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-navy-900 text-sm font-semibold leading-snug">
                {t(`trustNetwork.people.${p.key}.name`)}
              </div>
              <div className="text-navy-900/55 text-xs mt-1 leading-snug max-w-[11rem]">
                {t(`trustNetwork.people.${p.key}.role`)}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logos — two infinite marquee rows, opposite directions */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-navy-900/15" />
            <span className="text-navy-900/40 text-xs tracking-[0.2em] uppercase font-semibold">
              {t('trustNetwork.industryLabel')}
            </span>
            <div className="w-8 h-[1px] bg-navy-900/15" />
          </div>
          <div className="marquee-rows flex flex-col gap-3 sm:gap-4">
            <MarqueeRow logos={LOGOS.slice(0, 8)} direction="left" />
            <MarqueeRow logos={LOGOS.slice(8, 16)} direction="right" />
          </div>
        </div>
      </div>
    </section>
  );
}
