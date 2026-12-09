export type JourneyStage =
  | 'STORY'
  | 'CLUE_1'
  | 'COUNTDOWN_1'
  | 'CLUE_2'
  | 'COUNTDOWN_2'
  | 'VIDEO'
  | 'LETTER'
  | 'FINAL_REVEAL'
  | 'GOODBYE';

export interface JourneyRow {
  id: string;
  stage: JourneyStage;
  unlock_at: string | null;
  final_reveal_expires_at: string | null;
  meeting_time_label: string;
  meeting_note: string;
  updated_at: string;
}

export interface ClientJourneyState {
  stage: JourneyStage;
  unlockAt: string | null;
  finalRevealExpiresAt: string | null;
  meetingTimeLabel: string;
  meetingNote: string;
  serverNow: string;
}