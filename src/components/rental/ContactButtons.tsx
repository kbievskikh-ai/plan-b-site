'use client';

type Props = { code: string; tg: string; wa: string; name: string; big?: boolean };

function push(event: string, code: string) {
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, rental_code: code });
}

export default function ContactButtons({ code, tg, wa, name }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => push('rental_contact_whatsapp', code)}
        className="text-center rounded-xl bg-[#25D366] text-white font-semibold py-4 text-lg">WhatsApp · {name}</a>
      <a href={tg} target="_blank" rel="noopener noreferrer" onClick={() => push('rental_contact_telegram', code)}
        className="text-center rounded-xl bg-[#229ED9] text-white font-semibold py-4 text-lg">Telegram · {name}</a>
    </div>
  );
}
