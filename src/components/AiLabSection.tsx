import React from 'react';
import { Cpu, ArrowRight, Sparkles } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { InkStampBadge } from './EditorialMotifs';

/**
 * 04 // CLONES DE IA & VÍDEO
 * Showcases two real AI production cases:
 * 1. Video Reference -> AI Clone Lesson (16:9, avatar-start clip, zero drone B-roll)
 * 2. Photo Reference -> AI Avatar Commercial Ad (9:16, photo -> speaking commercial video)
 * All videos use preload="none" and zero autoplay.
 */
export const AiLabSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="ai-lab"
      className="relative border-t border-[#684638]/40 bg-[#141617] text-[#f2e8d8] py-18 sm:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <InkStampBadge variant="red">
              <Cpu className="h-3.5 w-3.5" />
              <span>{t.aiLab.eyebrow}</span>
            </InkStampBadge>
            <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black leading-[0.94] tracking-tight text-[#f2e8d8]">
              {t.aiLab.titleStart}{' '}
              <span className="italic text-[#e50920]">{t.aiLab.titleAccent}</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#dfd2be] leading-relaxed">
            {t.aiLab.subtitle}
          </p>
        </div>

        {/* CASE 1: Video Reference -> AI Clone */}
        <div className="space-y-6">
          <div className="border-l-4 border-[#e50920] bg-[#101112] px-5 py-4">
            <p className="text-sm sm:text-base text-[#f2e8d8] leading-relaxed">
              <strong className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.14em] text-[#e50920] mr-2">
                {t.aiLab.compareCalloutLabel}
              </strong>
              {t.aiLab.compareCalloutText}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="bg-[#101112] border border-[#f2e8d8]/20 p-4 sm:p-6 flex flex-col justify-between space-y-5 shadow-2xl">
              <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#684638]/70 pb-3 font-mono-tech text-xs">
                <span className="text-[#f2e8d8] font-semibold">{t.aiLab.originalLabel}</span>
                <span className="shrink-0 bg-[#1d2021] border border-[#f2e8d8]/25 px-2.5 py-0.5 text-[10px] font-semibold text-[#f2e8d8]">
                  {t.aiLab.originalBadge}
                </span>
              </div>

              <div className="relative aspect-video w-full bg-black overflow-hidden border border-[#f2e8d8]/15">
                <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 bg-[#101112]/90 border border-[#f2e8d8]/25 px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#f2e8d8]">
                  {t.aiLab.originalBadge}
                </span>
                <video
                  src={MEDIA_ASSETS.aiOriginalVideo}
                  poster={MEDIA_ASSETS.aiOriginalPoster}
                  controls
                  playsInline
                  preload="none"
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="text-xs sm:text-sm text-[#dfd2be] leading-relaxed">
                <strong className="text-[#f2e8d8] font-mono-tech">{t.aiLab.originalNoteTitle}: </strong>
                {t.aiLab.originalDesc}
              </p>
            </div>

            <div className="bg-[#101112] border-2 border-[#e50920] p-4 sm:p-6 flex flex-col justify-between space-y-5 shadow-2xl">
              <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#e50920]/60 pb-3 font-mono-tech text-xs">
                <span className="text-[#f2e8d8] font-semibold flex items-center gap-2">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#e50920] blinking-dot" />
                  {t.aiLab.cloneLabel}
                </span>
                <span className="shrink-0 bg-[#e50920] px-2.5 py-0.5 text-[10px] text-[#f2e8d8] font-bold">
                  {t.aiLab.cloneBadge}
                </span>
              </div>

              <div className="relative aspect-video w-full bg-black overflow-hidden border border-[#e50920]/40">
                <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 bg-[#e50920] px-2.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#f2e8d8] shadow-md">
                  {t.aiLab.cloneBadge}
                </span>
                <video
                  src={MEDIA_ASSETS.aiCloneVideo}
                  poster={MEDIA_ASSETS.aiClonePoster}
                  controls
                  playsInline
                  preload="none"
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="text-xs sm:text-sm text-[#f2e8d8] leading-relaxed">
                <strong className="text-[#e50920] font-mono-tech">{t.aiLab.cloneNoteTitle}: </strong>
                {t.aiLab.cloneDesc}
              </p>
            </div>
          </div>
        </div>

        {/* CASE 2: Criação de Avatar para Propaganda (Foto -> Vídeo Comercial com IA) */}
        <div className="space-y-6 border-t border-dashed border-[#684638]/70 pt-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#e50920]">
                <Sparkles className="h-3.5 w-3.5" />
                {t.aiLab.avatarAdEyebrow}
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#f2e8d8]">
                {t.aiLab.avatarAdTitle}
              </h3>
            </div>
            <p className="max-w-xl text-sm text-[#dfd2be] leading-relaxed">
              {t.aiLab.avatarAdSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Left: Original Single Reference Photo */}
            <div className="bg-[#101112] border border-[#f2e8d8]/20 p-4 sm:p-6 flex flex-col justify-between space-y-5 shadow-2xl">
              <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#684638]/70 pb-3 font-mono-tech text-xs">
                <span className="text-[#f2e8d8] font-semibold">{t.aiLab.avatarAdPhotoLabel}</span>
                <span className="shrink-0 bg-[#1d2021] border border-[#f2e8d8]/25 px-2.5 py-0.5 text-[10px] font-semibold text-[#f2e8d8]">
                  {t.aiLab.avatarAdPhotoBadge}
                </span>
              </div>

              <div className="relative mx-auto w-full max-w-[300px] aspect-[9/16] bg-black overflow-hidden border border-[#f2e8d8]/15">
                <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 bg-[#101112]/90 border border-[#f2e8d8]/25 px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#f2e8d8]">
                  {t.aiLab.avatarAdPhotoBadge}
                </span>
                <img
                  src={MEDIA_ASSETS.aiAvatarAdPhoto}
                  alt={t.aiLab.avatarAdPhotoLabel}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <p className="text-xs sm:text-sm text-[#dfd2be] leading-relaxed">
                {t.aiLab.avatarAdPhotoDesc}
              </p>
            </div>

            {/* Right: Final AI Avatar Commercial Video (9:16) */}
            <div className="bg-[#101112] border-2 border-[#e50920] p-4 sm:p-6 flex flex-col justify-between space-y-5 shadow-2xl">
              <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#e50920]/60 pb-3 font-mono-tech text-xs">
                <span className="text-[#f2e8d8] font-semibold flex items-center gap-2">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#e50920] blinking-dot" />
                  {t.aiLab.avatarAdVideoLabel}
                </span>
                <span className="shrink-0 bg-[#e50920] px-2.5 py-0.5 text-[10px] text-[#f2e8d8] font-bold">
                  {t.aiLab.avatarAdVideoBadge}
                </span>
              </div>

              <div className="relative mx-auto w-full max-w-[300px] aspect-[9/16] bg-black overflow-hidden border border-[#e50920]/40">
                <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 bg-[#e50920] px-2.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#f2e8d8] shadow-md">
                  {t.aiLab.avatarAdVideoBadge}
                </span>
                <video
                  src={MEDIA_ASSETS.aiAvatarAdVideo}
                  poster={MEDIA_ASSETS.aiAvatarAdPoster}
                  controls
                  playsInline
                  preload="none"
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="text-xs sm:text-sm text-[#f2e8d8] leading-relaxed">
                {t.aiLab.avatarAdVideoDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Highlighted AI Production Flow */}
        <div className="bg-[#101112] border border-[#f2e8d8]/15 p-5 sm:p-7">
          <div className="mb-4 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#f2e8d8]">
            {t.aiLab.workflowTitle}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {t.aiLab.workflowSteps.map((step, idx) => (
              <div
                key={step.code}
                className="border-t-2 border-[#e50920] bg-[#181B1C] p-3 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#e50920]">
                  <span>◆ {step.code}</span>
                  {idx < t.aiLab.workflowSteps.length - 1 && (
                    <ArrowRight className="h-3 w-3 text-[#dfd2be]/60 hidden lg:block" />
                  )}
                </div>
                <div className="mt-2.5 text-xs font-medium text-[#f2e8d8] leading-snug">
                  {step.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
