import type { Metadata } from 'next';
import RentalFeed from '@/components/rental/RentalFeed';
import SalesBlock from '@/components/rental/SalesBlock';
import NeedOther from '@/components/rental/NeedOther';
import ReviewsSummary from '@/components/rental/ReviewsSummary';
import ReviewsBlock from '@/components/rental/ReviewsBlock';
import FloatingContact from '@/components/rental/FloatingContact';
import { getRentals, sortRentals, CONTACTS, rentWaLink, rentTgLink } from '@/lib/rentals';
import { ogImage } from '@/lib/share';
import { getSales } from '@/lib/sales';
import { getReviews } from '@/lib/reviews';

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Аренда жилья во Флорианополисе без комиссии | Plan B Brazil';
  const description = 'Квартиры и дома в долгосрочную аренду во Флорианополисе без комиссии. Цена аренды в месяц, залог и условия указаны в каждом объявлении.';
  const first = sortRentals(await getRentals()).find((r) => r.status !== 'rented');
  const image = ogImage(first?.photos?.[first.cover_index ?? 0]);
  return {
    title,
    description,
    alternates: { canonical: 'https://planbbrazil.com/arenda' },
    openGraph: { type: 'website', siteName: 'Plan B Brazil', locale: 'ru_RU', url: 'https://planbbrazil.com/arenda', title, description, images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined },
    twitter: { card: 'summary_large_image', title, description, images: image ? [image] : undefined },
  };
}

export default async function ArendaPage() {
  const [rentals, sales, reviews] = await Promise.all([getRentals(), getSales(), getReviews()]);
  return (
    <main className="min-h-screen bg-cream-100">
      <section className="pt-28 pb-16 px-4 max-w-6xl mx-auto">
        <h1 className="font-heading text-3xl md:text-5xl font-bold text-navy-900 leading-tight">
          Аренда жилья во Флорианополисе — <span className="text-gold-600">без комиссии</span>
        </h1>
        <p className="mt-3 text-gray-600 text-lg">Цена аренды в месяц, залог и условия указаны в каждом объявлении.</p>
        <p className="mt-2 text-sm text-gray-500">На рынке Флорианополиса обычно требуют залог 3 месяца. У нас — меньше, а часто и вовсе без залога.</p>
        <div><ReviewsSummary summary={reviews.summary} /></div>
        <div className="mt-8"><RentalFeed rentals={rentals} /></div>
        <ReviewsBlock reviews={reviews.reviews} summary={reviews.summary} />
        <NeedOther />
        <SalesBlock sales={sales} />
      </section>
      <FloatingContact wa={rentWaLink()} tg={rentTgLink()} name={CONTACTS.julia.name} />
    </main>
  );
}
