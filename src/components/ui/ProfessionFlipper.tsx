import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PROFESSIONS = [
  'Cinematographer',
  'Video Editor',
  'Photographer',
  'Photo Editor',
  'VFX Artist',
  'Motion Graphics Designer',
];

export const ProfessionFlipper: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % PROFESSIONS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div
      className="relative inline-flex items-center justify-center perspective-[900px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onClick={() => setIndex((prev) => (prev + 1) % PROFESSIONS.length)}
      title="Hover to pause · Click to cycle"
    >
      <div className="relative flex h-14 min-w-[280px] items-center justify-center overflow-hidden rounded-lg border border-zinc-800/90 bg-[#111111]/90 px-6 shadow-[0_12px_35px_rgba(0,0,0,0.65)] backdrop-blur-md sm:h-16 sm:min-w-[380px] md:min-w-[440px]">
        {/* Subtle gold corner ticks */}
        <span className="absolute top-1.5 left-2 h-1.5 w-1.5 rounded-full bg-[#D4AF37]/60" />
        <span className="absolute top-1.5 right-2 h-1.5 w-1.5 rounded-full bg-[#D4AF37]/60" />

        <AnimatePresence mode="wait">
          <motion.span
            key={PROFESSIONS[index]}
            initial={{ rotateX: 80, y: 18, opacity: 0 }}
            animate={{ rotateX: 0, y: 0, opacity: 1 }}
            exit={{ rotateX: -80, y: -18, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-2xl font-medium tracking-wide text-[#D4AF37] sm:text-3xl md:text-4xl"
          >
            {PROFESSIONS[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
};
