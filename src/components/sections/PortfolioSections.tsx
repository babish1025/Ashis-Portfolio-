import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Mail,
  ExternalLink,
  MessageCircle,
  PlayCircle,
  ArrowUp,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

export const PortfolioSections: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="relative z-10 bg-[#080808] text-white">
      {/* A. ABOUT ASHIS */}
      <section
        id="about"
        className="reveal-section mx-auto max-w-6xl border-t border-zinc-900 px-6 py-24 sm:px-10 md:py-32"
      >
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-xs tracking-[0.28em] text-[#D4AF37] uppercase">
              01 // About Ashis
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight font-medium text-white sm:text-5xl">
              {siteConfig.about.heading}
            </h2>
          </div>
          <div className="space-y-6 md:col-span-7">
            <p className="text-lg leading-relaxed text-zinc-200">{siteConfig.about.intro}</p>
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              {siteConfig.about.philosophy}
            </p>
            <div className="pt-4">
              <p className="mb-3 font-mono text-[11px] tracking-[0.24em] text-[#D4AF37] uppercase">
                Specializations
              </p>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {siteConfig.about.specializations.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-zinc-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* B. SOFTWARE AND TOOLS */}
      <section className="reveal-section mx-auto max-w-6xl border-t border-zinc-900 px-6 py-20 sm:px-10">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.28em] text-[#D4AF37] uppercase">
              02 // Craft & Pipeline
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
              Software & Tools
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#A1A1AA]">
            Industry-standard post-production, color, VFX, and RAW photography suite.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {siteConfig.tools.map((tool, i) => (
            <div
              key={tool.name}
              className="group rounded-2xl border border-zinc-800/80 bg-[#111111] p-5 transition-all duration-300 hover:border-[#D4AF37]/60 hover:-translate-y-1"
            >
              <span className="font-mono text-[11px] text-[#D4AF37]">0{i + 1}</span>
              <h3 className="mt-3 font-serif text-xl font-medium text-white">{tool.name}</h3>
              <p className="mt-1 text-xs text-[#A1A1AA]">{tool.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* C. CONTACT SECTION */}
      <section
        id="contact"
        className="reveal-section mx-auto max-w-6xl border-t border-zinc-900 px-6 py-24 sm:px-10"
      >
        <div className="rounded-3xl border border-zinc-800/90 bg-[#111111] p-8 sm:p-12 md:p-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.28em] text-[#D4AF37] uppercase">
              03 // Collaborations & Bookings
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium text-white sm:text-5xl">
              Let’s create something unforgettable.
            </h2>
            <p className="mt-4 text-base text-[#A1A1AA]">
              Available for commercial cinematography, music videos, editorial photography, and
              post-production.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-zinc-800 bg-[#080808] p-5 transition hover:border-[#D4AF37]"
            >
              <Mail className="h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                  Email
                </p>
                <p className="truncate text-sm font-medium text-white group-hover:text-[#D4AF37]">
                  {siteConfig.contact.email}
                </p>
              </div>
            </a>

            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-zinc-800 bg-[#080808] p-5 transition hover:border-[#D4AF37]"
            >
              <ExternalLink className="h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                  Instagram
                </p>
                <p className="truncate text-sm font-medium text-white group-hover:text-[#D4AF37]">
                  {siteConfig.contact.instagramHandle}
                </p>
              </div>
            </a>

            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-zinc-800 bg-[#080808] p-5 transition hover:border-[#D4AF37]"
            >
              <MessageCircle className="h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                  WhatsApp
                </p>
                <p className="truncate text-sm font-medium text-white group-hover:text-[#D4AF37]">
                  {siteConfig.contact.whatsappNumber}
                </p>
              </div>
            </a>

            <a
              href={siteConfig.contact.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-zinc-800 bg-[#080808] p-5 transition hover:border-[#D4AF37]"
            >
              <PlayCircle className="h-5 w-5 shrink-0 text-[#D4AF37]" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                  YouTube
                </p>
                <p className="truncate text-sm font-medium text-white group-hover:text-[#D4AF37]">
                  {siteConfig.contact.youtubeHandle}
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* E. FOOTER */}
      <footer className="border-t border-zinc-900 px-6 py-10 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <div className="flex items-center gap-3">
              <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              <span className="font-serif text-xl tracking-[0.22em] text-white">ASHIS</span>
              <span className="text-xs text-zinc-500">
                © {new Date().getFullYear()} All Rights Reserved
              </span>
            </div>
            <p className="font-mono text-[11px] tracking-wider text-zinc-500">
              Built by <span className="text-zinc-300">Babish</span> · Contact:{' '}
              <a href="tel:7871679524" className="text-[#D4AF37]/90 transition hover:text-[#D4AF37]">
                7871679524
              </a>
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-[#111111] px-4 py-2 font-mono text-xs text-zinc-300 transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>
    </div>
  );
};
