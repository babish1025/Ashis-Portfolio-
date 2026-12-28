import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  PHOTO_CATEGORIES,
  photoProjects,
  type PhotoProject,
  type PhotoCategory,
} from '../../data/photoProjects';

interface PhotoGalleryProps {
  initialCategory?: string | null;
  onBack: () => void;
}

const PhotoCard: React.FC<{
  photo: PhotoProject;
  onClick: () => void;
}> = ({ photo, onClick }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      onClick={onClick}
      className="group mb-5 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#111111] transition-colors duration-300 hover:border-[#D4AF37]/60"
    >
      <div className="relative overflow-hidden bg-zinc-950">
        {!hasError ? (
          <img
            src={photo.imageUrl}
            alt={photo.title}
            loading="lazy"
            onError={() => setHasError(true)}
            className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-black p-6 text-center">
            <Camera className="mb-2 h-8 w-8 text-[#D4AF37]/70" />
            <p className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
              {photo.isDemoPlaceholder ? 'Demo Photo Slot' : 'Image Unavailable'}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Upload to <span className="text-zinc-300">{photo.imageUrl}</span>
            </p>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 opacity-0 transition-all duration-300 group-hover:opacity-100">
          <p className="font-mono text-[10px] tracking-widest text-[#D4AF37] uppercase">
            {photo.category}
          </p>
          <p className="font-serif text-lg text-white">{photo.title}</p>
        </div>
      </div>
    </motion.div>
  );
};

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ initialCategory, onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory || PHOTO_CATEGORIES[0].name
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = photoProjects.filter((p) => p.category === (selectedCategory as PhotoCategory));

  const handleNext = useCallback(() => {
    if (lightboxIndex === null || filtered.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null || filtered.length === 0) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) setLightboxIndex(null);
        else onBack();
      } else if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') handleNext();
        if (e.key === 'ArrowLeft') handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleNext, handlePrev, onBack]);

  const activePhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#080808] px-5 pt-8 pb-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-[#111111] px-5 py-2.5 text-sm text-white transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </button>

          <div className="text-right">
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#D4AF37] uppercase">
              Sony ZVE10 // Stills
            </p>
            <h1 className="font-serif text-3xl font-medium text-white sm:text-4xl">
              Photography Portfolio
            </h1>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {PHOTO_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.name)}
              className={`rounded-full px-4 py-2 font-mono text-xs transition ${
                selectedCategory === cat.name
                  ? 'bg-[#D4AF37] font-semibold text-black'
                  : 'border border-zinc-800 bg-[#111111] text-[#A1A1AA] hover:border-zinc-700 hover:text-white'
              }`}
            >
              {cat.index} — {cat.name}
            </button>
          ))}
        </div>

        {/* Masonry Grid or Empty State */}
        {filtered.length > 0 ? (
          <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {filtered.map((photo, idx) => (
              <PhotoCard key={photo.id} photo={photo} onClick={() => setLightboxIndex(idx)} />
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-[#111111]/50 px-6 py-20 text-center">
            <Camera className="mb-4 h-10 w-10 text-[#D4AF37]/60" />
            <h3 className="font-serif text-2xl text-white">
              No Photographs in {selectedCategory} Yet
            </h3>
            <p className="mt-2 max-w-md text-sm text-[#A1A1AA]">
              Add your images to <code className="text-[#D4AF37]">public/photos/</code> and
              register them in <code className="text-[#D4AF37]">src/data/photoProjects.ts</code>.
            </p>
          </div>
        )}

        {/* Behind the Craft — Individual Category Story */}
        {(() => {
          const activeMeta = PHOTO_CATEGORIES.find((c) => c.name === selectedCategory);
          if (!activeMeta) return null;
          return (
            <div className="mt-20 rounded-2xl border border-zinc-800/80 bg-[#111111] p-8 sm:p-10">
              <p className="font-mono text-[11px] tracking-[0.28em] text-[#D4AF37] uppercase">
                {activeMeta.index} // Behind The Lens
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-white">
                {activeMeta.storyTitle}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A1A1AA]">
                {activeMeta.storyText}
              </p>
            </div>
          );
        })()}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-lg"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 rounded-full border border-zinc-800 bg-[#111111] p-2.5 text-zinc-300 transition hover:border-[#D4AF37] hover:text-white"
              title="Close (Esc)"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 rounded-full border border-zinc-800 bg-[#111111]/80 p-3 text-white transition hover:border-[#D4AF37] sm:left-8"
              title="Previous (Left Arrow)"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] max-w-5xl flex-col items-center"
            >
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="max-h-[75vh] w-auto rounded-lg object-contain shadow-2xl"
              />
              <div className="mt-4 text-center">
                <p className="font-mono text-[11px] tracking-widest text-[#D4AF37] uppercase">
                  {activePhoto.category}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-white">{activePhoto.title}</h3>
                {activePhoto.description && (
                  <p className="mt-1 text-sm text-[#A1A1AA]">{activePhoto.description}</p>
                )}
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 rounded-full border border-zinc-800 bg-[#111111]/80 p-3 text-white transition hover:border-[#D4AF37] sm:right-8"
              title="Next (Right Arrow)"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
