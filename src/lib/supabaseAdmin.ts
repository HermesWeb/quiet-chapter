import { createClient } from '@supabase/supabase-js';
import type { ClientJourneyState, JourneyRow, JourneyStage } from './types';

const JOURNEY_ID = 'primary';

export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  }

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function isFastMode(): boolean {
  return process.env.DEV_FAST_MODE === 'true';
}

export function getCooldownMs(which: 'CLUE_1' | 'CLUE_2'): number {
  if (isFastMode()) {
    return which === 'CLUE_1' ? 10_000 : 10_000;
  }
  const envVal =
    which === 'CLUE_1'
      ? Number(process.env.CLUE_1_COOLDOWN_HOURS ?? 24)
      : Number(process.env.CLUE_2_COOLDOWN_HOURS ?? 24);
  return Math.max(0, envVal) * 60 * 60 * 1000;
}

export function getFinalRevealMs(): number {
  if (isFastMode()) return 25_000;
  const seconds = Number(process.env.FINAL_REVEAL_SECONDS ?? 180);
  return Math.max(10, seconds) * 1000;
}

export async function notifyMilestone(event: string, extra?: Record<string, unknown>) {
  const webhookUrl = process.env.MILESTONE_WEBHOOK_URL;
  if (!webhookUrl) return;

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: `[Quiet Chapter] Milestone: **${event}** at ${new Date().toISOString()}`,
        event,
        timestamp: new Date().toISOString(),
        ...extra,
      }),
    });
  } catch {
    // Never interrupt the user experience if webhook fails
  }
}

export function serializeState(row: JourneyRow): ClientJourneyState {
  return {
    stage: row.stage,
    unlockAt: row.unlock_at,
    finalRevealExpiresAt: row.final_reveal_expires_at,
    meetingTimeLabel: row.meeting_time_label,
    meetingNote: row.meeting_note,
    serverNow: new Date().toISOString(),
  };
}

export async function getOrPromoteJourneyRow(): Promise<JourneyRow> {
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from('journey')
    .select('*')
    .eq('id', JOURNEY_ID)
    .single<JourneyRow>();

  if (error || !data) {
    throw new Error(`Failed to fetch journey state: ${error?.message ?? 'Row missing'}`);
  }

  const now = Date.now();
  let nextStage: JourneyStage | null = null;

  if (data.stage === 'COUNTDOWN_1' && data.unlock_at && now >= new Date(data.unlock_at).getTime()) {
    nextStage = 'CLUE_2';
  } else if (
    data.stage === 'COUNTDOWN_2' &&
    data.unlock_at &&
    now >= new Date(data.unlock_at).getTime()
  ) {
    nextStage = 'VIDEO';
  } else if (
    data.stage === 'FINAL_REVEAL' &&
    data.final_reveal_expires_at &&
    now >= new Date(data.final_reveal_expires_at).getTime()
  ) {
    nextStage = 'GOODBYE';
  }

  if (!nextStage) return data;

  const { data: updated, error: updateError } = await supabase
    .from('journey')
    .update({
      stage: nextStage,
      unlock_at: null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', JOURNEY_ID)
    .eq('stage', data.stage)
    .select('*')
    .single<JourneyRow>();

  if (updateError || !updated) {
    const { data: fresh } = await supabase
      .from('journey')
      .select('*')
      .eq('id', JOURNEY_ID)
      .single<JourneyRow>();
    return fresh ?? data;
  }

  await notifyMilestone(`AUTO_PROMOTED_TO_${nextStage}`);
  return updated;
}

export async function updateJourneyStage(
  expectedCurrent: JourneyStage,
  patch: Partial<Pick<JourneyRow, 'stage' | 'unlock_at' | 'final_reveal_expires_at'>>
): Promise<JourneyRow> {
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from('journey')
    .update({
      ...patch,
      updated_at: new Date().toISOString(),
    })
    .eq('id', JOURNEY_ID)
    .eq('stage', expectedCurrent)
    .select('*')
    .single<JourneyRow>();

  if (error || !data) {
    return getOrPromoteJourneyRow();
  }

  if (patch.stage) {
    await notifyMilestone(`STAGE_${patch.stage}`);
  }

  return data;
}