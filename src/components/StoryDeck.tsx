'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTENT } from '@/lib/config';

interface StoryDeckProps {
  onRevealFirstClue: () => Promise<void>;
  busy: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function StoryDeck({ onRevealFirstClue, busy }: StoryDeckProps) {
  const [entered, setEntered] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cards = CONTENT.story.cards;
  const isLastCard = cardIndex === cards.length - 1;

  useEffect(() => {
    const audio = new Audio(CONTENT.story.audioUrl);
    audio.loop = true;
    audio.volume = 0.55;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const handleEnter = async () => {
    setEntered(true);
    const audio = audioRef.current;
    if (audio) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const handleProceedToClue = async () => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      const fade = setInterval(() => {
        if (audio.volume > 0.06) {
          audio.volume = Math.max(0, audio.volume - 0.06);
        } else {
          audio.pause();
          clearInterval(fade);
        }
      }, 45);
    }
    await onRevealFirstClue();
  };

  if (!entered) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
        transition={{ duration: 0.85, ease: EASE }}
        className="w-full max-w-md mx-auto text-center px-6"
      >
        <p className="text-[10px] uppercase tracking-[0.34em] text-[#C8B28A] mb-6">
          {CONTENT.threshold.eyebrow}
        </p>
        <h1 className="font-serif-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[#F2EFE9] mb-5">
          {CONTENT.threshold.title}
        </h1>
        <p className="text-sm leading-relaxed text-[#9AA1AE] font-light mb-10">
          {CONTENT.threshold.subtitle}
        </p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleEnter}
          className="group relative inline-flex items-center justify-center gap-3 px-9 py-3.5 rounded-full border border-[#C8B28A]/45 bg-[#C8B28A]/10 text-xs uppercase tracking-[0.28em] text-[#F2EFE9] transition-colors hover:bg-[#C8B28A]/20"
        >
          <span>{CONTENT.threshold.cta}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8B28A] transition-transform group-hover:scale-125" />
        </motion.button>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto px-4">
      <div className="relative" style={{ perspective: 1200 }}>
        {!isLastCard && (
          <div
            aria-hidden="true"
            className="absolute inset-x-4 -bottom-3 h-full rounded-2xl border border-white/[0.05] bg-white/[0.015] scale-[0.95] opacity-60 pointer-events-none"
          />
        )}

        <AnimatePresence mode="wait">
          <motion.article
            key={cardIndex}
            initial={{ opacity: 0, y: 28, scale: 0.96, rotateX: 4 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: -24, scale: 0.92, filter: 'blur(8px)' }}
            transition={{ duration: 0.72, ease: EASE }}
            className="archival-card relative rounded-2xl p-7 sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-8">
              <div className="flex items-center gap-3">
                <span className="font-mono-tabular text-[11px] tracking-[0.25em] text-[#C8B28A]">
                  {cards[cardIndex].chapter} / III
                </span>
              </div>

              <button
                type="button"
                onClick={toggleMute}
                className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.22em] text-[#9AA1AE] hover:text-[#F2EFE9] transition-colors"
              >
                <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                  {[0.5, 1, 0.7, 0.9, 0.4].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={
                        isPlaying && !isMuted
                          ? { scaleY: [0.3, h, 0.45, 1, 0.35] }
                          : { scaleY: 0.2 }
                      }
                      transition={{
                        duration: 1.2 + i * 0.17,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="w-[1.5px] h-full origin-bottom bg-[#C8B28A]"
                    />
                  ))}
                </span>
                <span>{isMuted ? 'Muted' : 'Sound On'}</span>
              </button>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.6, ease: EASE }}
              className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#F2EFE9] mb-5"
            >
              {cards[cardIndex].heading}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.65, ease: EASE }}
              className="text-[15px] sm:text-base leading-[1.85] text-[#D7D2C8] font-light mb-10"
            >
              {cards[cardIndex].body}
            </motion.p>

            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-1.5">
                {cards.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-[2px] rounded-full transition-all duration-500 ${
                      idx <= cardIndex ? 'w-6 bg-[#C8B28A]' : 'w-2 bg-white/15'
                    }`}
                  />
                ))}
              </div>

              {!isLastCard ? (
                <button
                  type="button"
                  onClick={() => setCardIndex((i) => i + 1)}
                  className="px-6 py-2.5 rounded-full border border-white/15 bg-white/[0.04] text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9] hover:border-[#C8B28A]/50 transition-colors"
                >
                  Next Page
                </button>
              ) : (
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleProceedToClue}
                  className="px-6 py-3 rounded-full border border-[#C8B28A]/55 bg-[#7A1C2E]/70 text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9] hover:bg-[#7A1C2E] transition-colors disabled:opacity-50"
                >
                  {busy ? 'Unlocking...' : CONTENT.story.finalCta}
                </button>
              )}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}