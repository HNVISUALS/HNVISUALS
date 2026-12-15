import React from 'react';
import { Heart, Play, Sparkles } from 'lucide-react';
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

const PILL_STYLES = [
  'bg-[#DBEAFE] text-[#1E40AF]',
  'bg-[#FEF3C7] text-[#92400E]',
  'bg-[#D1FAE5] text-[#065F46]',
  'bg-[#FCE7F3] text-[#9D174D]',
];

export const AnikoSection: React.FC<AnikoSectionProps> = ({ onSelectProject }) => {
  const { lang, t } = useLanguage();

  const openEpisode = (ep: (typeof ANIKO_EPISODES)[number]) => {
    onSelectProject({
      id: ep.id,
      title: getText(ep.title, lang),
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
      className="relative border-t border-white/10 bg-[#F7F9FC] text-[#14213D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={MEDIA_ASSETS.anikoLogo}
                alt="ANIKO Logo"
                className="h-12 w-12 rounded-xl object-cover border border-[#CBD5E1] shadow-sm"
              />
              <span className="inline-flex items-center gap-2 rounded-full bg-[#2563EB]/10 px-4 py-1.5 font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#2563EB]">
                <Heart className="h-3.5 w-3.5 fill-current" />
                <span>{t.aniko.eyebrow}</span>
              </span>
            </div>

            <h2 className="font-display text-5xl sm:text-6xl font-bold uppercase tracking-tight text-[#0F172A]">
              {t.aniko.titleLine1}
              <br />
              <span className="text-[#2563EB]">{t.aniko.titleLine2}</span>
            </h2>

            <p className="max-w-2xl text-base text-[#334155] leading-relaxed">
              {t.aniko.description}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {t.aniko.pills.map((label, idx) => (
              <div
                key={label}
                className={`rounded-2xl p-4 font-semibold text-sm flex items-center gap-2 ${PILL_STYLES[idx % PILL_STYLES.length]}`}
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* All 8 Real ANIKO Episodes — Clean 4x2 Vertical Grid Preserving Full Characters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
          {ANIKO_EPISODES.map((ep) => {
            return (
              <article
                key={ep.id}
                onClick={() => openEpisode(ep)}
                className="group rounded-2xl border border-[#CBD5E1] bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[9/16] bg-[#0F172A] overflow-hidden">
                  <img
                    src={ep.posterSrc}
                    alt={getText(ep.title, lang)}
                    loading="lazy"
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0F172A]/25 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-3.5 py-2 font-mono-tech text-[11px] font-bold text-[#0F172A] shadow-md">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      {t.aniko.watchEpisode}
                    </span>
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/95 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#0F172A]">
                    {ep.duration}
                  </span>
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                      {getText(ep.theme, lang)}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-[#0F172A] leading-snug">
                      {getText(ep.title, lang)}
                    </h3>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
