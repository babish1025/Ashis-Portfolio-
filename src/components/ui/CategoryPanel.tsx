import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Film, Camera } from 'lucide-react';

export interface CategoryItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
}

interface CategoryPanelProps {
  visible: boolean;
  side: 'left' | 'right';
  title: string;
  subtitle: string;
  categories: CategoryItem[];
  onSelectCategory: (categoryName: string) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onOpenAll: () => void;
}

export const CategoryPanel: React.FC<CategoryPanelProps> = ({
  visible,
  side,
  title,
  subtitle,
  categories,
  onSelectCategory,
  onMouseEnter,
  onMouseLeave,
  onOpenAll,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, x: side === 'left' ? 24 : -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: side === 'left' ? 24 : -24 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className={`pointer-events-auto z-30 w-full max-w-sm rounded-2xl border border-zinc-800/90 bg-[#111111]/88 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-6 ${
            side === 'left' ? 'md:ml-auto' : 'md:mr-auto'
          }`}
        >
          <div className="mb-4 flex items-center justify-between border-b border-zinc-800/80 pb-3">
            <div>
              <p className="font-mono text-[10px] tracking-[0.28em] text-[#D4AF37] uppercase">
                {subtitle}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-white">{title}</h3>
            </div>
            <button
              onClick={onOpenAll}
              className="flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1.5 font-mono text-[11px] text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
            >
              {side === 'left' ? <Film className="h-3.5 w-3.5" /> : <Camera className="h-3.5 w-3.5" />}
              <span>View All</span>
            </button>
          </div>

          <ul className="space-y-1.5">
            {categories.map((cat) => {
              const isItemHovered = hoveredId === cat.id;
              return (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.name)}
                    onMouseEnter={() => setHoveredId(cat.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="group flex w-full items-center justify-between rounded-xl border border-transparent px-3 py-2.5 text-left transition-all duration-200 hover:border-zinc-800 hover:bg-white/[0.04]"
                  >
                    <div className="pr-3">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-[#D4AF37]">{cat.index}</span>
                        <span className="text-sm font-medium text-zinc-100 transition-colors group-hover:text-white">
                          {cat.name}
                        </span>
                      </div>
                      <AnimatePresence>
                        {isItemHovered && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-1 pl-6 text-xs text-[#A1A1AA]"
                          >
                            {cat.tagline}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D4AF37]" />
                  </button>
                </li>
              );
            })}
          </ul>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
