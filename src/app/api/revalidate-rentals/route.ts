import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

// Ревалидация витрины аренды по запросу. Секрет — REVALIDATE_SECRET (env на Vercel).
export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get('x-revalidate-secret') !== secret) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }
  const { code } = await req.json().catch(() => ({}));
  revalidateTag('rentals');
  revalidateTag('sales');
  revalidateTag('reviews');
  revalidatePath('/arenda');
  if (code) revalidatePath(`/arenda/${String(code).toUpperCase()}`);
  revalidatePath('/sitemap.xml');
  return NextResponse.json({ ok: true });
}
