import React, { useRef } from 'react';
import { Cpu, ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { InkStampBadge } from './EditorialMotifs';

/**
 * 02 // IA PARA VÍDEO
 * Deep dark technical studio (#141617) unified with Brand Red (#e50920) and Cream (#f2e8d8).
 * - Clone poster displays the AI avatar speaking (12s frame), not the drone B-roll.
 * - Clone player automatically starts at 11s (the avatar cut) when loaded.
 */
export const AiLabSection: React.FC = () => {
  const { t } = useLanguage();
  const cloneVideoRef = useRef<HTMLVideoElement>(null);
  const hasSeekedRef = useRef(false);

  const handleCloneLoadedMetadata = () => {
    const v = cloneVideoRef.current;
    if (!v || hasSeekedRef.current) return;
    // Skip initial ~11s agricultural drone B-roll so the proof video starts directly on the AI avatar
    if (v.duration > 12) {
      v.currentTime = 11;
      hasSeekedRef.current = true;
    }
  };

  return (
    <section
      id="ai-lab"
      className="relative bg-[#141617] text-[#f2e8d8] py-20 sm:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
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

        {/* Dual NLE Source / Program Monitors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="bg-[#101112] border border-[#f2e8d8]/20 p-4 sm:p-6 flex flex-col justify-between space-y-5 shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#684638]/70 pb-3 font-mono-tech text-xs">
              <span className="text-[#f2e8d8] font-semibold">{t.aiLab.originalLabel}</span>
              <span className="bg-[#1d2021] border border-[#f2e8d8]/15 px-2 py-0.5 text-[10px] text-[#dfd2be]">
                {t.aiLab.originalBadge}
              </span>
            </div>

            <div className="relative aspect-video w-full bg-black overflow-hidden border border-[#f2e8d8]/15">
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
                <span className="h-2 w-2 rounded-full bg-[#e50920] blinking-dot" />
                {t.aiLab.cloneLabel}
              </span>
              <span className="bg-[#e50920] px-2 py-0.5 text-[10px] text-[#f2e8d8] font-semibold">
                {t.aiLab.cloneBadge}
              </span>
            </div>

            <div className="relative aspect-video w-full bg-black overflow-hidden border border-[#e50920]/40">
              <video
                ref={cloneVideoRef}
                src={`${MEDIA_ASSETS.aiCloneVideo}#t=11`}
                poster={MEDIA_ASSETS.aiClonePoster}
                onLoadedMetadata={handleCloneLoadedMetadata}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="text-xs sm:text-sm text-[#f2e8d8] leading-relaxed">
              <strong className="text-[#e50920] font-mono-tech">{t.aiLab.cloneNoteTitle}: </strong>
              {t.aiLab.cloneDesc}
            </p>
          </div>
        </div>

        {/* Highlighted AI Production Flow (Roteiro -> Clone de Voz -> Avatar -> Edição -> Entrega) */}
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
