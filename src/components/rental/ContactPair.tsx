import { TelegramIcon, WhatsAppIcon } from './ContactIcons';

// Яркая пара кнопок WhatsApp / Telegram (блоки «Нужно другое?» и «Горячие предложения»).
export default function ContactPair({ wa, tg, name }: { wa: string; tg: string; name: string }) {
  const base = 'flex items-center justify-center gap-3 rounded-xl text-white font-bold text-base sm:text-lg px-5 sm:px-7 py-4 whitespace-nowrap shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0';
  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <a href={wa} target="_blank" rel="noopener noreferrer" className={`${base} bg-[#25D366] shadow-[#25D366]/40`}>
        <WhatsAppIcon className="w-6 h-6" />WhatsApp · {name}
      </a>
      <a href={tg} target="_blank" rel="noopener noreferrer" className={`${base} bg-[#229ED9] shadow-[#229ED9]/40`}>
        <TelegramIcon className="w-6 h-6" />Telegram · {name}
      </a>
    </div>
  );
}
