import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight, MessageCircle, Globe } from 'lucide-react';
import { CONTACT_INFO, MEDIA_ASSETS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { MagneticButton } from './MagneticButton';
import { HeroParallaxBanner } from './HeroParallaxBanner';

/**
 * First-Screen Hero:
 * - Above the fold (zero scroll needed): Henrique Neto, Editor de Vídeo & Motion Designer,
 *   positioning, proof line (Desde 2020 · +100 cursos Kiwify/Hotmart · gestão de pipeline),
 *   remote work badge (zero geographic location), and 2 CTAs ("Ver trabalhos" + "Falar no WhatsApp").
 * - 6-layer woodcut parallax runs live underneath as an interactive motion demonstration.
 * - Preserved legacy video-tv-site.mp4 viewfinder + 5s damped Bouncing Ball docked cleanly below.
 */
export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const monitorRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.hero-type-reveal',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, delay: 0.15 }
      ).fromTo(
        monitorRef.current,
        { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.85, ease: 'power4.out' },
        '-=0.35'
      );
    },
    { scope: containerRef }
  );

  return (
    <section id="home" ref={containerRef} className="relative bg-[#101112] pt-16 overflow-hidden">
      {/* 1. ABOVE-THE-FOLD HERO WITH 6-LAYER INTERACTIVE PARALLAX DEMO */}
      <div className="relative w-full bg-[#101112] border-b border-[#684638]/70">
        <HeroParallaxBanner>
          {/* Contrast scrim strictly on the left/bottom so typography & CTAs are 100% legible without obscuring the artwork */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101112]/95 via-[#101112]/70 to-transparent lg:via-[#101112]/45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101112]/80 via-transparent to-[#101112]/35 sm:hidden"
          />

          <div className="relative flex min-h-[540px] sm:min-h-[600px] lg:min-h-0 lg:h-full items-center">
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 py-10 sm:py-12">
              <div className="max-w-lg lg:max-w-[500px] space-y-4 sm:space-y-5">
                {/* Eyebrow: Name + Remote Format (No location anywhere) */}
                <div className="hero-type-reveal flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 bg-[#e50920] px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f2e8d8]">
                    {t.hero.nameBadge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-[#f2e8d8]/25 bg-[#101112]/75 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.15em] text-[#f2e8d8]">
                    <Globe className="h-3 w-3 text-[#e50920]" />
                    {t.hero.remoteBadge}
                  </span>
                </div>

                {/* Main Role H1 */}
                <h1 className="hero-type-reveal font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-black leading-[0.98] tracking-tight text-[#f2e8d8] drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
                  {t.hero.titleLine1}{' '}
                  <span className="italic text-[#e50920]">{t.hero.titleLine2}</span>
                </h1>

                {/* Clear Positioning */}
                <p className="hero-type-reveal text-sm sm:text-base lg:text-lg font-medium text-[#f2e8d8] leading-snug border-l-2 border-[#e50920] pl-3.5 drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]">
                  {t.hero.positioning}
                </p>

                {/* Proof Line */}
                <p className="hero-type-reveal font-mono-tech text-[11px] sm:text-xs leading-relaxed text-[#dfd2be] bg-[#101112]/70 backdrop-blur-[2px] border border-[#f2e8d8]/15 px-3.5 py-2.5">
                  {t.hero.proofLine}
                </p>

                {/* Two Visible CTAs above the fold (pointer-events-auto so clicks work while mouse still drives parallax) */}
                <div className="hero-type-reveal pointer-events-auto flex flex-wrap items-center gap-3 pt-1">
                  <MagneticButton
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#e50920] px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.15em] text-[#f2e8d8] hover:bg-[#b8071a] transition-colors shadow-[0_6px_24px_rgba(229,9,32,0.35)]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.hero.ctaWhatsapp}</span>
                  </MagneticButton>

                  <MagneticButton
                    href="#portfolio"
                    className="inline-flex items-center gap-2 border border-[#f2e8d8]/40 bg-[#101112]/85 px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.15em] text-[#f2e8d8] hover:border-[#e50920] hover:bg-[#e50920]/20 transition-colors"
                  >
                    <span>{t.hero.ctaWork}</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </HeroParallaxBanner>
      </div>

      {/* 2. COMPACT DARKROOM STAGE: PRESERVED VIEWFINDER + 3 PILLARS + BOUNCING BALL */}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Preserved Original Banner Video Viewfinder */}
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
                  src={MEDIA_ASSETS.heroVideo}
                  poster={MEDIA_ASSETS.heroPoster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: 3 Core Professional Dimensions */}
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
                  <span className="font-mono-tech font-bold tracking-[0.16em] w-28 shrink-0 text-[#e50920]">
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
        className="absolute bottom-0 left-0 w-full h-12 pointer-events-none z-30 overflow-hidden"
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
