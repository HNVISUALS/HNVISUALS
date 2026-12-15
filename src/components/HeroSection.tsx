import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, MEDIA_ASSETS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { MagneticButton } from './MagneticButton';
import { InkStampBadge } from './EditorialMotifs';

/**
 * Full-Impact Hero centered on the Approved Woodcut Collage Banner:
 * - Renders hero-collage-banner.webp at 100% vivid clarity (zero muddy wash-out).
 * - Places H.N VISUALS typography inside the banner's natural left dark-ink negative space
 *   so the Cangaceiro, Sun, Church, Filmstrip, and Soldadinho-do-Araripe shine unobstructed.
 * - Docks the preserved video-tv-site.mp4 viewfinder + Bouncing Ball cleanly below.
 */
export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const monitorRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.hero-banner-art',
        { scale: 1.04, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.95, ease: 'power2.out' }
      )
        .fromTo(
          '.hero-type-reveal',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 },
          '-=0.6'
        )
        .fromTo(
          monitorRef.current,
          { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.9, ease: 'power4.out' },
          '-=0.45'
        );
    },
    { scope: containerRef }
  );

  return (
    <section id="home" ref={containerRef} className="relative bg-[#101112] pt-16 overflow-hidden">
      {/* 1. VIVID, UNOBSCURED FULL-BLEED APPROVED COLLAGE BANNER */}
      <div className="relative w-full bg-[#101112] border-b border-[#684638]/70">
        <div className="relative mx-auto max-w-[1680px] aspect-[16/10] sm:aspect-[2/1] w-full overflow-hidden">
          <img
            src="/assets/hn-visuals/composition/hero-collage-banner.webp"
            alt="H.N VISUALS — Colagem Xilográfica do Cangaceiro e Soldadinho-do-Araripe"
            className="hero-banner-art h-full w-full object-cover object-center"
          />

          {/* Subtle left-only gradient on mobile for text legibility; desktop keeps artwork 100% crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101112]/80 via-[#101112]/20 to-transparent sm:via-transparent"
          />

          {/* Official Logo & Positioning nestled cleanly in the banner's built-in left dark-ink space */}
          <div className="absolute inset-0 flex items-start sm:items-center">
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 pt-6 sm:pt-0">
              <div className="max-w-[260px] sm:max-w-[360px] lg:max-w-[420px] space-y-4 sm:space-y-5">
                <div className="hero-type-reveal">
                  <img
                    src="/images/brand/hn-visuals-logo.png"
                    alt="H.N Visual — Edição e Motion"
                    className="w-36 sm:w-52 lg:w-64 h-auto object-contain"
                  />
                </div>

                <div className="hero-type-reveal hidden sm:block">
                  <InkStampBadge variant="teal">
                    Creative Production &amp; Motion
                  </InkStampBadge>
                </div>

                <h1 className="hero-type-reveal hidden sm:block font-display text-xl lg:text-2xl italic font-bold text-[#E8E5DC] leading-snug">
                  {t.hero.titleLine1} {t.hero.titleLine2}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ASYMMETRIC DARKROOM STAGE: PRESERVED VIEWFINDER + MANIFESTO + BOUNCING BALL */}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Preserved Original Banner Video Viewfinder */}
          <div className="lg:col-span-7 space-y-3">
            <div
              ref={monitorRef}
              className="relative w-full aspect-video leather-stitched bg-[#0C0D0E] p-2.5 sm:p-3.5 shadow-2xl"
            >
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 font-mono-tech text-[11px] text-[#B9474B] pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-[#B9474B] blinking-dot" />
                {t.hero.recDot}
              </div>
              <div className="absolute top-4 right-4 z-20 font-mono-tech text-[11px] text-[#E8E5DC]/70 pointer-events-none">
                {t.hero.cameraSpecs}
              </div>
              <div className="absolute bottom-4 left-4 z-20 font-mono-tech text-[11px] text-[#E8E5DC]/70 pointer-events-none">
                {t.hero.fps}
              </div>
              <div className="absolute bottom-4 right-4 z-20 font-mono-tech text-[11px] text-[#E8E5DC]/70 pointer-events-none">
                {t.hero.timecode}
              </div>

              <div className="absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-[#176B70] z-10 pointer-events-none" />
              <div className="absolute top-0 right-0 w-7 h-7 border-t-2 border-r-2 border-[#176B70] z-10 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-7 h-7 border-b-2 border-l-2 border-[#B9474B] z-10 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-[#B9474B] z-10 pointer-events-none" />

              <div className="relative w-full h-full bg-[#101112] overflow-hidden border border-[#CFC5B4]/10">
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

            <div className="flex items-center justify-between gap-4 pt-1">
              <img
                src="/assets/hn-visuals/cultural/leather-trim-horizontal.png"
                alt=""
                aria-hidden="true"
                className="h-7 sm:h-9 w-auto object-contain opacity-95 select-none pointer-events-none"
              />
              <span className="hidden sm:inline font-mono-tech text-[10px] tracking-[0.2em] text-[#CFC5B4]/65 uppercase">
                CULTURAL HERITAGE × DIGITAL FUTURE
              </span>
            </div>
          </div>

          {/* Right: Editorial Positioning + Roles + Magnetic CTAs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="hero-type-reveal flex flex-wrap items-center gap-2 font-mono-tech text-[11px] tracking-[0.15em] text-[#CFC5B4]">
              {t.hero.roles.map((role, idx) => (
                <React.Fragment key={role}>
                  {idx > 0 && <span className="text-[#176B70]">◆</span>}
                  <span className={idx === 2 ? 'text-[#B9474B] font-semibold' : ''}>{role}</span>
                </React.Fragment>
              ))}
            </div>

            <p className="hero-type-reveal text-base sm:text-lg text-[#E8E5DC]/90 leading-relaxed border-l-2 border-[#B9474B] pl-4">
              {t.hero.description}
            </p>

            <div className="hero-type-reveal space-y-2.5 border-y border-dashed border-[#684638]/60 py-4">
              {t.hero.dimensions.map((dim, i) => (
                <div key={dim.tag} className="flex items-baseline gap-3 text-xs">
                  <span
                    className={`font-mono-tech font-bold tracking-[0.18em] w-24 shrink-0 ${
                      i === 1 ? 'text-[#176B70]' : 'text-[#B9474B]'
                    }`}
                  >
                    {dim.tag}
                  </span>
                  <span className="text-[#CFC5B4]/85">{dim.desc}</span>
                </div>
              ))}
            </div>

            <div className="hero-type-reveal flex flex-wrap items-center gap-3.5">
              <MagneticButton
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#B9474B] px-7 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#E8E5DC] hover:bg-[#873C40] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.hero.ctaPrimary}</span>
              </MagneticButton>

              <MagneticButton
                href="#portfolio"
                className="inline-flex items-center gap-2.5 border border-[#684638] bg-[#252A2B]/80 px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#E8E5DC] hover:border-[#176B70] hover:bg-[#176B70]/30 transition-colors"
              >
                <span>{t.hero.ctaSecondary}</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>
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
          className="absolute bottom-0 left-[38%] w-3 h-3 bg-[#B9474B] rotate-45 translate-y-1.5 border border-[#E8E5DC]/50 shadow-[0_0_12px_#176B70] z-20"
          title={t.hero.obstacleTitle}
        />
        <div className="hero-horizontal-bouncing-ball" />
      </div>
    </section>
  );
};
