'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTENT } from '@/lib/config';

interface ClueOneCardProps {
  onComplete: () => Promise<void>;
  busy: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ClueOneCard({ onComplete, busy }: ClueOneCardProps) {
  const [showSpotifyModal, setShowSpotifyModal] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="w-full max-w-lg mx-auto px-4">
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="archival-card rounded-2xl p-7 sm:p-10"
      >
        <div className="flex items-center justify-between mb-6">
          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.28em] text-[#C8B28A]">
            {CONTENT.clue1.label}
          </span>
          <button
            type="button"
            onClick={() => setShowSpotifyModal(true)}
            className="text-[10px] uppercase tracking-[0.2em] text-[#9AA1AE] hover:text-[#C8B28A] transition-colors underline underline-offset-4"
          >
            Song Prompt
          </button>
        </div>

        <h1 className="font-serif-editorial text-3xl sm:text-4xl text-[#F2EFE9] mb-4">
          {CONTENT.clue1.locationTitle}
        </h1>

        <div className="rounded-xl border border-white/[0.08] bg-black/30 p-4 mb-6">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#9AA1AE] mb-1.5">
            Destination
          </p>
          <p className="text-sm text-[#F2EFE9] leading-relaxed">{CONTENT.clue1.address}</p>
        </div>

        <p className="text-sm leading-relaxed text-[#D7D2C8] font-light mb-3">
          {CONTENT.clue1.hint}
        </p>
        <p className="text-xs leading-relaxed text-[#9AA1AE] italic mb-9">
          {CONTENT.clue1.memoryNote}
        </p>

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="w-full py-3.5 px-6 rounded-full border border-[#C8B28A]/50 bg-[#7A1C2E]/70 hover:bg-[#7A1C2E] text-[11px] uppercase tracking-[0.2em] text-[#F2EFE9] transition-colors"
        >
          {CONTENT.clue1.confirmCta}
        </button>
      </motion.section>

      <AnimatePresence>
        {showSpotifyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 backdrop-blur-md px-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="archival-card w-full max-w-sm rounded-2xl p-7 text-center"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C8B28A] mb-3">
                {CONTENT.clue1.spotifyModal.eyebrow}
              </p>
              <h2 className="font-serif-editorial text-2xl text-[#F2EFE9] mb-2">
                {CONTENT.clue1.spotifyModal.title}
              </h2>
              <p className="text-xs text-[#9AA1AE] leading-relaxed mb-6">
                {CONTENT.clue1.spotifyModal.note}
              </p>

              <div className="rounded-xl border border-white/10 bg-black/40 p-4 mb-6">
                <p className="text-sm font-medium text-[#F2EFE9]">
                  {CONTENT.clue1.spotifyModal.songTitle}
                </p>
                <p className="text-xs text-[#9AA1AE] mt-0.5">
                  {CONTENT.clue1.spotifyModal.artist}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={CONTENT.clue1.spotifyModal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-full bg-[#1DB954]/90 hover:bg-[#1DB954] text-[#08090C] text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  Open in Spotify
                </a>
                <button
                  type="button"
                  onClick={() => setShowSpotifyModal(false)}
                  className="w-full py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#9AA1AE] hover:text-[#F2EFE9] transition-colors"
                >
                  View Clue Location
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {confirmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-md px-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="archival-card w-full max-w-sm rounded-2xl p-7 text-center"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C8B28A] mb-3">
                Point of No Return
              </p>
              <p className="text-sm text-[#D7D2C8] leading-relaxed mb-7">
                {CONTENT.clue1.confirmWarning}
              </p>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  disabled={busy}
                  onClick={onComplete}
                  className="w-full py-3 rounded-full border border-[#C8B28A]/50 bg-[#7A1C2E] text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9] disabled:opacity-50"
                >
                  {busy ? 'Sealing Clue...' : 'Confirm & Start 24h Timer'}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setConfirmOpen(false)}
                  className="w-full py-2 text-[11px] uppercase tracking-[0.2em] text-[#9AA1AE] hover:text-[#F2EFE9]"
                >
                  Not yet
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}