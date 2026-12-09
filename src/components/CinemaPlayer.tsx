'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTENT } from '@/lib/config';

interface CinemaPlayerProps {
  onComplete: () => Promise<void>;
  busy: boolean;
}

export function CinemaPlayer({ onComplete, busy }: CinemaPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const maxWatchedRef = useRef(0);

  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ended, setEnded] = useState(false);

  const handleStart = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    try {
      await vid.play();
      setStarted(true);
      setPaused(false);
    } catch {
      vid.muted = true;
      setMuted(true);
      await vid.play();
      setStarted(true);
      setPaused(false);
    }
  };

  const togglePlay = async () => {
    const vid = videoRef.current;
    if (!vid || ended) return;
    if (vid.paused) {
      await vid.play();
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;

    if (vid.currentTime > maxWatchedRef.current + 1.4) {
      vid.currentTime = maxWatchedRef.current;
      return;
    }

    if (vid.currentTime > maxWatchedRef.current) {
      maxWatchedRef.current = vid.currentTime;
    }

    setProgress(Math.min(100, (vid.currentTime / vid.duration) * 100));
  };

  const handleSeeking = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.currentTime > maxWatchedRef.current + 0.5) {
      vid.currentTime = maxWatchedRef.current;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div className="text-center mb-5">
        <p className="text-[10px] uppercase tracking-[0.34em] text-[#C8B28A] mb-2">
          {CONTENT.video.eyebrow}
        </p>
        <h1 className="font-serif-editorial text-2xl sm:text-3xl text-[#F2EFE9]">
          {CONTENT.video.title}
        </h1>
      </div>

      <div className="archival-card relative overflow-hidden rounded-2xl bg-black">
        <video
          ref={videoRef}
          src={CONTENT.video.src}
          poster={CONTENT.video.poster || undefined}
          playsInline
          preload="auto"
          disablePictureInPicture
          controlsList="nodownload noplaybackrate nofullscreen"
          onContextMenu={(e) => e.preventDefault()}
          onTimeUpdate={handleTimeUpdate}
          onSeeking={handleSeeking}
          onEnded={() => {
            setProgress(100);
            setEnded(true);
            setPaused(true);
          }}
          className="w-full aspect-video object-cover bg-black"
        />

        <AnimatePresence>
          {!started && (
            <motion.button
              type="button"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleStart}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/65 backdrop-blur-xs"
            >
              <span className="h-16 w-16 rounded-full border border-[#C8B28A]/60 bg-black/50 flex items-center justify-center mb-3">
                <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
                  <path d="M2 1.5L16.5 10L2 18.5V1.5Z" fill="#F2EFE9" />
                </svg>
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C8B28A]">
                Tap to Play
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        <div className="px-4 py-3 bg-black/80 border-t border-white/[0.08]">
          <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-[#C8B28A] transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#9AA1AE]">
            <button
              type="button"
              onClick={togglePlay}
              disabled={!started || ended}
              className="hover:text-[#F2EFE9] disabled:opacity-40"
            >
              {ended ? 'Finished' : paused ? 'Play' : 'Pause'}
            </button>
            <button type="button" onClick={toggleMute} className="hover:text-[#F2EFE9]">
              {muted ? 'Unmute' : 'Sound On'}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 min-h-[52px] flex items-center justify-center">
        <AnimatePresence>
          {ended && (
            <motion.button
              type="button"
              disabled={busy}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              onClick={onComplete}
              className="px-9 py-3.5 rounded-full border border-[#C8B28A]/55 bg-[#7A1C2E] text-[11px] uppercase tracking-[0.24em] text-[#F2EFE9] disabled:opacity-50"
            >
              {busy ? 'Opening...' : CONTENT.video.nextCta}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}