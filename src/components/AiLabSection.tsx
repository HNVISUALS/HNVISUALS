import React from 'react';
import { Cpu, ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { InkStampBadge } from './EditorialMotifs';

/**
 * DEEP PETROLEUM GREEN TECHNICAL STUDIO (#0E3F42 -> #101112)
 * Distinct chromatic identity for AI Video Production while staying 100% inside the palette.
 */
export const AiLabSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="ai-lab"
      className="relative bg-[#0E3F42] text-[#E8E5DC] py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle architectural line overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <InkStampBadge variant="charcoal">
              <Cpu className="h-3.5 w-3.5 text-[#B9474B]" />
              <span>{t.aiLab.eyebrow}</span>
            </InkStampBadge>
            <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black leading-[0.94] tracking-tight text-[#E8E5DC]">
              {t.aiLab.titleStart}{' '}
              <span className="italic text-[#CFC5B4]">{t.aiLab.titleAccent}</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#E8E5DC]/85 leading-relaxed">
            {t.aiLab.subtitle}
          </p>
        </div>

        {/* Dual NLE Source / Program Monitors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="bg-[#101112] border border-[#E8E5DC]/20 p-4 sm:p-6 flex flex-col justify-between space-y-5 shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#684638]/70 pb-3 font-mono-tech text-xs">
              <span className="text-[#E8E5DC] font-semibold">{t.aiLab.originalLabel}</span>
              <span className="bg-[#252A2B] px-2 py-0.5 text-[10px] text-[#CFC5B4]">
                {t.aiLab.originalBadge}
              </span>
            </div>

            <div className="relative aspect-video w-full bg-black overflow-hidden border border-[#CFC5B4]/15">
              <video
                src={MEDIA_ASSETS.aiOriginalVideo}
                poster={MEDIA_ASSETS.aiOriginalPoster}
                controls
                playsInline
                preload="none"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="text-xs text-[#CFC5B4] leading-relaxed">
              <strong className="text-[#E8E5DC] font-mono-tech">{t.aiLab.originalNoteTitle}: </strong>
              {t.aiLab.originalDesc}
            </p>
          </div>

          <div className="bg-[#101112] border-2 border-[#B9474B] p-4 sm:p-6 flex flex-col justify-between space-y-5 shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#B9474B]/60 pb-3 font-mono-tech text-xs">
              <span className="text-[#E8E5DC] font-semibold flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#B9474B] blinking-dot" />
                {t.aiLab.cloneLabel}
              </span>
              <span className="bg-[#B9474B] px-2 py-0.5 text-[10px] text-[#E8E5DC] font-semibold">
                {t.aiLab.cloneBadge}
              </span>
            </div>

            <div className="relative aspect-video w-full bg-black overflow-hidden border border-[#B9474B]/40">
              <video
                src={MEDIA_ASSETS.aiCloneVideo}
                poster={MEDIA_ASSETS.aiClonePoster}
                controls
                playsInline
                preload="none"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="text-xs text-[#E8E5DC] leading-relaxed">
              <strong className="text-[#B9474B] font-mono-tech">{t.aiLab.cloneNoteTitle}: </strong>
              {t.aiLab.cloneDesc}
            </p>
          </div>
        </div>

        {/* 7-Step Horizontal Keyframe Pipeline Track */}
        <div className="bg-[#101112]/90 border border-[#E8E5DC]/15 p-5 sm:p-7">
          <div className="mb-4 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#CFC5B4]">
            {t.aiLab.workflowTitle}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {t.aiLab.workflowSteps.map((step, idx) => (
              <div
                key={step.code}
                className="border-t-2 border-[#176B70] bg-[#16191A] p-3 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#B9474B]">
                  <span>◆ {step.code}</span>
                  {idx < t.aiLab.workflowSteps.length - 1 && (
                    <ArrowRight className="h-3 w-3 text-[#CFC5B4]/50 hidden lg:block" />
                  )}
                </div>
                <div className="mt-2.5 text-xs font-medium text-[#E8E5DC] leading-snug">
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
