import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808]"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <span className="font-serif text-4xl tracking-[0.28em] text-white sm:text-5xl">
              ASHIS
            </span>
            <div className="mx-auto mt-5 h-[1px] w-40 overflow-hidden bg-zinc-800">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#D4AF37]"
              />
            </div>
            <p className="mt-3 font-mono text-[10px] tracking-[0.35em] text-[#A1A1AA] uppercase">
              Studio Loading
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
