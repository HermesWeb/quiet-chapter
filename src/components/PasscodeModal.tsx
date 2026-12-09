'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CONTENT } from '@/lib/config';
import type { ClientJourneyState } from '@/lib/types';

interface PasscodeModalProps {
  onClose: () => void;
  onSuccess: (nextState: ClientJourneyState) => void;
}

const SLOTS = 7;

export function PasscodeModal({ onClose, onSuccess }: PasscodeModalProps) {
  const [chars, setChars] = useState<string[]>(Array(SLOTS).fill(''));
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const updateChar = (index: number, raw: string) => {
    setError(null);
    const cleaned = raw.replace(/[^a-zA-Z]/g, '').toUpperCase();
    if (!cleaned) {
      const next = [...chars];
      next[index] = '';
      setChars(next);
      return;
    }

    if (cleaned.length > 1) {
      const next = [...chars];
      for (let i = 0; i < SLOTS && i < cleaned.length; i++) {
        next[i] = cleaned[i];
      }
      setChars(next);
      const focusIdx = Math.min(SLOTS - 1, cleaned.length);
      inputsRef.current[focusIdx]?.focus();
      return;
    }

    const next = [...chars];
    next[index] = cleaned[0];
    setChars(next);

    if (index < SLOTS - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !chars[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
    if (e.key === 'Enter' && chars.every(Boolean)) {
      void handleSubmit();
    }
  };

  const handleSubmit = async () => {
    const code = chars.join('');
    if (code.length !== SLOTS || submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/journey/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        message?: string;
        state?: ClientJourneyState;
      };

      if (!res.ok || !data.ok || !data.state) {
        setError(data.message ?? 'Incorrect key.');
        setShakeKey((k) => k + 1);
        setChars(Array(SLOTS).fill(''));
        inputsRef.current[0]?.focus();
        return;
      }

      onSuccess(data.state);
    } catch {
      setError('Connection issue. Try once more.');
    } finally {
      setSubmitting(false);
    }
  };

  const isComplete = chars.every((c) => c.length === 1);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-lg px-4"
    >
      <motion.div
        key={shakeKey}
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={
          shakeKey > 0
            ? { opacity: 1, scale: 1, y: 0, x: [0, -10, 10, -7, 7, -3, 0] }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{ duration: 0.45 }}
        className="archival-card w-full max-w-md rounded-2xl p-7 sm:p-9 text-center"
      >
        <p className="text-[10px] uppercase tracking-[0.32em] text-[#C8B28A] mb-3">
          {CONTENT.clue2.passcodePrompt.eyebrow}
        </p>
        <h2 className="font-serif-editorial text-3xl text-[#F2EFE9] mb-2">
          {CONTENT.clue2.passcodePrompt.title}
        </h2>
        <p className="text-xs text-[#9AA1AE] leading-relaxed mb-8">
          {CONTENT.clue2.passcodePrompt.subtitle}
        </p>

        <div className="flex items-center justify-center gap-2 sm:gap-2.5 mb-6">
          {chars.map((char, idx) => (
            <input
              key={idx}
              ref={(el) => {
                inputsRef.current[idx] = el;
              }}
              type="text"
              inputMode="text"
              autoComplete="off"
              autoCapitalize="characters"
              maxLength={SLOTS}
              value={char}
              autoFocus={idx === 0}
              onChange={(e) => updateChar(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              aria-label={`Letter ${idx + 1} of 7`}
              className="font-mono-tabular w-10 h-13 sm:w-11 sm:h-14 rounded-lg border border-white/15 bg-black/45 text-center text-lg uppercase text-[#F2EFE9] focus:outline-none focus:border-[#C8B28A] focus:bg-[#C8B28A]/10 transition-all"
            />
          ))}
        </div>

        {error && (
          <p className="text-xs text-[#E57373] mb-5 tracking-wide">{error}</p>
        )}

        <div className="flex flex-col gap-3">
          <button
            type="button"
            disabled={!isComplete || submitting}
            onClick={handleSubmit}
            className="w-full py-3.5 rounded-full border border-[#C8B28A]/55 bg-[#7A1C2E] text-[11px] uppercase tracking-[0.24em] text-[#F2EFE9] disabled:opacity-35 transition-opacity"
          >
            {submitting ? 'Verifying...' : 'Unlock Next Chapter'}
          </button>

          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            className="w-full py-2 text-[11px] uppercase tracking-[0.2em] text-[#9AA1AE] hover:text-[#F2EFE9]"
          >
            Back to Coupon
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}