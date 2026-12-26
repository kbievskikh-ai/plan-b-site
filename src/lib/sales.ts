// «Горячие предложения по покупке» (объекты «для жизни»). Отдельная база, не связана с инвест-каталогом.
import { RentalPhoto, CONTACTS, contactText, waUrl, tgUrl } from './rentals';

const API_URL = process.env.RENTALS_API_URL || 'https://plan-b-admin-api-production.up.railway.app';

export interface Sale {
  code: string;
  type?: string | null;
  district: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  area_m2?: string | number | null;
  lot_m2?: string | number | null;
  parking?: string | null;
  status?: string;
  price: string | number;
  condo?: string | number | null;
  description?: string | null;
  contact: string;
  tags: string[];
  photos: RentalPhoto[];
  cover_index?: number | null;
  video_url?: string | null;
  old_price?: number | string | null;  // цена до снижения
  price_cut_at?: string | null;        // дата снижения (плашка 30 дней)
}

export const SALE_TAG_LABELS: Record<string, string> = { urgent: 'Срочно', below_market: 'Ниже рынка' };

export async function getSales(): Promise<Sale[]> {
  try {
    const res = await fetch(`${API_URL}/api/sales`, { next: { revalidate: 3600, tags: ['sales'] } });
    if (!res.ok) return [];
    return (await res.json()).data as Sale[];
  } catch { return []; }
}

export async function getSale(code: string): Promise<Sale | null> {
  try {
    const res = await fetch(`${API_URL}/api/sales/${encodeURIComponent(code)}`, { next: { revalidate: 3600, tags: ['sales'] } });
    if (!res.ok) return null;
    return (await res.json()).data as Sale;
  } catch { return null; }
}

const GENERIC_TEXT = 'Здравствуйте! Хочу подобрать недвижимость для жизни';
export function saleWaLink(s?: Sale) {
  return waUrl(CONTACTS.konstantin, s ? contactText('sale', s.code) : GENERIC_TEXT); // на продаже контакт всегда Константин
}
export function saleTgLink(s?: Sale) {
  return tgUrl(CONTACTS.konstantin, s ? contactText('sale', s.code) : GENERIC_TEXT);
}
