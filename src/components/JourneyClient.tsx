'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTENT } from '@/lib/config';
import type { ClientJourneyState } from '@/lib/types';
import { AmbientCanvas } from './AmbientCanvas';
import { StoryDeck } from './StoryDeck';
import { ClueOneCard } from './ClueOneCard';
import { CountdownView } from './CountdownView';
import { ClueTwoCoupon } from './ClueTwoCoupon';
import { CinemaPlayer } from './CinemaPlayer';
import { LetterView } from './LetterView';
import { FinalRevealView } from './FinalRevealView';
import { GoodbyeView } from './GoodbyeView';

const EASE = [0.22, 1, 0.36, 1] as const;

export function JourneyClient({ initialState }: { initialState: ClientJourneyState }) {
  const [state, setState] = useState<ClientJourneyState>(initialState);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    window.history.pushState(null, '', window.location.href);
    const onPopState = () => {
      window.history.pushState(null, '', window.location.href);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const refreshState = useCallback(async () => {
    const res = await fetch('/api/journey', { cache: 'no-store' });
    if (res.ok) {
      const next = (await res.json()) as ClientJourneyState;
      setState(next);
    }
  }, []);

  const advance = useCallback(async (action: string) => {
    setBusy(true);
    try {
      const res = await fetch('/api/journey/advance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      if (res.ok) {
        const next = (await res.json()) as ClientJourneyState;
        setState(next);
      }
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        void refreshState();
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [refreshState]);

  return (
    <main className="relative z-10 min-h-[100dvh] w-full flex items-center justify-center py-10">
      <AmbientCanvas />

      <div className="relative z-10 w-full" style={{ perspective: 1300 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={state.stage}
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -22, scale: 0.92, filter: 'blur(10px)' }}
            transition={{ duration: 0.78, ease: EASE }}
            className="w-full"
          >
            {state.stage === 'STORY' && (
              <StoryDeck
                busy={busy}
                onRevealFirstClue={() => advance('START_CLUE_1')}
              />
            )}

            {state.stage === 'CLUE_1' && (
              <ClueOneCard
                busy={busy}
                onComplete={() => advance('FINISH_CLUE_1')}
              />
            )}

            {state.stage === 'COUNTDOWN_1' && state.unlockAt && (
              <CountdownView
                eyebrow={CONTENT.countdown1.eyebrow}
                title={CONTENT.countdown1.title}
                subtitle={CONTENT.countdown1.subtitle}
                unlockAt={state.unlockAt}
                serverNow={state.serverNow}
                onUnlocked={refreshState}
              />
            )}

            {state.stage === 'CLUE_2' && (
              <ClueTwoCoupon onCodeVerified={(next) => setState(next)} />
            )}

            {state.stage === 'COUNTDOWN_2' && state.unlockAt && (
              <CountdownView
                eyebrow={CONTENT.countdown2.eyebrow}
                title={CONTENT.countdown2.title}
                subtitle={CONTENT.countdown2.subtitle}
                unlockAt={state.unlockAt}
                serverNow={state.serverNow}
                onUnlocked={refreshState}
              />
            )}

            {state.stage === 'VIDEO' && (
              <CinemaPlayer
                busy={busy}
                onComplete={() => advance('FINISH_VIDEO')}
              />
            )}

            {state.stage === 'LETTER' && (
              <LetterView
                busy={busy}
                onOpenFinalClue={() => advance('OPEN_FINAL_REVEAL')}
              />
            )}

            {state.stage === 'FINAL_REVEAL' && state.finalRevealExpiresAt && (
              <FinalRevealView
                expiresAt={state.finalRevealExpiresAt}
                serverNow={state.serverNow}
                meetingTimeLabel={state.meetingTimeLabel}
                meetingNote={state.meetingNote}
                onExpired={() => advance('CLOSE_JOURNEY')}
              />
            )}

            {state.stage === 'GOODBYE' && <GoodbyeView />}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}