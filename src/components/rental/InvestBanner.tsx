// Блок перед футером: мост на основной сайт (инвестиции).
export default function InvestBanner() {
  return (
    <section className="bg-navy-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-14 text-center">
        <p className="font-heading text-xl sm:text-3xl font-bold leading-snug max-w-3xl mx-auto">
          Plan B – это не только аренда. Мы помогаем иностранцам инвестировать в недвижимость Санта-Катарины.
        </p>
        <a
          href="https://planbbrazil.com/"
          className="mt-6 inline-flex items-center rounded-full bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold text-lg px-8 py-3.5 transition-colors"
        >
          Узнать больше →
        </a>
      </div>
    </section>
  );
}
