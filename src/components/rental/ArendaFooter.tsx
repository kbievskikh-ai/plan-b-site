import Image from 'next/image';

// Минимальный футер витрины аренды.
export default function ArendaFooter() {
  const link = 'text-white/80 hover:text-gold-400 underline-offset-4 hover:underline transition-colors';
  return (
    <footer className="bg-navy-900 text-white/70">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col items-center text-center gap-4">
        <a href="https://planbbrazil.com/" aria-label="Plan B Brazil">
          <Image src="/brand/planb-logo-horizontal-dark.svg" alt="Plan B Brazil" width={196} height={60} className="h-10 w-auto" />
        </a>
        <p className="text-base text-white/85">Plan B Brazil – аренда и инвестиции во Флорианополисе</p>
        <p className="text-sm">CRECI-SC 59616</p>
        <div className="flex items-center gap-6 text-base">
          <a href="https://t.me/Plan_B_brazil" target="_blank" rel="noopener noreferrer" className={link}>Telegram</a>
          <a href="https://instagram.com/kbievskikh" target="_blank" rel="noopener noreferrer" className={link}>Instagram</a>
        </div>
        <p className="text-xs text-white/50">© 2026</p>
      </div>
    </footer>
  );
}
