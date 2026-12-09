'use client';

import { motion } from 'framer-motion';
import { CONTENT } from '@/lib/config';

export function GoodbyeView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md mx-auto px-6 text-center"
    >
      <div className="mx-auto mb-8 h-px w-16 bg-gradient-to-r from-transparent via-[#C8B28A]/60 to-transparent" />
      <p className="text-[10px] uppercase tracking-[0.36em] text-[#9AA1AE] mb-5">
        {CONTENT.goodbye.eyebrow}
      </p>
      <h1 className="font-serif-editorial text-5xl sm:text-6xl font-normal text-[#F2EFE9] mb-6">
        {CONTENT.goodbye.title}
      </h1>
      <p className="text-sm leading-relaxed text-[#9AA1AE] font-light">
        {CONTENT.goodbye.body}
      </p>
    </motion.div>
  );
}