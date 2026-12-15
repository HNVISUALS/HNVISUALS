import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight, MessageCircle, Globe } from 'lucide-react';
import { CONTACT_INFO, MEDIA_ASSETS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { MagneticButton } from './MagneticButton';
import { HeroParallaxBanner } from './HeroParallaxBanner';

/**
 * First-Screen Hero:
 * - Desktop (lg+): Full-bleed 2:1 6-layer interactive mouse parallax banner with identity,
 *   positioning, proof line, and 2 CTAs cleanly overlaid in the left dark-ink space.
 * - Mobile (< lg): Clean, airy 2:1 animated parallax banner on top (zero text squishing
 *   over the Cangaceiro/bird!) + well-spaced Hero identity, proof line, and 2 CTAs right below,
 *   all fitting cleanly on the first screen.
 */
export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const monitorRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  // Only play the secondary viewfinder video while visible so it never competes with first paint or burns CPU off-screen
  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.hero-type-reveal',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.06, delay: 0.1 }
      ).fromTo(
        monitorRef.current,
        { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.8, ease: 'power4.out' },
        '-=0.3'
      );
    },
    { scope: containerRef }
  );

  const heroCopyBlock = (
    <div className="space-y-4">
      <div className="hero-type-reveal flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-2 bg-[#e50920] px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f2e8d8]">
          {t.hero.nameBadge}
        </span>
        <span className="inline-flex items-center gap-1.5 border border-[#f2e8d8]/25 bg-[#101112]/80 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#f2e8d8]">
          <Globe className="h-3 w-3 text-[#e50920]" />
          {t.hero.remoteBadge}
        </span>
      </div>

      <h1 className="hero-type-reveal font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-black leading-[0.98] tracking-tight text-[#f2e8d8] drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
        {t.hero.titleLine1}{' '}
        <span className="italic text-[#e50920]">{t.hero.titleLine2}</span>
      </h1>

      <p className="hero-type-reveal text-sm sm:text-base lg:text-lg font-medium text-[#f2e8d8] leading-snug border-l-2 border-[#e50920] pl-3.5">
        {t.hero.positioning}
      </p>

      <p className="hero-type-reveal font-mono-tech text-[11px] sm:text-xs leading-relaxed text-[#dfd2be] bg-[#101112]/75 border border-[#f2e8d8]/15 px-3.5 py-2.5">
        {t.hero.proofLine}
      </p>

      <div className="hero-type-reveal pointer-events-auto flex flex-wrap items-center gap-3 pt-1">
        <MagneticButton
          href={CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2.5 bg-[#e50920] px-5 sm:px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#f2e8d8] hover:bg-[#b8071a] transition-colors shadow-[0_6px_24px_rgba(229,9,32,0.35)]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{t.hero.ctaWhatsapp}</span>
        </MagneticButton>

        <MagneticButton
          href="#reels"
          className="inline-flex items-center gap-2 border border-[#f2e8d8]/40 bg-[#101112]/85 px-5 sm:px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#f2e8d8] hover:border-[#e50920] hover:bg-[#e50920]/20 transition-colors"
        >
          <span>{t.hero.ctaWork}</span>
          <ArrowDownRight className="h-4 w-4" />
        </MagneticButton>
      </div>
    </div>
  );

  return (
    <section id="home" ref={containerRef} className="relative bg-[#101112] pt-16 overflow-hidden">
      {/* 1. 6-LAYER INTERACTIVE WOODCUT PARALLAX BANNER */}
      <div className="relative w-full bg-[#101112] border-b border-[#684638]/70">
        <HeroParallaxBanner>
          {/* Desktop-only left contrast scrim + overlaid copy */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101112]/95 via-[#101112]/55 to-transparent"
          />
          <div className="relative flex h-full items-center">
            <div className="mx-auto w-full max-w-7xl px-8">
              <div className="max-w-[500px]">{heroCopyBlock}</div>
            </div>
          </div>
        </HeroParallaxBanner>

        {/* Mobile / Tablet Dedicated Copy Block (Airy, zero overlap over the 6-layer artwork) */}
        <div className="lg:hidden mx-auto max-w-2xl px-5 py-7 sm:px-8 sm:py-9">
          {heroCopyBlock}
        </div>
      </div>

      {/* 2. COMPACT DARKROOM STAGE: PRESERVED VIEWFINDER + 3 PILLARS + BOUNCING BALL */}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-2.5">
            <div
              ref={monitorRef}
              className="relative w-full aspect-video leather-stitched bg-[#0C0D0E] p-2 sm:p-3 shadow-2xl"
            >
              <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-2 font-mono-tech text-[11px] text-[#e50920] pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-[#e50920] blinking-dot" />
                {t.hero.recDot}
              </div>
              <div className="absolute top-3.5 right-3.5 z-20 font-mono-tech text-[11px] text-[#f2e8d8]/80 pointer-events-none">
                {t.hero.cameraSpecs}
              </div>
              <div className="absolute bottom-3.5 left-3.5 z-20 font-mono-tech text-[11px] text-[#f2e8d8]/80 pointer-events-none">
                {t.hero.fps}
              </div>
              <div className="absolute bottom-3.5 right-3.5 z-20 font-mono-tech text-[11px] text-[#f2e8d8]/80 pointer-events-none">
                {t.hero.timecode}
              </div>

              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#e50920] z-10 pointer-events-none" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#f2e8d8]/60 z-10 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#f2e8d8]/60 z-10 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#e50920] z-10 pointer-events-none" />

              <div className="relative w-full h-full bg-[#101112] overflow-hidden border border-[#f2e8d8]/10">
                <video
                  ref={heroVideoRef}
                  src={MEDIA_ASSETS.heroVideo}
                  poster={MEDIA_ASSETS.heroPoster}
                  loop
                  muted
                  playsInline
                  preload="none"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] text-[#dfd2be]">
              {t.hero.roles.map((role, idx) => (
                <React.Fragment key={role}>
                  {idx > 0 && <span className="text-[#e50920]">◆</span>}
                  <span className={idx === 0 ? 'text-[#f2e8d8] font-semibold' : ''}>{role}</span>
                </React.Fragment>
              ))}
            </div>

            <p className="text-sm sm:text-base text-[#f2e8d8]/90 leading-relaxed">
              {t.hero.description}
            </p>

            <div className="space-y-2.5 border-y border-dashed border-[#684638]/70 py-4">
              {t.hero.dimensions.map((dim) => (
                <div key={dim.tag} className="flex items-baseline gap-3 text-xs sm:text-sm">
                  <span className="font-mono-tech font-bold tracking-[0.16em] w-24 sm:w-28 shrink-0 text-[#e50920]">
                    {dim.tag}
                  </span>
                  <span className="text-[#dfd2be]">{dim.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Preserved Legacy 5s Horizontal Damped Bouncing Ball & Obstacle Track */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full h-12 pointer-events-none z-20 overflow-hidden"
      >
        <div
          className="absolute bottom-0 left-[38%] w-3 h-3 bg-[#e50920] rotate-45 translate-y-1.5 border border-[#f2e8d8]/60 shadow-[0_0_12px_#e50920] z-20"
          title={t.hero.obstacleTitle}
        />
        <div className="hero-horizontal-bouncing-ball" />
      </div>
    </section>
  );
};
