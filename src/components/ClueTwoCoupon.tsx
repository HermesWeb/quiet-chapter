'use client';

import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { CONTENT } from '@/lib/config';
import type { ClientJourneyState } from '@/lib/types';
import { PasscodeModal } from './PasscodeModal';

interface ClueTwoCouponProps {
  onCodeVerified: (nextState: ClientJourneyState) => void;
}

export function ClueTwoCoupon({ onCodeVerified }: ClueTwoCouponProps) {
  const [foodDrawerOpen, setFoodDrawerOpen] = useState(false);
  const [notGreatClicked, setNotGreatClicked] = useState(false);
  const [passcodeOpen, setPasscodeOpen] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [0, 1], [7, -7]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);
  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(200, 178, 138, 0.16), transparent 62%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="w-full max-w-lg mx-auto px-4" style={{ perspective: 1100 }}>
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="archival-card relative overflow-hidden rounded-2xl p-7 sm:p-10"
      >
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.28em] text-[#C8B28A]">
              {CONTENT.clue2.label} · Pass
            </span>
            <span className="px-2.5 py-1 rounded-full border border-[#C8B28A]/35 text-[9px] uppercase tracking-[0.24em] text-[#C8B28A]">
              Paid in Full
            </span>
          </div>

          <h1 className="font-serif-editorial text-3xl sm:text-4xl text-[#F2EFE9] mb-2">
            {CONTENT.clue2.shopName}
          </h1>
          <p className="text-xs text-[#9AA1AE] mb-7">{CONTENT.clue2.shopAddress}</p>

          <div className="relative my-6 border-t border-dashed border-white/15" />

          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#9AA1AE] mb-1">
                Order Allocation
              </p>
              <p className="text-sm text-[#F2EFE9]">{CONTENT.clue2.orderDetails}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#9AA1AE] mb-1">
                Pass Code
              </p>
              <p className="font-mono-tabular text-sm tracking-[0.18em] text-[#C8B28A]">
                {CONTENT.clue2.couponCode}
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#D7D2C8]/85 bg-black/30 border border-white/[0.06] rounded-xl p-4 mb-8">
            {CONTENT.clue2.staffInstruction}
          </p>

          {!foodDrawerOpen ? (
            <button
              type="button"
              onClick={() => setFoodDrawerOpen(true)}
              className="w-full py-3.5 rounded-full border border-[#C8B28A]/50 bg-[#7A1C2E]/75 hover:bg-[#7A1C2E] text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9] transition-colors"
            >
              {CONTENT.clue2.foodPromptButton}
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-white/10 bg-black/45 p-5 text-center"
            >
              <p className="font-serif-editorial text-xl text-[#F2EFE9] mb-4">
                {CONTENT.clue2.foodQuestion}
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPasscodeOpen(true)}
                  className="py-3 rounded-full border border-[#C8B28A]/60 bg-[#C8B28A]/15 hover:bg-[#C8B28A]/25 text-[11px] uppercase tracking-[0.22em] text-[#F2EFE9] transition-colors"
                >
                  {CONTENT.clue2.foodGoodLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setNotGreatClicked(true)}
                  className="py-3 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.07] text-[11px] uppercase tracking-[0.18em] text-[#9AA1AE] transition-colors"
                >
                  {CONTENT.clue2.foodOtherLabel}
                </button>
              </div>

              {notGreatClicked && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 pt-4 border-t border-white/10"
                >
                  <p className="text-xs text-[#9AA1AE] italic mb-3">
                    {CONTENT.clue2.foodOtherReply}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPasscodeOpen(true)}
                    className="text-[11px] uppercase tracking-[0.22em] text-[#C8B28A] underline underline-offset-4"
                  >
                    Enter the 7-letter code
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {passcodeOpen && (
          <PasscodeModal
            onClose={() => setPasscodeOpen(false)}
            onSuccess={(nextState) => {
              setPasscodeOpen(false);
              onCodeVerified(nextState);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}