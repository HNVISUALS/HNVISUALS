import React, { useState } from 'react';
import { Heart, Play, ChevronDown, ChevronUp } from 'lucide-react';
import {
  ANIKO_EPISODES,
  MEDIA_ASSETS,
  getText,
  type VideoProject,
} from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

interface AnikoSectionProps {
  onSelectProject: (project: VideoProject) => void;
}

/**
 * 07 // ANIKO (Compact Original Project Section right before Contact)
 * Keeps all 8 episodes accessible without interrupting the main commercial/hiring flow.
 */
export const AnikoSection: React.FC<AnikoSectionProps> = ({ onSelectProject }) => {
  const { lang, t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const visibleEpisodes = expanded ? ANIKO_EPISODES : ANIKO_EPISODES.slice(0, 4);

  const openEpisode = (ep: (typeof ANIKO_EPISODES)[number]) => {
    onSelectProject({
      id: ep.id,
      title: ep.title,
      clientOrProject: 'ANIKO',
      category: 'original',
      aspect: '9:16',
      duration: ep.duration,
      resolution: '1080×1920',
      videoSrc: ep.videoSrc,
      posterSrc: ep.posterSrc,
      description: {
        pt: `${ep.theme.pt}. Episódio do projeto autoral ANIKO desenvolvido por Henrique Neto com foco em autonomia, empatia e inclusão.`,
        en: `${ep.theme.en}. Episode from the original ANIKO series created by Henrique Neto focusing on autonomy, empathy, and inclusion.`,
      },
      role: {
        pt: 'Criação Autoral, Roteiro & Animação',
        en: 'Original Creator, Script & Animation',
      },
      tools: ['After Effects', 'Premiere Pro'],
    });
  };

  return (
    <section
      id="aniko"
      className="relative bg-[#F7F9FC] text-[#14213D] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <img
                src={MEDIA_ASSETS.anikoLogo}
                alt="ANIKO Logo"
                loading="lazy"
                width={44}
                height={44}
                className="h-11 w-11 rounded-xl object-cover border border-[#CBD5E1] shadow-sm"
              />
              <span className="inline-flex items-center gap-2 rounded-full bg-[#2563EB]/10 px-3.5 py-1 font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#2563EB]">
                <Heart className="h-3.5 w-3.5 fill-current" />
                <span>{t.aniko.eyebrow}</span>
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#0F172A]">
              {t.aniko.titleLine1}{' '}
              <span className="text-[#2563EB]">— {t.aniko.titleLine2}</span>
            </h2>

            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              {t.aniko.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="self-start lg:self-end inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 font-mono-tech text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer"
          >
            <span>{expanded ? t.aniko.showLess : t.aniko.showAll}</span>
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {/* Compact 4-column vertical grid (4 shown initially, expandable to all 8) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {visibleEpisodes.map((ep) => (
            <article
              key={ep.id}
              onClick={() => openEpisode(ep)}
              className="group rounded-xl border border-[#CBD5E1] bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[9/16] bg-[#0F172A] overflow-hidden">
                <img
                  src={ep.posterSrc}
                  alt={getText(ep.title, lang)}
                  loading="lazy"
                  decoding="async"
                  width={360}
                  height={640}
                  className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#0F172A]/25 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-3 py-1.5 font-mono-tech text-[10px] font-bold text-[#0F172A] shadow-md">
                    <Play className="h-3 w-3 fill-current" />
                    {t.aniko.watchEpisode}
                  </span>
                </div>
                <span className="absolute bottom-2 right-2 rounded-full bg-white/95 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#0F172A]">
                  {ep.duration}
                </span>
              </div>

              <div className="p-3">
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                  {getText(ep.theme, lang)}
                </span>
                <h3 className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#0F172A] leading-snug">
                  {getText(ep.title, lang)}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
