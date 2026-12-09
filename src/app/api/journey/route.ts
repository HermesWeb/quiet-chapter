import { NextResponse } from 'next/server';
import { getOrPromoteJourneyRow, serializeState } from '@/lib/supabaseAdmin';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const row = await getOrPromoteJourneyRow();
    return NextResponse.json(serializeState(row), {
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Unable to load state' }, { status: 500 });
  }
}