import { NextResponse } from 'next/server';
import {
  getCooldownMs,
  getOrPromoteJourneyRow,
  serializeState,
  updateJourneyStage,
} from '@/lib/supabaseAdmin';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { code } = (await request.json()) as { code?: string };
    const current = await getOrPromoteJourneyRow();

    if (current.stage !== 'CLUE_2') {
      return NextResponse.json({ ok: true, state: serializeState(current) });
    }

    const expected = (process.env.JOURNEY_SECRET_CODE ?? 'HERNAME').trim().toUpperCase();
    const submitted = (code ?? '').trim().toUpperCase();

    await new Promise((resolve) => setTimeout(resolve, 350));

    if (submitted.length !== 7 || submitted !== expected) {
      return NextResponse.json(
        { ok: false, message: 'That is not the name written in the letter.' },
        { status: 401 }
      );
    }

    const cooldownMs = getCooldownMs('CLUE_2');
    const updated =
      cooldownMs === 0
        ? await updateJourneyStage('CLUE_2', { stage: 'VIDEO', unlock_at: null })
        : await updateJourneyStage('CLUE_2', {
            stage: 'COUNTDOWN_2',
            unlock_at: new Date(Date.now() + cooldownMs).toISOString(),
          });

    return NextResponse.json({ ok: true, state: serializeState(updated) });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, message: 'Verification error' }, { status: 500 });
  }
}