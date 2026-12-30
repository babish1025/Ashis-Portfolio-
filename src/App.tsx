import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Laptop, Camera, ChevronDown } from 'lucide-react';
import { StudioScene, type ActiveFocus } from './components/three/StudioScene';
import { Preloader } from './components/ui/Preloader';
import { ProfessionFlipper } from './components/ui/ProfessionFlipper';
import { CategoryPanel } from './components/ui/CategoryPanel';
import { VideoGallery } from './components/galleries/VideoGallery';
import { PhotoGallery } from './components/galleries/PhotoGallery';
import { PortfolioSections } from './components/sections/PortfolioSections';
import { VIDEO_CATEGORIES } from './data/videoProjects';
import { PHOTO_CATEGORIES } from './data/photoProjects';
import { siteConfig } from './data/siteConfig';
import { ambientSound } from './utils/sound';

type ViewMode = 'home' | 'videos' | 'photos';

export function App() {
  const [view, setView] = useState<ViewMode>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeFocus, setActiveFocus] = useState<ActiveFocus>('none');
  const [zoomTarget, setZoomTarget] = useState<ActiveFocus>('none');
  const [soundOn, setSoundOn] = useState(false);
  const [profileImgError, setProfileImgError] = useState(false);

  const hoverTimeoutRef = useRef<number | null>(null);

  const clearHoverTimeout = () => {
    if (hoverTimeoutRef.current !== null) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const handleFocusEnter = useCallback((target: ActiveFocus) => {
    clearHoverTimeout();
    setActiveFocus(target);
  }, []);

  const handleFocusLeave = useCallback(() => {
    clearHoverTimeout();
    hoverTimeoutRef.current = window.setTimeout(() => {
      setActiveFocus('none');
    }, 180);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setView('home');
      setSelectedCategory(null);
      setZoomTarget('none');
      setActiveFocus('none');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openVideoPortfolio = useCallback((category: string | null = null) => {
    setZoomTarget('laptop');
    setSelectedCategory(category);
    window.setTimeout(() => {
      window.history.pushState({ view: 'videos' }, '');
      setView('videos');
      setZoomTarget('none');
      setActiveFocus('none');
      window.scrollTo({ top: 0 });
    }, 580);
  }, []);

  const openPhotoPortfolio = useCallback((category: string | null = null) => {
    setZoomTarget('camera');
    setSelectedCategory(category);
    window.setTimeout(() => {
      window.history.pushState({ view: 'photos' }, '');
      setView('photos');
      setZoomTarget('none');
      setActiveFocus('none');
      window.scrollTo({ top: 0 });
    }, 580);
  }, []);

  const handleBackToHome = useCallback(() => {
    if (window.history.state?.view === 'videos' || window.history.state?.view === 'photos') {
      window.history.back();
    } else {
      setView('home');
      setSelectedCategory(null);
    }
  }, []);

  const handleToggleSound = () => {
    const next = ambientSound.toggle();
    setSoundOn(next);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <Preloader />

      <AnimatePresence mode="wait">
        {view === 'videos' && (
          <VideoGallery
            key="video-gallery"
            initialCategory={selectedCategory}
            onBack={handleBackToHome}
          />
        )}

        {view === 'photos' && (
          <PhotoGallery
            key="photo-gallery"
            initialCategory={selectedCategory}
            onBack={handleBackToHome}
          />
        )}

        {view === 'home' && (
          <motion.main
            key="home-experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Minimal Studio Header */}
            <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 sm:px-10">
              <a
                href="#"
                className="font-serif text-xl tracking-[0.26em] text-white transition hover:text-[#D4AF37]"
              >
                ASHIS
              </a>

              <nav className="hidden items-center gap-8 font-mono text-xs tracking-widest text-[#A1A1AA] uppercase md:flex">
                <a href="#about" className="transition hover:text-white">
                  About
                </a>
                <a href="#contact" className="transition hover:text-white">
                  Contact
                </a>
              </nav>

              <button
                onClick={handleToggleSound}
                aria-label={soundOn ? 'Mute ambient sound' : 'Unmute ambient sound'}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#111111]/80 px-3.5 py-2 font-mono text-[11px] text-zinc-300 backdrop-blur-md transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                {soundOn ? <Volume2 className="h-3.5 w-3.5 text-[#D4AF37]" /> : <VolumeX className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{soundOn ? 'Sound On' : 'Sound Off'}</span>
              </button>
            </header>

            {/* FIRST SCREEN — HERO + 3D STUDIO */}
            <section className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-8">
              {/* Warm Cinematic Vignette */}
              <div className="cinematic-vignette pointer-events-none absolute inset-0 z-10" />

              {/* Intro Heading, Profile Picture (Right) & Mechanical Profession Flipper */}
              <motion.div
                animate={{
                  opacity: activeFocus === 'none' && zoomTarget === 'none' ? 1 : 0.08,
                  y: activeFocus === 'none' ? 0 : -12,
                }}
                transition={{ duration: 0.35 }}
                className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-8 px-6 md:flex-row md:items-center md:px-10"
              >
                {/* Left: Editorial Title & Profession Flipper */}
                <div className="flex flex-col items-center text-center md:items-start md:text-left">
                  <p className="mb-3 font-mono text-[11px] tracking-[0.34em] text-[#D4AF37] uppercase sm:text-xs">
                    CREATIVE DIRECTOR AND CONTENT CREATOR
                  </p>
                  <h1 className="gold-glow-text font-serif text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Hi, I am Ashis and I am a
                  </h1>
                  <div className="mt-5">
                    <ProfessionFlipper />
                  </div>
                </div>

                {/* Right: Full-Height Faded Cutout Portrait + Glowing 2+ Years Experience */}
                <div className="relative flex shrink-0 flex-col items-center">
                  {/* Subtle warm gold aura behind cutout */}
                  <div className="pointer-events-none absolute top-6 h-56 w-56 rounded-full bg-[#D4AF37]/15 blur-3xl sm:h-72 sm:w-72" />

                  <motion.div
                    initial={{ opacity: 0, y: 18, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-80 w-72 sm:h-[440px] sm:w-[360px] md:h-[540px] md:w-[440px] lg:h-[600px] lg:w-[490px]"
                    style={{
                      WebkitMaskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0.45) 85%, rgba(0,0,0,0) 100%)',
                      maskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0.45) 85%, rgba(0,0,0,0) 100%)',
                    }}
                  >
                    {!profileImgError ? (
                      <img
                        src={siteConfig.profileImage}
                        alt="Ashis — Creative Director & Content Creator"
                        onError={() => setProfileImgError(true)}
                        className="h-full w-full object-contain object-bottom drop-shadow-[0_12px_35px_rgba(0,0,0,0.85)]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-serif text-6xl text-[#D4AF37]">
                        A
                      </div>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      boxShadow: [
                        '0 0 14px rgba(212, 175, 55, 0.25)',
                        '0 0 28px rgba(212, 175, 55, 0.65)',
                        '0 0 14px rgba(212, 175, 55, 0.25)',
                      ],
                    }}
                    transition={{
                      opacity: { duration: 0.6, delay: 0.2 },
                      y: { duration: 0.6, delay: 0.2 },
                      boxShadow: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="-mt-4 z-10 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#111111]/95 px-4 py-1.5 font-mono text-xs tracking-[0.22em] text-[#D4AF37] uppercase backdrop-blur-md"
                  >
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#D4AF37]" />
                    <span>{siteConfig.experience}</span>
                  </motion.div>
                </div>
              </motion.div>

              {/* 3D Interactive Stage */}
              <div className="relative z-20 mx-auto my-auto h-[420px] w-full max-w-7xl sm:h-[480px] md:h-[520px]">
                {/* Visible Warm Gold Backlight Glows behind Laptop & Camera */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-around px-8">
                  <div className="h-56 w-56 rounded-full bg-[#D4AF37]/18 blur-[72px] sm:h-72 sm:w-72" />
                  <div className="h-56 w-56 rounded-full bg-[#D4AF37]/18 blur-[72px] sm:h-72 sm:w-72" />
                </div>

                <StudioScene
                  activeFocus={activeFocus}
                  zoomTarget={zoomTarget}
                  onHoverLaptop={(hovered) =>
                    hovered ? handleFocusEnter('laptop') : handleFocusLeave()
                  }
                  onHoverCamera={(hovered) =>
                    hovered ? handleFocusEnter('camera') : handleFocusLeave()
                  }
                  onClickLaptop={() => openVideoPortfolio(null)}
                  onClickCamera={() => openPhotoPortfolio(null)}
                />

                {/* Floating Category Panels (Desktop & Tablet) */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-4 sm:px-10">
                  {/* Camera Photography Categories (Left side when camera is hovered) */}
                  <div className="w-full max-w-sm">
                    <CategoryPanel
                      visible={activeFocus === 'camera' && zoomTarget === 'none'}
                      side="right"
                      title="Photography"
                      subtitle="Sony ZVE10 // Stills"
                      categories={PHOTO_CATEGORIES}
                      onSelectCategory={(cat) => openPhotoPortfolio(cat)}
                      onOpenAll={() => openPhotoPortfolio(null)}
                      onMouseEnter={() => handleFocusEnter('camera')}
                      onMouseLeave={handleFocusLeave}
                    />
                  </div>

                  {/* Laptop Video Editing Categories (Right side when laptop is hovered) */}
                  <div className="w-full max-w-sm">
                    <CategoryPanel
                      visible={activeFocus === 'laptop' && zoomTarget === 'none'}
                      side="left"
                      title="Video Editing"
                      subtitle="Post-Production"
                      categories={VIDEO_CATEGORIES}
                      onSelectCategory={(cat) => openVideoPortfolio(cat)}
                      onOpenAll={() => openVideoPortfolio(null)}
                      onMouseEnter={() => handleFocusEnter('laptop')}
                      onMouseLeave={handleFocusLeave}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Hint & Mobile Tap Controls */}
              <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-6">
                <div className="flex flex-wrap items-center justify-center gap-3 md:hidden">
                  <button
                    onClick={() => openVideoPortfolio(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#111111] px-4 py-2 text-xs text-white"
                  >
                    <Laptop className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Video Edits</span>
                  </button>
                  <button
                    onClick={() => openPhotoPortfolio(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#111111] px-4 py-2 text-xs text-white"
                  >
                    <Camera className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Photography</span>
                  </button>
                </div>

                <div className="hidden items-center gap-8 font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA] uppercase md:flex">
                  <span>Hover or Click Laptop for Video Edits</span>
                  <span className="h-1 w-1 rounded-full bg-[#D4AF37]" />
                  <span>Hover or Click Camera for Photography</span>
                </div>

                <a
                  href="#about"
                  aria-label="Scroll to About section"
                  className="mt-1 text-zinc-500 transition hover:text-[#D4AF37]"
                >
                  <ChevronDown className="h-5 w-5 animate-bounce" />
                </a>
              </div>
            </section>

            {/* ABOUT, TOOLS, SHOWREEL, CONTACT, FOOTER */}
            <PortfolioSections />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
