'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTENT } from '@/lib/config';

interface LetterViewProps {
  onOpenFinalClue: () => Promise<void>;
  busy: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function LetterView({ onOpenFinalClue, busy }: LetterViewProps) {
  const [warningOpen, setWarningOpen] = useState(false);

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-10">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: EASE }}
        className="archival-card rounded-2xl p-8 sm:p-12"
      >
        <p className="text-[10px] uppercase tracking-[0.34em] text-[#C8B28A] mb-6">
          {CONTENT.letter.eyebrow}
        </p>

        <h1 className="font-serif-editorial text-3xl sm:text-4xl italic text-[#F2EFE9] mb-8">
          {CONTENT.letter.salutation}
        </h1>

        <div className="space-y-6">
          {CONTENT.letter.paragraphs.map((para, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + idx * 0.22, duration: 0.75, ease: EASE }}
              className="text-[15px] sm:text-base leading-[1.9] text-[#E4DFD6] font-light"
            >
              {para}
            </motion.p>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.25, duration: 0.8 }}
          className="font-serif-editorial italic text-xl text-[#C8B28A] mt-10 mb-10"
        >
          {CONTENT.letter.signoff}
        </motion.p>

        <button
          type="button"
          onClick={() => setWarningOpen(true)}
          className="w-full py-3.5 rounded-full border border-[#C8B28A]/55 bg-[#7A1C2E]/80 hover:bg-[#7A1C2E] text-[11px] uppercase tracking-[0.24em] text-[#F2EFE9] transition-colors"
        >
          {CONTENT.letter.finalClueCta}
        </button>
      </motion.article>

      <AnimatePresence>
        {warningOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-lg px-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="archival-card w-full max-w-sm rounded-2xl p-7 text-center"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C8B28A] mb-3">
                Final Window
              </p>
              <h2 className="font-serif-editorial text-2xl text-[#F2EFE9] mb-3">
                {CONTENT.letter.warningTitle}
              </h2>
              <p className="text-xs leading-relaxed text-[#9AA1AE] mb-7">
                {CONTENT.letter.warningBody}
              </p>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  disabled={busy}
                  onClick={onOpenFinalClue}
                  className="w-full py-3.5 rounded-full border border-[#C8B28A]/60 bg-[#7A1C2E] text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9] disabled:opacity-50"
                >
                  {busy ? 'Revealing...' : 'View Final Location'}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setWarningOpen(false)}
                  className="w-full py-2 text-[11px] uppercase tracking-[0.2em] text-[#9AA1AE] hover:text-[#F2EFE9]"
                >
                  Read a little longer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}