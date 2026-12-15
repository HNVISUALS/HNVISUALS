import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Play, Pause, Volume2, VolumeX, Maximize, Film } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { InkStampBadge } from './EditorialMotifs';

gsap.registerPlugin(ScrollTrigger);

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ShowreelSection: React.FC = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const playerFrameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || !playerFrameRef.current) return;

      gsap.fromTo(
        playerFrameRef.current,
        { clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.4, y: 24 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: playerFrameRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const toggleFullscreen = () => {
    const el = wrapperRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v) return;
    const next = Number(e.target.value);
    v.currentTime = next;
    setCurrentTime(next);
  };

  return (
    <section
      id="showreel"
      ref={sectionRef}
      className="relative bg-[#101112] editorial-grid-bg py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle Woodcut Cinema Clapperboard Editorial Accent */}
      <img
        src="/assets/hn-visuals/audiovisual/cinema-clapperboard-woodcut.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none hidden xl:block absolute -right-12 top-14 w-60 opacity-[0.16] select-none"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.2em] text-[#176B70]">
              <Film className="h-3.5 w-3.5" />
              <span>{t.showreel.eyebrow}</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#E8E5DC]">
              {t.showreel.titleStart}{' '}
              <span className="italic text-[#B9474B]">{t.showreel.titleAccent}</span>
            </h2>
          </div>

          <div className="space-y-3 max-w-md">
            <p className="text-sm sm:text-base text-[#CFC5B4]">{t.showreel.description}</p>
            <InkStampBadge variant="teal">INTRO CAFÉ &amp; PROSA · MOTION</InkStampBadge>
          </div>
        </div>

        <div ref={playerFrameRef}>
          <div ref={wrapperRef} className="leather-stitched bg-[#171A1B] p-3 sm:p-5">
            <div className="filmstrip-track mb-3 opacity-60" aria-hidden="true" />

            <div className="relative aspect-video w-full overflow-hidden bg-black">
              <video
                ref={videoRef}
                src={MEDIA_ASSETS.showreelVideo}
                poster={MEDIA_ASSETS.showreelPoster}
                playsInline
                muted={muted}
                preload="none"
                onClick={togglePlay}
                onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime ?? 0)}
                onLoadedMetadata={() => setDuration(videoRef.current?.duration ?? 0)}
                onEnded={() => setPlaying(false)}
                className="h-full w-full object-contain cursor-pointer"
              />

              {!playing && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={t.showreel.playAria}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-[#101112]/45 hover:bg-[#101112]/25 transition-colors cursor-pointer"
                >
                  <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center border border-[#E8E5DC]/30 bg-[#B9474B] text-[#E8E5DC] shadow-xl transition-transform hover:scale-105">
                    <Play className="h-7 w-7 sm:h-8 sm:w-8 fill-current ml-1" />
                  </span>
                  <span className="mt-4 font-mono-tech text-xs tracking-[0.2em] text-[#E8E5DC]">
                    {t.showreel.playOverlay}
                  </span>
                </button>
              )}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-3 leather-stitch-line pt-3.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? t.showreel.pauseAria : t.showreel.playAria}
                className="flex h-9 w-9 items-center justify-center border border-[#B9474B]/60 bg-[#B9474B]/15 text-[#E8E5DC] hover:bg-[#B9474B] transition-colors cursor-pointer"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>

              <span className="font-mono-tech text-xs text-[#CFC5B4] min-w-[92px]">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>

              <input
                type="range"
                min={0}
                max={duration || 1}
                step={0.05}
                value={currentTime}
                onChange={handleScrub}
                aria-label={t.showreel.scrubAria}
                className="flex-1 min-w-[140px] accent-[#176B70] h-1 bg-[#252A2B] cursor-pointer"
              />

              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? t.modal.unmuteAria : t.modal.muteAria}
                className="flex h-9 items-center gap-1.5 border border-[#684638]/70 px-3 font-mono-tech text-xs text-[#CFC5B4] hover:border-[#176B70] hover:text-[#E8E5DC] transition-colors cursor-pointer"
              >
                {muted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4 text-[#176B70]" />
                )}
                <span className="hidden sm:inline">
                  {muted ? t.showreel.mute : t.showreel.audio}
                </span>
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={t.showreel.fullscreenAria}
                className="flex h-9 w-9 items-center justify-center border border-[#684638]/70 text-[#CFC5B4] hover:border-[#176B70] hover:text-[#E8E5DC] transition-colors cursor-pointer"
              >
                <Maximize className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
