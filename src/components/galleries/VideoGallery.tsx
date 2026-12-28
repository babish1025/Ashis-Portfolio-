import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, X, Film, AlertCircle, Maximize2 } from 'lucide-react';
import {
  VIDEO_CATEGORIES,
  videoProjects,
  type VideoProject,
  type VideoCategory,
} from '../../data/videoProjects';

interface VideoGalleryProps {
  initialCategory?: string | null;
  onBack: () => void;
}

const VideoCard: React.FC<{
  project: VideoProject;
  onSelect: (project: VideoProject) => void;
}> = ({ project, onSelect }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasError, setHasError] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseEnter = () => {
    setIsHovering(true);
    if (videoRef.current && !hasError) {
      videoRef.current.play().catch(() => {
        // Autoplay blocked or file missing; handled gracefully
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const isVerticalReel =
    project.category === 'Content Reel Edits' || project.category === 'Motion Graphic Edits';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#111111] transition-colors duration-300 hover:border-[#D4AF37]/60"
    >
      <div
        className={`relative w-full overflow-hidden bg-zinc-950 ${
          isVerticalReel ? 'aspect-[9/14]' : 'aspect-video'
        }`}
      >
        {!hasError ? (
          <video
            ref={videoRef}
            src={project.videoUrl}
            poster={project.thumbnailUrl}
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-black p-6 text-center">
            <Film className="mb-2 h-8 w-8 text-[#D4AF37]/70" />
            <p className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
              {project.isDemoPlaceholder ? 'Demo Slot Ready' : 'Video Unavailable'}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Upload to <span className="text-zinc-300">{project.videoUrl}</span>
            </p>
          </div>
        )}

        {/* Overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-300 ${
            isHovering ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-black/60 text-[#D4AF37] backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </div>
        </div>

        {project.duration && (
          <span className="absolute right-3 bottom-3 rounded bg-black/75 px-2 py-0.5 font-mono text-[11px] text-zinc-200 backdrop-blur-sm">
            {project.duration}
          </span>
        )}
      </div>

      <div className="p-5">
        <p className="font-mono text-[11px] tracking-wider text-[#D4AF37] uppercase">
          {project.category}
        </p>
        <h3 className="mt-1 font-serif text-xl font-medium text-white transition-colors group-hover:text-[#D4AF37]">
          {project.title}
        </h3>
        {project.description && (
          <p className="mt-2 line-clamp-2 text-sm text-[#A1A1AA]">{project.description}</p>
        )}
      </div>
    </motion.article>
  );
};

export const VideoGallery: React.FC<VideoGalleryProps> = ({ initialCategory, onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory || VIDEO_CATEGORIES[0].name
  );
  const [activeVideo, setActiveVideo] = useState<VideoProject | null>(null);
  const [playerError, setPlayerError] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeVideo) setActiveVideo(null);
        else onBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo, onBack]);

  const filtered = videoProjects.filter((p) => p.category === (selectedCategory as VideoCategory));

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#080808] px-5 pt-8 pb-24 sm:px-10 lg:px-16"
    >
      {/* Top Bar */}
      <div className="mx-auto max-w-7xl">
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
              POST-PRODUCTION
            </p>
            <h1 className="font-serif text-3xl font-medium text-white sm:text-4xl">
              Video Editing Portfolio
            </h1>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {VIDEO_CATEGORIES.map((cat) => (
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

        {/* Grid or Empty State */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <VideoCard
                key={project.id}
                project={project}
                onSelect={(p) => {
                  setPlayerError(false);
                  setActiveVideo(p);
                }}
              />
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-[#111111]/50 px-6 py-20 text-center">
            <Film className="mb-4 h-10 w-10 text-[#D4AF37]/60" />
            <h3 className="font-serif text-2xl text-white">No Videos in {selectedCategory} Yet</h3>
            <p className="mt-2 max-w-md text-sm text-[#A1A1AA]">
              Add your `.mp4` files to <code className="text-[#D4AF37]">public/videos/</code> and
              register them in <code className="text-[#D4AF37]">src/data/videoProjects.ts</code>.
            </p>
          </div>
        )}

        {/* Behind the Craft — Individual Category Story */}
        {(() => {
          const activeMeta = VIDEO_CATEGORIES.find((c) => c.name === selectedCategory);
          if (!activeMeta) return null;
          return (
            <div className="mt-20 rounded-2xl border border-zinc-800/80 bg-[#111111] p-8 sm:p-10">
              <p className="font-mono text-[11px] tracking-[0.28em] text-[#D4AF37] uppercase">
                {activeMeta.index} // Behind The Craft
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

      {/* Fullscreen-capable Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-lg sm:p-8"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#0b0b0d] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-zinc-800/80 px-5 py-3.5">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-[#D4AF37] uppercase">
                    {activeVideo.category}
                  </p>
                  <h3 className="font-serif text-xl text-white">{activeVideo.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  {!playerError && (
                    <button
                      onClick={() => modalVideoRef.current?.requestFullscreen?.()}
                      className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                      title="Fullscreen"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    onClick={() => setActiveVideo(null)}
                    className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                    title="Close (Esc)"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-video w-full bg-black">
                {!playerError ? (
                  <video
                    ref={modalVideoRef}
                    src={activeVideo.videoUrl}
                    poster={activeVideo.thumbnailUrl}
                    controls
                    autoPlay
                    playsInline
                    onError={() => setPlayerError(true)}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <AlertCircle className="mb-3 h-10 w-10 text-[#D4AF37]" />
                    <p className="font-serif text-2xl text-white">Video File Not Found</p>
                    <p className="mt-2 max-w-md text-sm text-[#A1A1AA]">
                      Place your video at{' '}
                      <code className="text-[#D4AF37]">public{activeVideo.videoUrl}</code> to
                      preview it here.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
