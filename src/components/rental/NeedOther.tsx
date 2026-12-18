import ContactPair from './ContactPair';
import { CONTACTS, rentWaLink, rentTgLink } from '@/lib/rentals';

// Блок «Нужно другое?» — аренда, контакты Юлии. Показывается всегда (не зависит от продаж).
export default function NeedOther() {
  return (
    <section id="need-other" className="mt-12 rounded-2xl bg-cream-50 border-2 border-gold-500/50 p-6 sm:p-8 text-center shadow-sm">
      <div className="font-heading text-xl md:text-2xl font-bold text-navy-900">Нужно другое? Напишите, подберём под вашу задачу</div>
      <div className="mt-5">
        <ContactPair wa={rentWaLink()} tg={rentTgLink()} name={CONTACTS.julia.name} />
      </div>
    </section>
  );
}
