import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Maximize, X } from 'lucide-react';
import { getText, type VideoProject } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

interface VideoModalProps {
  project: VideoProject | null;
  onClose: () => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Keyed per project.id so every modal open mounts a fresh player with zero stale state or frames.
 */
const VideoModalContent: React.FC<{
  project: VideoProject;
  onClose: () => void;
}> = ({ project, onClose }) => {
  const { lang, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const videoEl = videoRef.current;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (videoEl) {
        videoEl.pause();
        videoEl.removeAttribute('src');
        videoEl.load();
      }
    };
  }, [onClose]);

  const handleLoadedMetadata = () => {
    const v = videoRef.current;
    if (!v) return;
    setDuration(v.duration || 0);
    if (project.startAtSeconds && v.duration > project.startAtSeconds + 1) {
      v.currentTime = project.startAtSeconds;
      setCurrentTime(project.startAtSeconds);
    }
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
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
    const el = containerRef.current;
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

  const titleText = getText(project.title, lang);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#101112]/94 backdrop-blur-md p-3 sm:p-8"
      onClick={onClose}
    >
      <motion.div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label={titleText}
        initial={{ scale: 0.97, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.97, opacity: 0 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-5xl flex-col leather-stitched bg-[#141617] shadow-2xl overflow-hidden max-h-[92vh]"
      >
        <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#684638]/70 bg-[#1B1E1F] px-4 sm:px-5 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="shrink-0 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#e50920] font-semibold">
              {t.portfolio.categories[project.category]}
            </span>
            <span className="text-[#f2e8d8]/25">|</span>
            <span className="truncate font-display text-base sm:text-xl font-bold tracking-wide text-[#f2e8d8]">
              {titleText}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="shrink-0 flex items-center gap-1.5 border border-[#684638]/80 px-2.5 py-1 font-mono-tech text-xs text-[#f2e8d8] hover:border-[#e50920] hover:bg-[#e50920]/20 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">{t.modal.close}</span>
          </button>
        </div>

        <div className="relative flex-1 bg-black flex items-center justify-center min-h-[220px] max-h-[60vh]">
          <video
            ref={videoRef}
            src={project.videoSrc}
            poster={project.posterSrc}
            autoPlay
            playsInline
            muted={muted}
            onClick={togglePlay}
            onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime ?? 0)}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setPlaying(false)}
            className="max-h-[60vh] w-auto max-w-full object-contain cursor-pointer"
          />
        </div>

        <div className="border-t border-dashed border-[#684638]/70 bg-[#181B1C] px-4 sm:px-5 py-3 space-y-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? t.modal.pauseAria : t.modal.playAria}
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#e50920] bg-[#e50920]/20 text-[#f2e8d8] hover:bg-[#e50920] transition-colors cursor-pointer"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>

            <span className="font-mono-tech text-[11px] sm:text-xs text-[#f2e8d8] min-w-[84px] sm:min-w-[92px]">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>

            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.05}
              value={currentTime}
              onChange={handleScrub}
              aria-label={t.modal.timelineAria}
              className="flex-1 accent-[#e50920] h-1 bg-[#252A2B] cursor-pointer"
            />

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? t.modal.unmuteAria : t.modal.muteAria}
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#684638]/80 text-[#dfd2be] hover:border-[#e50920] hover:text-[#f2e8d8] transition-colors cursor-pointer"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={t.modal.fullscreenAria}
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#684638]/80 text-[#dfd2be] hover:border-[#e50920] hover:text-[#f2e8d8] transition-colors cursor-pointer"
            >
              <Maximize className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 leather-stitch-line pt-2.5 text-xs">
            <p className="text-[#dfd2be] max-w-2xl">
              {getText(project.description, lang)}
            </p>
            <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] text-[#dfd2be]/85">
              <span className="text-[#f2e8d8] font-semibold">{getText(project.role, lang)}</span>
              <span>·</span>
              <span>{project.tools.join(', ')}</span>
              <span>·</span>
              <span>{project.resolution}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const VideoModal: React.FC<VideoModalProps> = ({ project, onClose }) => {
  return (
    <AnimatePresence mode="wait">
      {project && <VideoModalContent key={project.id} project={project} onClose={onClose} />}
    </AnimatePresence>
  );
};
