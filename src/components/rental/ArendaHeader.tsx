import Image from 'next/image';

// Минимальная шапка витрины аренды: только логотип и одна кнопка на основной сайт.
// Без меню, переключателя языка и контактных кнопок (связь — плавающая кнопка).
export default function ArendaHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-navy-900/95 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between gap-3">
        <a href="https://planbbrazil.com/" aria-label="Plan B Brazil" className="shrink-0">
          <Image
            src="/brand/planb-logo-horizontal-dark.svg"
            alt="Plan B Brazil"
            width={196}
            height={60}
            className="h-8 sm:h-10 w-auto"
            priority
          />
        </a>
        <a
          href="https://planbbrazil.com/"
          className="rounded-full bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold text-sm sm:text-base px-3.5 sm:px-5 py-2 sm:py-2.5 whitespace-nowrap transition-colors"
        >
          Инвестиции в Бразилии →
        </a>
      </div>
    </header>
  );
}
