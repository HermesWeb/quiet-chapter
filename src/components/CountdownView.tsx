'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface CountdownViewProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  unlockAt: string;
  serverNow: string;
  onUnlocked: () => Promise<void>;
}

function formatDuration(ms: number) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export function CountdownView({
  eyebrow,
  title,
  subtitle,
  unlockAt,
  serverNow,
  onUnlocked,
}: CountdownViewProps) {
  const [remainingMs, setRemainingMs] = useState<number>(() =>
    Math.max(0, new Date(unlockAt).getTime() - new Date(serverNow).getTime())
  );

  useEffect(() => {
    const offset = new Date(serverNow).getTime() - Date.now();
    let unlocked = false;

    const tick = () => {
      const serverCurrentMs = Date.now() + offset;
      const diff = new Date(unlockAt).getTime() - serverCurrentMs;
      setRemainingMs(Math.max(0, diff));

      if (diff <= 0 && !unlocked) {
        unlocked = true;
        void onUnlocked();
      }
    };

    const interval = setInterval(tick, 250);
    return () => clearInterval(interval);
  }, [unlockAt, serverNow, onUnlocked]);

  const { hours, minutes, seconds } = formatDuration(remainingMs);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-lg mx-auto px-5 text-center"
    >
      <p className="text-[10px] uppercase tracking-[0.34em] text-[#C8B28A] mb-4">{eyebrow}</p>
      <h1 className="font-serif-editorial text-3xl sm:text-4xl text-[#F2EFE9] mb-3">{title}</h1>
      <p className="text-sm text-[#9AA1AE] font-light mb-12 max-w-sm mx-auto">{subtitle}</p>

      <div className="archival-card inline-flex items-center justify-center gap-4 sm:gap-6 px-8 sm:px-12 py-8 rounded-2xl">
        {[
          { label: 'Hours', val: hours },
          { label: 'Min', val: minutes },
          { label: 'Sec', val: seconds },
        ].map((unit, idx) => (
          <div key={unit.label} className="flex items-center gap-4 sm:gap-6">
            <div className="flex flex-col items-center">
              <span className="font-mono-tabular text-4xl sm:text-5xl font-normal tracking-tight text-[#F2EFE9]">
                {unit.val}
              </span>
              <span className="text-[9px] uppercase tracking-[0.28em] text-[#9AA1AE] mt-2">
                {unit.label}
              </span>
            </div>
            {idx < 2 && <span className="text-2xl text-[#C8B28A]/45 -mt-5">:</span>}
          </div>
        ))}
      </div>

      <p className="text-[11px] text-[#9AA1AE]/70 mt-10 tracking-wide">
        You can close this page—the clock stays alive until you return.
      </p>
    </motion.div>
  );
}