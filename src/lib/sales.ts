// «Горячие предложения по покупке» (объекты «для жизни»). Отдельная база, не связана с инвест-каталогом.
import { RentalPhoto, CONTACTS } from './rentals';

const API_URL = 'https://plan-b-admin-api-production.up.railway.app';

export interface Sale {
  code: string;
  type?: string | null;
  district: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  area_m2?: string | number | null;
  price: string | number;
  condo?: string | number | null;
  description?: string | null;
  contact: string;
  tags: string[];
  photos: RentalPhoto[];
  cover_index?: number | null;
}

export const SALE_TAG_LABELS: Record<string, string> = { urgent: 'Срочно', below_market: 'Ниже рынка' };

export async function getSales(): Promise<Sale[]> {
  try {
    const res = await fetch(`${API_URL}/api/sales`, { next: { revalidate: 3600, tags: ['sales'] } });
    if (!res.ok) return [];
    return (await res.json()).data as Sale[];
  } catch { return []; }
}

export function saleWaLink(s?: Sale) {
  const c = CONTACTS[s?.contact || 'konstantin'] || CONTACTS.konstantin;
  const text = s ? `Здравствуйте! Интересует объект ${s.code}` : 'Здравствуйте! Хочу подобрать недвижимость для жизни';
  return `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(text)}`;
}
