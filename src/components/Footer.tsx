'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';

export default function Footer() {
  const { t } = useLanguage();

  const properties = [
    t('footer.forSale'),
    t('footer.forRent'),
    t('footer.investment'),
    t('footer.newDevelopments'),
    t('footer.luxuryVillas'),
  ];

  const regions = [
    t('regions.florianopolis'),
    t('regions.balnearioCamboriu'),
    t('regions.itapema'),
    t('regions.portoBelo'),
    t('regions.bombinhas'),
    t('regions.imbituba'),
    t('regions.ranchoQueimado'),
  ];

  const company = [
    { label: t('footer.aboutPlanB'), href: '/#about' },
    { label: t('footer.ourTeam'), href: '/#about' },
    { label: t('footer.investmentGuide'), href: '/research/all' },
    { label: t('footer.blog'), href: '/blog' },
    { label: t('footer.privacyPolicy'), href: '/privacy-policy' },
    { label: t('footer.contactLink'), href: '/#contact' },
  ];

  return (
    <footer className="bg-navy-900 border-t border-white/5">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Image
                src="/brand/planb-logo-horizontal-dark.svg"
                alt="Plan B Brazil"
                width={196}
                height={60}
                className="h-10 w-auto"
              />
            </div>
            <p className="text-white/60 text-sm leading-relaxed mt-4">
              {t('footer.description')}
            </p>
            <p className="text-white/50 text-xs mt-3">
              Licensed Real Estate Professional — CRECI-SC 59616
            </p>
          </div>

          {/* Properties */}
          <div>
            <h4 className="text-white font-medium mb-4 tracking-wider uppercase text-sm">
              {t('nav.properties')}
            </h4>
            <ul className="space-y-3">
              {properties.map((item) => (
                <li key={item}>
                  <a href="#properties" className="text-white/60 hover:text-gold-400 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Regions */}
          <div>
            <h4 className="text-white font-medium mb-4 tracking-wider uppercase text-sm">
              {t('nav.regions')}
            </h4>
            <ul className="space-y-3">
              {regions.map((item) => (
                <li key={item}>
                  <a href="#regions" className="text-white/60 hover:text-gold-400 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-medium mb-4 tracking-wider uppercase text-sm">
              {t('footer.company')}
            </h4>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-white/60 hover:text-gold-400 text-sm transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white/50 text-sm">
              © 2026 Plan B Brazil. {t('footer.allRightsReserved')}
            </p>
            <p className="text-white/50 text-xs mt-1">
              Officially licensed in Santa Catarina, Brazil — CRECI-SC 59616
            </p>
          </div>
          <div className="flex items-center gap-6">
            {[
              { name: "Instagram", href: "https://instagram.com/kbievskikh" },
              { name: "LinkedIn", href: "https://www.linkedin.com/in/konstantin-bievskikh-05b61731b" },
              { name: "YouTube", href: "https://www.youtube.com/watch?v=Du--e_phkBo" },
              { name: t('footer.telegram'), href: "https://t.me/+_rolsmvxwIs0ODMy" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="text-gold-400/70 hover:text-gold-300 text-xs tracking-wider uppercase font-semibold transition-all duration-300 hover:scale-105"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      <nav aria-label="Language" className="border-t border-white/10 py-4 text-center text-sm text-white/60">
        <a href="/" hrefLang="en" className="hover:text-gold-400 mx-3">English</a>
        <a href="/ru" hrefLang="ru" className="hover:text-gold-400 mx-3">Русский</a>
        <a href="/pt" hrefLang="pt" className="hover:text-gold-400 mx-3">Português</a>
      </nav>
    </footer>
  );
}
