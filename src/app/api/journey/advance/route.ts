import { NextResponse } from 'next/server';
import {
  getCooldownMs,
  getFinalRevealMs,
  getOrPromoteJourneyRow,
  serializeState,
  updateJourneyStage,
} from '@/lib/supabaseAdmin';

export const dynamic = 'force-dynamic';

type AdvanceAction =
  | 'START_CLUE_1'
  | 'FINISH_CLUE_1'
  | 'FINISH_VIDEO'
  | 'OPEN_FINAL_REVEAL'
  | 'CLOSE_JOURNEY';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { action?: AdvanceAction };
    const action = body.action;
    const current = await getOrPromoteJourneyRow();

    if (action === 'START_CLUE_1' && current.stage === 'STORY') {
      const updated = await updateJourneyStage('STORY', { stage: 'CLUE_1' });
      return NextResponse.json(serializeState(updated));
    }

    if (action === 'FINISH_CLUE_1' && current.stage === 'CLUE_1') {
      const cooldownMs = getCooldownMs('CLUE_1');
      if (cooldownMs === 0) {
        const updated = await updateJourneyStage('CLUE_1', { stage: 'CLUE_2', unlock_at: null });
        return NextResponse.json(serializeState(updated));
      }
      const unlockAt = new Date(Date.now() + cooldownMs).toISOString();
      const updated = await updateJourneyStage('CLUE_1', {
        stage: 'COUNTDOWN_1',
        unlock_at: unlockAt,
      });
      return NextResponse.json(serializeState(updated));
    }

    if (action === 'FINISH_VIDEO' && current.stage === 'VIDEO') {
      const updated = await updateJourneyStage('VIDEO', { stage: 'LETTER' });
      return NextResponse.json(serializeState(updated));
    }

    if (action === 'OPEN_FINAL_REVEAL' && current.stage === 'LETTER') {
      const expiresAt = new Date(Date.now() + getFinalRevealMs()).toISOString();
      const updated = await updateJourneyStage('LETTER', {
        stage: 'FINAL_REVEAL',
        final_reveal_expires_at: expiresAt,
      });
      return NextResponse.json(serializeState(updated));
    }

    if (action === 'CLOSE_JOURNEY' && current.stage === 'FINAL_REVEAL') {
      const expiresAtMs = current.final_reveal_expires_at
        ? new Date(current.final_reveal_expires_at).getTime()
        : 0;
      if (Date.now() >= expiresAtMs - 2000) {
        const updated = await updateJourneyStage('FINAL_REVEAL', { stage: 'GOODBYE' });
        return NextResponse.json(serializeState(updated));
      }
    }

    return NextResponse.json(serializeState(current));
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Transition failed' }, { status: 500 });
  }
}