import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Real jagged torn-paper SVG edge to transition organically between
 * contrasting editorial surfaces (#101112 Charcoal <-> #E8E5DC Aged Paper <-> #0E3F42 Petroleum).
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
 * Physically slides horizontally as the user scrolls, giving real motion-designer weight.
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
    'MOTION DESIGN 2D',
    'DIRECT RESPONSE',
    'VIDEO EDITING',
    'AI PRODUCTION',
    'COLOR GRADING',
    'POST-PRODUCTION',
  ];

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y border-[#684638]/60 bg-[#0B0C0D] py-3.5 select-none"
    >
      <div className="filmstrip-track mb-2.5 opacity-65" />
      <div ref={trackRef}>
        <div className="animate-kinetic-ticker flex w-max items-center gap-8 px-6 font-display text-xl sm:text-2xl font-extrabold uppercase tracking-[0.14em] text-[#E8E5DC]">
          {[...items, ...items, ...items].map((label, idx) => (
            <React.Fragment key={`${label}-${idx}`}>
              <span className={idx % 2 === 1 ? 'italic text-[#CFC5B4]' : ''}>{label}</span>
              <img
                src="/assets/hn-visuals/cultural/reisado-ornament-medallion.png"
                alt=""
                loading="lazy"
                className="animate-slow-spin h-7 w-7 object-contain opacity-95"
              />
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="filmstrip-track mt-2.5 opacity-65" />
    </div>
  );
};

/**
 * Animated Motion-Designer Bezier Keyframe Curve & Audio Equalizer Strip
 * Draws itself on scroll and pulses subtly like an After Effects Graph Editor.
 */
export const AnimatedBezierTimeline: React.FC<{ dark?: boolean }> = ({ dark = true }) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.bezier-path-draw',
        { strokeDashoffset: 320 },
        {
          strokeDashoffset: 0,
          duration: 1.8,
          repeat: -1,
          repeatDelay: 2.2,
          ease: 'power2.inOut',
        }
      );

      gsap.to('.eq-bar-pulse', {
        scaleY: () => gsap.utils.random(0.25, 1.0),
        duration: 0.38,
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.05, from: 'random' },
        ease: 'sine.inOut',
      });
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
          ? 'border-[#684638]/60 bg-[#141617] text-[#CFC5B4]'
          : 'border-[#101112]/25 bg-[#CFC5B4]/40 text-[#101112]'
      }`}
    >
      {/* Bezier Keyframe Graph */}
      <div className="flex items-center gap-3">
        <span className="text-[#B9474B] font-semibold">◆ KEYFRAME_EASE</span>
        <svg width="160" height="28" viewBox="0 0 160 28" fill="none" className="overflow-visible">
          <line x1="6" y1="22" x2="154" y2="22" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 3" />
          <path
            d="M 8 22 C 45 22, 52 5, 84 14 C 112 22, 125 6, 152 6"
            stroke="#176B70"
            strokeWidth="2"
            strokeDasharray="320"
            className="bezier-path-draw"
          />
          <polygon points="8,18 12,22 8,26 4,22" fill="#B9474B" />
          <polygon points="84,10 88,14 84,18 80,14" fill="#176B70" />
          <polygon points="152,2 156,6 152,10 148,6" fill="#B9474B" />
        </svg>
      </div>

      {/* Live Audio Equalizer Bars */}
      <div className="flex items-center gap-3">
        <div className="flex items-end gap-[3px] h-5">
          {bars.map((h, i) => (
            <span
              key={i}
              className="eq-bar-pulse w-[2.5px] origin-bottom rounded-t-sm"
              style={{
                height: `${h}px`,
                maxHeight: '20px',
                backgroundColor: i % 3 === 0 ? '#B9474B' : '#176B70',
              }}
            />
          ))}
        </div>
        <span className="hidden sm:inline uppercase opacity-75">24FPS · TIMELINE SYNC</span>
      </div>
    </div>
  );
};

/**
 * Scroll-Linked Parallax Craft Ornament
 * Gives floating woodcut/leather elements tangible depth and gentle rotation on scroll.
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
 * Artisanal Ink Stamp Badge
 */
export const InkStampBadge: React.FC<{
  children: React.ReactNode;
  variant?: 'teal' | 'red' | 'charcoal';
}> = ({ children, variant = 'teal' }) => {
  const styles = {
    teal: 'bg-[#176B70] text-[#E8E5DC]',
    red: 'bg-[#B9474B] text-[#E8E5DC]',
    charcoal: 'bg-[#101112] text-[#E8E5DC]',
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
