'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CONTENT } from '@/lib/config';

interface FinalRevealViewProps {
  expiresAt: string;
  serverNow: string;
  meetingTimeLabel: string;
  meetingNote: string;
  onExpired: () => Promise<void>;
}

export function FinalRevealView({
  expiresAt,
  serverNow,
  meetingTimeLabel,
  meetingNote,
  onExpired,
}: FinalRevealViewProps) {
  const [remainingMs, setRemainingMs] = useState<number>(() =>
    Math.max(0, new Date(expiresAt).getTime() - new Date(serverNow).getTime())
  );

  useEffect(() => {
    const offset = new Date(serverNow).getTime() - Date.now();
    let expired = false;

    const tick = () => {
      const serverCurrent = Date.now() + offset;
      const diff = new Date(expiresAt).getTime() - serverCurrent;
      setRemainingMs(Math.max(0, diff));

      if (diff <= 0 && !expired) {
        expired = true;
        void onExpired();
      }
    };

    const id = setInterval(tick, 200);
    return () => clearInterval(id);
  }, [expiresAt, serverNow, onExpired]);

  const totalSec = Math.max(0, Math.ceil(remainingMs / 1000));
  const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const secs = String(totalSec % 60).padStart(2, '0');

  const decayFactor = totalSec <= 25 ? Math.max(0, (25 - totalSec) / 25) : 0;
  const grayscale = Math.round(decayFactor * 100);
  const brightness = 1 - decayFactor * 0.45;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{
        opacity: totalSec === 0 ? 0 : 1,
        scale: totalSec === 0 ? 0.92 : 1,
      }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-lg mx-auto px-4"
    >
      <div className="archival-card overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-black/40">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C8B28A]">
            {CONTENT.finalReveal.eyebrow}
          </span>
          <span
            className={`font-mono-tabular text-sm tracking-[0.18em] ${
              totalSec <= 30 ? 'text-[#E57373]' : 'text-[#F2EFE9]'
            }`}
          >
            {mins}:{secs}
          </span>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CONTENT.finalReveal.imageUrl}
            alt={CONTENT.finalReveal.imageAlt}
            style={{
              filter: `grayscale(${grayscale}%) brightness(${brightness})`,
              transition: 'filter 0.4s linear',
            }}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090C] via-transparent to-transparent opacity-80" />
        </div>

        <div className="p-7 sm:p-9 text-center">
          <p className="font-serif-editorial text-3xl text-[#F2EFE9] mb-2">{meetingNote}</p>
          <p className="font-mono-tabular text-sm uppercase tracking-[0.26em] text-[#C8B28A] mb-6">
            {meetingTimeLabel}
          </p>
          <p className="text-xs leading-relaxed text-[#9AA1AE] max-w-sm mx-auto">
            {CONTENT.finalReveal.caption}
          </p>
        </div>
      </div>
    </motion.div>
  );
}