'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';

// Strategic partners block: Gralha Imóveis (local real estate agency) and
// DASHCiTY (tech company / De Olho na Ilha). Sits before the footer.
// Gralha logo has a white background -> light card. DASHCiTY logo already
// has a dark background -> dark navy card so the logo blends in cleanly.

const PARTNERS = [
  {
    key: 'gralha',
    logo: '/partners/gralha-imoveis-logo.jpg',
    href: 'https://www.gralhaimoveis.com.br/',
    theme: 'light' as const,
  },
  {
    key: 'dashcity',
    logo: '/partners/dashcity-logo.jpg',
    href: 'https://dashcity.com.br/',
    theme: 'dark' as const,
  },
];

export default function Partners() {
  const { t } = useLanguage();

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">
            {t('partners.sectionLabel')}
          </span>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold text-navy-900">
            {t('partners.title')}
          </h2>
          <p className="mt-4 text-navy-900/60 text-base leading-relaxed">
            {t('partners.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {PARTNERS.map((p, i) => (
            <motion.a
              key={p.key}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`group rounded-2xl p-8 border transition-shadow duration-300 hover:shadow-lg flex flex-col items-center text-center ${
                p.theme === 'dark'
                  ? 'bg-navy-900 border-navy-900'
                  : 'bg-white border-navy-100'
              }`}
            >
              <div className="h-16 flex items-center justify-center mb-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.logo}
                  alt={t(`partners.${p.key}.name`)}
                  className="max-h-16 max-w-[220px] object-contain rounded-md"
                />
              </div>
              <h3
                className={`font-heading text-lg font-bold mb-2 ${
                  p.theme === 'dark' ? 'text-white' : 'text-navy-900'
                }`}
              >
                {t(`partners.${p.key}.name`)}
              </h3>
              <p
                className={`text-sm leading-relaxed mb-4 ${
                  p.theme === 'dark' ? 'text-white/70' : 'text-navy-900/60'
                }`}
              >
                {t(`partners.${p.key}.description`)}
              </p>
              <span
                className={`text-xs font-semibold tracking-wide uppercase inline-flex items-center gap-1 ${
                  p.theme === 'dark' ? 'text-gold-400' : 'text-gold-500'
                } group-hover:gap-2 transition-all`}
              >
                {t('partners.visitWebsite')}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M17 7H8M17 7V16" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
