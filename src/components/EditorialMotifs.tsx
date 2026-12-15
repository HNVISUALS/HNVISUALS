import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Real jagged torn-paper SVG edge to transition organically between
 * contrasting editorial surfaces (#101112 Charcoal <-> #f2e8d8 Cream Paper).
 */
export const TornPaperEdge: React.FC<{
  fromColor: string;
  toColor: string;
  flip?: boolean;
}> = ({ fromColor, toColor, flip = false }) => {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none select-none -my-px"
      style={{ backgroundColor: fromColor }}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className={`block w-full h-8 sm:h-12 ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,32 L38,24 L74,38 L122,18 L168,35 L210,22 L262,40 L315,15 L368,34 L418,20 L476,39 L530,16 L588,33 L642,22 L700,42 L755,14 L812,35 L868,19 L924,38 L982,21 L1040,36 L1095,15 L1152,37 L1210,20 L1268,39 L1325,18 L1382,34 L1440,24 L1440,56 L0,56 Z"
          fill={toColor}
        />
      </svg>
    </div>
  );
};

/**
 * Scroll-Scrubbed Kinetic Cinema Ticker + Rotating Reisado Medallion
 */
export const KineticScrollMarquee: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!trackRef.current) return;

      gsap.to(trackRef.current, {
        xPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    },
    { scope: wrapperRef }
  );

  const items = [
    'H.N VISUALS',
    'DIRECT RESPONSE',
    'REELS EM VOLUME',
    'MOTION DESIGN 2D',
    'IA PARA VÍDEO',
    'INFOPRODUTOS',
    'PÓS-PRODUÇÃO',
  ];

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y border-[#684638]/60 bg-[#0B0C0D] py-3 select-none"
    >
      <div className="filmstrip-track mb-2 opacity-65" />
      <div ref={trackRef}>
        <div className="animate-kinetic-ticker flex w-max items-center gap-8 px-6 font-display text-lg sm:text-2xl font-extrabold uppercase tracking-[0.14em] text-[#f2e8d8]">
          {[...items, ...items, ...items].map((label, idx) => (
            <React.Fragment key={`${label}-${idx}`}>
              <span className={idx % 2 === 1 ? 'italic text-[#e50920]' : ''}>{label}</span>
              <img
                src="/assets/hn-visuals/cultural/reisado-ornament-medallion.png"
                alt=""
                loading="lazy"
                className="animate-slow-spin h-6 w-6 sm:h-7 sm:w-7 object-contain opacity-95"
              />
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="filmstrip-track mt-2 opacity-65" />
    </div>
  );
};

/**
 * Animated Motion-Designer Bezier Keyframe Curve & Audio Equalizer Strip
 */
export const AnimatedBezierTimeline: React.FC<{ dark?: boolean }> = ({ dark = true }) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        paused: true,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          onEnter: () => tl.play(),
          onEnterBack: () => tl.play(),
          onLeave: () => tl.pause(),
          onLeaveBack: () => tl.pause(),
        },
      });

      tl.fromTo(
        '.bezier-path-draw',
        { strokeDashoffset: 320 },
        {
          strokeDashoffset: 0,
          duration: 1.8,
          repeat: -1,
          repeatDelay: 2.2,
          ease: 'power2.inOut',
        },
        0
      );

      tl.to(
        '.eq-bar-pulse',
        {
          scaleY: () => gsap.utils.random(0.25, 1.0),
          duration: 0.38,
          repeat: -1,
          yoyo: true,
          stagger: { each: 0.05, from: 'random' },
          ease: 'sine.inOut',
        },
        0
      );
    },
    { scope: ref }
  );

  const bars = [14, 24, 18, 30, 22, 12, 28, 20, 16, 26, 14, 22];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`flex flex-wrap items-center justify-between gap-4 border px-4 py-2.5 font-mono-tech text-[10px] tracking-[0.18em] ${
        dark
          ? 'border-[#684638]/60 bg-[#141617] text-[#dfd2be]'
          : 'border-[#101112]/25 bg-[#e5d9c4]/60 text-[#101112]'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="text-[#e50920] font-semibold">◆ KEYFRAME_EASE</span>
        <svg width="160" height="28" viewBox="0 0 160 28" fill="none" className="overflow-visible">
          <line x1="6" y1="22" x2="154" y2="22" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 3" />
          <path
            d="M 8 22 C 45 22, 52 5, 84 14 C 112 22, 125 6, 152 6"
            stroke="#e50920"
            strokeWidth="2"
            strokeDasharray="320"
            className="bezier-path-draw"
          />
          <polygon points="8,18 12,22 8,26 4,22" fill="#e50920" />
          <polygon points="84,10 88,14 84,18 80,14" fill={dark ? '#f2e8d8' : '#101112'} />
          <polygon points="152,2 156,6 152,10 148,6" fill="#e50920" />
        </svg>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-end gap-[3px] h-5">
          {bars.map((h, i) => (
            <span
              key={i}
              className="eq-bar-pulse w-[2.5px] origin-bottom rounded-t-sm"
              style={{
                height: `${h}px`,
                maxHeight: '20px',
                backgroundColor: i % 3 === 0 ? '#e50920' : dark ? '#f2e8d8' : '#101112',
              }}
            />
          ))}
        </div>
        <span className="hidden sm:inline uppercase opacity-80">24FPS · TIMELINE SYNC</span>
      </div>
    </div>
  );
};

/**
 * Scroll-Linked Parallax Craft Ornament
 */
export const ScrollParallaxEmblem: React.FC<{
  src: string;
  className?: string;
  speed?: number;
  rotate?: number;
}> = ({ src, className = '', speed = 28, rotate = 10 }) => {
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    if (!imgRef.current) return;

    gsap.fromTo(
      imgRef.current,
      { y: -speed, rotation: -rotate / 2 },
      {
        y: speed,
        rotation: rotate / 2,
        ease: 'none',
        scrollTrigger: {
          trigger: imgRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.9,
        },
      }
    );
  });

  return (
    <img
      ref={imgRef}
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`animate-gentle-float pointer-events-none select-none will-change-transform ${className}`}
    />
  );
};

/**
 * Artisanal Ink Stamp Badge (Unified Brand Red #e50920 / Cream #f2e8d8 / Charcoal #101112)
 */
export const InkStampBadge: React.FC<{
  children: React.ReactNode;
  variant?: 'red' | 'charcoal' | 'cream' | 'teal';
}> = ({ children, variant = 'red' }) => {
  const styles = {
    red: 'bg-[#e50920] text-[#f2e8d8]',
    charcoal: 'bg-[#101112] text-[#f2e8d8]',
    cream: 'bg-[#f2e8d8] text-[#101112]',
    teal: 'bg-[#1a5c60] text-[#f2e8d8]',
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-2 px-3.5 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] ${styles}`}
      style={{
        clipPath: 'polygon(1% 4%, 99% 0%, 100% 95%, 0% 100%)',
      }}
    >
      {children}
    </span>
  );
};
