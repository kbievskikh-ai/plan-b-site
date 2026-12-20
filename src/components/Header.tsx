"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { useSettings } from "@/lib/settings";
import FlagIcon from "@/components/FlagIcon";

function BackToTopButton({ hidden }: { hidden: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 800);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const show = visible && !hidden;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full bg-navy-900/90 border border-white/15 text-gold-400 flex items-center justify-center shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-gold-400/50 hover:-translate-y-0.5 ${
        show ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-2 pointer-events-none"
      }`}
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { show } = useSettings();

  const allNavItems = [
    { label: t('nav.properties'), href: "#properties", section: 'section_featured_properties' },
    { label: t('nav.regions'), href: "#regions", section: 'section_map' },
    { label: t('nav.whyBrazil'), href: "#investment", section: 'section_why_brazil' },
    { label: t('nav.research'), href: "#research", section: null },
  ];

  const navItems = allNavItems.filter(item => !item.section || show(item.section));

  const allAboutItems = [
    { label: t('nav.about'), href: "#about", section: 'section_about' },
    { label: t('nav.caseStudies'), href: "#case-studies", section: 'section_case_studies' },
    { label: t('nav.faq'), href: "#faq", section: 'section_faq' },
  ];
  const aboutItems = allAboutItems.filter(item => !item.section || show(item.section));
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  const toolsMain = [
    { label: t('nav.toolsCalculator'), href: '/calculator.html' },
    { label: t('nav.toolsRegionsReport'), href: '/ideal-regions' },
    { label: t('nav.toolsFitScore'), href: '/brazil-fit-score' },
  ];
  const toolsExtra = [
    { label: t('nav.toolsVisaPath'), href: '/visa-path' },
    { label: t('nav.toolsBirthCalc'), href: '/birth-calculator' },
  ];
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [langOpen, setLangOpen] = useState(false);
  // На главной (/ /ru /pt) пункты меню — настоящие ссылки <a href>: краулер их видит и они работают без JS.
  const pathname = usePathname();
  const homeTrio = pathname === '/' || pathname === '/ru' || pathname === '/pt';
  const Tag = (homeTrio ? 'a' : 'button') as React.ElementType;
  const tagProps = (code: 'en' | 'ru' | 'pt') => (homeTrio ? { href: code === 'en' ? '/' : `/${code}`, hrefLang: code } : {});
  const languages: { code: 'en' | 'ru' | 'pt'; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
    { code: 'pt', label: 'PT' },
  ];
  const currentLang = languages.find(l => l.code === language) || languages[0];

  return (
    <header
      className={`header-anim-slide fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-900 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-navy-900/90 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center shrink-0 mr-6 xl:mr-8 transition-transform duration-200 hover:scale-[1.02]"
            aria-label="Plan B Brazil"
          >
            <Image
              src="/brand/planb-logo-horizontal-dark.svg"
              alt="Plan B Brazil"
              width={196}
              height={60}
              className="h-10 w-auto"
              priority
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 min-w-0">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-white/70 hover:text-gold-400 hover:-translate-y-0.5 text-sm tracking-wider uppercase transition-all duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}

            {/* About dropdown */}
            {aboutItems.length > 0 && (
              <div className="relative" onMouseEnter={() => setAboutOpen(true)} onMouseLeave={() => setAboutOpen(false)}>
                <button
                  onClick={() => setAboutOpen(!aboutOpen)}
                  className="flex items-center gap-1 whitespace-nowrap text-white/70 hover:text-gold-400 text-sm tracking-wider uppercase transition-all duration-300"
                >
                  {t('nav.about')}
                  <svg className={`w-3 h-3 transition-transform ${aboutOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {aboutOpen && (
                  <div className="absolute top-full pt-2 left-0 z-50">
                    <div className="w-56 bg-navy-900 border border-white/10 rounded shadow-lg overflow-hidden">
                      {aboutItems.map((item) => (
                        <a key={item.href} href={item.href} onClick={() => setAboutOpen(false)} className="block px-4 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap">
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tools dropdown */}
            <div className="relative" onMouseEnter={() => setToolsOpen(true)} onMouseLeave={() => setToolsOpen(false)}>
              <button
                onClick={() => setToolsOpen(!toolsOpen)}
                className="flex items-center gap-1 whitespace-nowrap text-white/70 hover:text-gold-400 text-sm tracking-wider uppercase transition-all duration-300"
              >
                {t('nav.tools')}
                <svg className={`w-3 h-3 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {toolsOpen && (
                <div className="absolute top-full pt-2 right-0 z-50">
                  <div className="w-64 bg-navy-900 border border-white/10 rounded shadow-lg overflow-hidden">
                    <div className="px-4 pt-3 pb-1 text-[10px] tracking-[0.2em] uppercase text-gold-400/70 font-semibold">
                      {t('nav.toolsMainGroup')}
                    </div>
                    {toolsMain.map((item) => (
                      <a key={item.href} href={item.href} className="block px-4 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors">
                        {item.label}
                      </a>
                    ))}
                    <div className="mt-1 border-t border-white/10 px-4 pt-3 pb-1 text-[10px] tracking-[0.2em] uppercase text-gold-400/70 font-semibold">
                      {t('nav.toolsExtraGroup')}
                    </div>
                    {toolsExtra.map((item) => (
                      <a key={item.href} href={item.href} className="block px-4 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors">
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 whitespace-nowrap px-3 py-1.5 border border-white/20 rounded text-white/70 hover:text-gold-400 hover:border-gold-400/50 text-sm tracking-wider uppercase transition-all duration-300"
              >
                <FlagIcon code={currentLang.code} className="w-4 h-3 rounded-sm" />
                <span>{currentLang.label}</span>
                <svg className={`w-3 h-3 ml-1 transition-transform ${langOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {langOpen && (
                <div className="absolute top-full mt-1 right-0 bg-navy-900 border border-white/10 rounded shadow-lg overflow-hidden z-50">
                  {languages.map((lang) => (
                    <Tag
                      key={lang.code} {...tagProps(lang.code)}
                      onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                      className={`flex items-center gap-2 w-full px-4 py-2 text-sm transition-colors ${
                        language === lang.code
                          ? 'bg-gold-500/20 text-gold-400'
                          : 'text-white/70 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <FlagIcon code={lang.code} className="w-4 h-3 rounded-sm" />
                      <span>{lang.label}</span>
                    </Tag>
                  ))}
                </div>
              )}
            </div>


            <div className="flex items-center gap-2 ml-1 shrink-0">
              <a
                href="https://t.me/kbievskikh" target="_blank" rel="noopener noreferrer"
                className="btn-gold !px-5 whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-105 active:scale-95"
              >
                {t('nav.getConsultation')}
              </a>
              <a
                href="https://wa.me/5548988117424" target="_blank" rel="noopener noreferrer"
                className="whitespace-nowrap shrink-0 px-3 h-12 inline-flex items-center border border-white/20 rounded-lg text-white/70 hover:text-gold-400 hover:border-gold-400/50 text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95"
                aria-label="WhatsApp"
              >
                <svg className="w-5 h-5 2xl:hidden" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span className="hidden 2xl:inline">WhatsApp</span>
              </a>
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="xl:hidden flex items-center gap-3">
            {/* Mobile Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-2 py-1 border border-white/20 rounded text-white/70 hover:text-gold-400 text-xs tracking-wider uppercase transition-colors"
              >
                <FlagIcon code={currentLang.code} className="w-4 h-3 rounded-sm" />
                <span>{currentLang.label}</span>
              </button>
              {langOpen && (
                <div className="absolute top-full mt-1 right-0 bg-navy-900 border border-white/10 rounded shadow-lg overflow-hidden z-50">
                  {languages.map((lang) => (
                    <Tag
                      key={lang.code} {...tagProps(lang.code)}
                      onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                      className={`flex items-center gap-2 w-full px-3 py-1.5 text-xs transition-colors ${
                        language === lang.code
                          ? 'bg-gold-500/20 text-gold-400'
                          : 'text-white/70 hover:bg-white/10'
                      }`}
                    >
                      <FlagIcon code={lang.code} className="w-4 h-3 rounded-sm" />
                      <span>{lang.label}</span>
                    </Tag>
                  ))}
                </div>
              )}
            </div>
            
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="text-white/80 hover:text-gold-400 relative w-10 h-10 flex items-center justify-center"
            >
              <div
                className="transition-transform duration-300"
                style={{ transform: menuOpen ? "rotate(180deg)" : "rotate(0deg)" }}
              >
                {menuOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className={`xl:hidden ${menuOpen ? "mobile-nav-enter" : "mobile-nav-exit"}`}>
          <div className="mobile-nav-inner">
            <div className="pb-6 border-t border-white/5 pt-4">
              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={menuOpen ? { animationDelay: `${index * 0.1}s` } : undefined}
                  className={`block py-3 text-white/70 hover:text-gold-400 text-sm tracking-wider uppercase ${menuOpen ? "header-anim-item" : ""}`}
                >
                  {item.label}
                </a>
              ))}

              {aboutItems.length > 0 && (
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
                    aria-expanded={mobileAboutOpen}
                    className="w-full flex items-center justify-between py-3 text-white/70 hover:text-gold-400 text-sm tracking-wider uppercase"
                  >
                    {t('nav.about')}
                    <svg className={`w-4 h-4 transition-transform duration-300 ${mobileAboutOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="overflow-hidden transition-all duration-300 ease-in-out" style={{ maxHeight: mobileAboutOpen ? '200px' : '0px' }}>
                    <div className="pb-3 pl-4">
                      {aboutItems.map((item) => (
                        <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block py-2 text-white/60 hover:text-gold-400 text-sm">
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tools accordion */}
              <div style={menuOpen ? { animationDelay: `${navItems.length * 0.1}s` } : undefined} className={menuOpen ? "header-anim-item" : ""}>
                <button
                  type="button"
                  onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
                  aria-expanded={mobileToolsOpen}
                  className="w-full flex items-center justify-between py-3 text-white/70 hover:text-gold-400 text-sm tracking-wider uppercase"
                >
                  {t('nav.tools')}
                  <svg className={`w-4 h-4 transition-transform duration-300 ${mobileToolsOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="overflow-hidden transition-all duration-300 ease-in-out" style={{ maxHeight: mobileToolsOpen ? '320px' : '0px' }}>
                  <div className="pb-3 pl-4">
                    <div className="text-[10px] tracking-[0.2em] uppercase text-gold-400/60 font-semibold pt-1 pb-2">
                      {t('nav.toolsMainGroup')}
                    </div>
                    {toolsMain.map((item) => (
                      <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block py-2 text-white/60 hover:text-gold-400 text-sm">
                        {item.label}
                      </a>
                    ))}
                    <div className="text-[10px] tracking-[0.2em] uppercase text-gold-400/60 font-semibold pt-3 pb-2 border-t border-white/5 mt-1">
                      {t('nav.toolsExtraGroup')}
                    </div>
                    {toolsExtra.map((item) => (
                      <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block py-2 text-white/60 hover:text-gold-400 text-sm">
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <a
                  href="https://t.me/kbievskikh" target="_blank" rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  style={menuOpen ? { animationDelay: `${(navItems.length + 1) * 0.1}s` } : undefined}
                  className={`btn-gold inline-block ${menuOpen ? "header-anim-item" : ""}`}
                >
                  {t('nav.getConsultation')}
                </a>
                <a
                  href="https://wa.me/5548988117424" target="_blank" rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  style={menuOpen ? { animationDelay: `${(navItems.length + 2) * 0.1}s` } : undefined}
                  className={`px-4 py-2 border border-white/20 rounded text-white/70 text-sm inline-block ${menuOpen ? "header-anim-item" : ""}`}
                  aria-label="WhatsApp"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BackToTopButton hidden={menuOpen} />
    </header>
  );
}
