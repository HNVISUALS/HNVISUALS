import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Move } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface LayerConfig {
  id: number;
  src: string;
  alt: string;
  /** Maximum X/Y displacement in pixels (inversely proportional to depth) */
  maxOffset: number;
  /** Extra scale on full-bleed layers so shifting never reveals edges */
  baseScale: number;
  /** Positioning classes matching the approved 2:1 master collage */
  wrapperClassName: string;
  imgClassName: string;
  zIndex: number;
}

const BANNER_LAYERS: LayerConfig[] = [
  {
    id: 6,
    src: '/assets/hn-visuals/banner-layers/camada-6.webp',
    alt: '',
    maxOffset: 1,
    baseScale: 1.02,
    wrapperClassName: 'inset-0',
    imgClassName: 'h-full w-full object-cover object-center',
    zIndex: 1,
  },
  {
    id: 5,
    src: '/assets/hn-visuals/banner-layers/camada-5.webp',
    alt: '',
    maxOffset: 3,
    baseScale: 1.02,
    wrapperClassName: 'inset-0',
    imgClassName: 'h-full w-full object-cover object-center',
    zIndex: 2,
  },
  {
    id: 4,
    src: '/assets/hn-visuals/banner-layers/camada-4.webp',
    alt: '',
    maxOffset: 6,
    baseScale: 1,
    wrapperClassName: 'left-[26.4%] top-[39.2%] h-[57.3%] w-auto',
    imgClassName: 'h-full w-auto object-contain',
    zIndex: 3,
  },
  {
    id: 3,
    src: '/assets/hn-visuals/banner-layers/camada-3.webp',
    alt: 'Cangaceiro em xilogravura — H.N Visuals',
    maxOffset: 9,
    baseScale: 1,
    wrapperClassName: 'left-[36.3%] top-[1.0%] h-[83%] w-auto',
    imgClassName: 'h-full w-auto object-contain',
    zIndex: 4,
  },
  {
    id: 2,
    src: '/assets/hn-visuals/banner-layers/camada-2.webp',
    alt: 'Soldadinho-do-araripe em xilogravura',
    maxOffset: 12,
    baseScale: 1,
    wrapperClassName: '-right-[5.5%] top-[7.5%] h-[54%] w-auto',
    imgClassName: 'h-full w-auto object-contain',
    zIndex: 5,
  },
  {
    id: 1,
    src: '/assets/hn-visuals/banner-layers/camada-1.webp',
    alt: '',
    maxOffset: 16,
    baseScale: 1.035,
    wrapperClassName: 'inset-0',
    imgClassName: 'h-full w-full object-cover object-center',
    zIndex: 6,
  },
];

interface HeroParallaxBannerProps {
  children?: React.ReactNode;
}

export const HeroParallaxBanner: React.FC<HeroParallaxBannerProps> = ({ children }) => {
  const { t } = useLanguage();
  const stageRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.fromTo(
        '.parallax-layer-reveal',
        { opacity: 0, scale: 1.02 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.75,
          stagger: 0.05,
          ease: 'power3.out',
        }
      );
    },
    { scope: stageRef }
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isInteracting = false;
    let isInView = true;
    let rafId = 0;
    const startTime = performance.now();

    const startLoop = () => {
      if (!rafId && isInView) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        if (isInView) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    io.observe(stage);

    const updateTargetFromPoint = (clientX: number, clientY: number) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      isInteracting = true;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      updateTargetFromPoint(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      isInteracting = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      updateTargetFromPoint(touch.clientX, touch.clientY);
    };

    const handleTouchEnd = () => {
      isInteracting = false;
      targetX = 0;
      targetY = 0;
    };

    const tick = (now: number) => {
      const isCompactOrTouch =
        window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches;

      // On mobile/tablet (no mouse), run a smooth visible figure-8 depth sway
      if (isCompactOrTouch && !isInteracting) {
        const elapsed = (now - startTime) / 1000;
        const motionFactor = prefersReducedMotion ? 0.55 : 1;
        targetX = Math.sin(elapsed * 0.85) * 0.72 * motionFactor;
        targetY = Math.sin(elapsed * 0.55) * 0.45 * motionFactor;
      }

      const easing = isInteracting ? 0.09 : 0.055;
      currentX += (targetX - currentX) * easing;
      currentY += (targetY - currentY) * easing;

      if (!isInteracting && !isCompactOrTouch && Math.abs(currentX) < 0.0005 && Math.abs(currentY) < 0.0005) {
        currentX = 0;
        currentY = 0;
      }

      const mobileScale = isCompactOrTouch ? 0.8 : 1;

      for (let i = 0; i < BANNER_LAYERS.length; i++) {
        const el = layerRefs.current[i];
        if (!el) continue;
        const { maxOffset, baseScale } = BANNER_LAYERS[i];
        const tx = (-currentX * maxOffset * mobileScale).toFixed(2);
        const ty = (-currentY * maxOffset * mobileScale).toFixed(2);
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${baseScale})`;
      }

      if (isInView) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    stage.addEventListener('pointermove', handlePointerMove, { passive: true });
    stage.addEventListener('pointerleave', handlePointerLeave);
    stage.addEventListener('touchmove', handleTouchMove, { passive: true });
    stage.addEventListener('touchend', handleTouchEnd, { passive: true });
    startLoop();

    return () => {
      io.disconnect();
      stage.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('pointerleave', handlePointerLeave);
      stage.removeEventListener('touchmove', handleTouchMove);
      stage.removeEventListener('touchend', handleTouchEnd);
      stopLoop();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative mx-auto max-w-[1680px] aspect-[2/1] w-full overflow-hidden bg-[#101112] select-none"
      aria-label="H.N VISUALS — Ilustração interativa em camadas de profundidade"
    >
      {/* 6 Independent Depth Planes (Back -> Front) */}
      {BANNER_LAYERS.map((layer, index) => (
        <div
          key={layer.id}
          className="parallax-layer-reveal pointer-events-none absolute inset-0"
          style={{ zIndex: layer.zIndex }}
        >
          <div
            ref={(el) => {
              layerRefs.current[index] = el;
            }}
            className={`absolute ${layer.wrapperClassName} will-change-transform`}
            style={{
              transform: `translate3d(0px, 0px, 0) scale(${layer.baseScale})`,
            }}
          >
            <img
              src={layer.src}
              alt={layer.alt}
              aria-hidden={layer.alt === '' ? true : undefined}
              draggable={false}
              decoding="async"
              fetchPriority={layer.id >= 5 || layer.id === 3 ? 'high' : 'auto'}
              className={layer.imgClassName}
            />
          </div>
        </div>
      ))}

      {/* Desktop Overlay Slot (Hidden on mobile so mobile banner breathes cleanly without text collision) */}
      <div className="relative z-20 hidden lg:block h-full w-full pointer-events-none">
        {children}
      </div>

      {/* Subtle Interactive Parallax Hint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-5 z-20 flex items-center gap-1.5 bg-[#101112]/82 backdrop-blur-sm border border-[#f2e8d8]/20 px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono-tech text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#f2e8d8]/90"
      >
        <Move className="h-3 w-3 text-[#e50920]" />
        <span className="hidden lg:inline">{t.hero.parallaxHintDesktop}</span>
        <span className="lg:hidden">{t.hero.parallaxHintMobile}</span>
      </div>
    </div>
  );
};
