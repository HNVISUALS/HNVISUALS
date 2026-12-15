import React from 'react';
import { ArrowDownRight, MessageCircle, Play, Repeat } from 'lucide-react';
import {
  CONTACT_INFO,
  REELS_SHOWCASE_IDS,
  VIDEO_PROJECTS,
  getText,
  type PortfolioCategory,
  type VideoProject,
} from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { AnimatedBezierTimeline, InkStampBadge } from './EditorialMotifs';
import { MagneticButton } from './MagneticButton';

interface ReelsShowcaseSectionProps {
  onSelectProject: (project: VideoProject) => void;
  onFilterPortfolio: (category: PortfolioCategory) => void;
}

/**
 * 02 // REELS & CRIATIVOS PARA REDES SOCIAIS
 * Darkroom Charcoal cinema surface (#101112) so vertical thumbnails pop vividly.
 */
export const ReelsShowcaseSection: React.FC<ReelsShowcaseSectionProps> = ({
  onSelectProject,
  onFilterPortfolio,
}) => {
  const { lang, t } = useLanguage();

  const reelProjects = REELS_SHOWCASE_IDS.map((id) =>
    VIDEO_PROJECTS.find((p) => p.id === id)
  ).filter((p): p is VideoProject => Boolean(p));

  return (
    <section
      id="reels"
      className="relative bg-[#101112] text-[#f2e8d8] editorial-grid-bg py-16 sm:py-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-10 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end border-b border-dashed border-[#684638]/70 pb-7 sm:pb-8">
          <div className="lg:col-span-7 space-y-3">
            <InkStampBadge variant="red">
              <Repeat className="h-3.5 w-3.5" />
              <span>{t.reelsShowcase.eyebrow}</span>
            </InkStampBadge>
            <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black leading-[0.94] tracking-tight text-[#f2e8d8]">
              {t.reelsShowcase.titleStart}
              <br />
              <span className="italic text-[#e50920]">{t.reelsShowcase.titleAccent}</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm sm:text-base text-[#dfd2be] leading-relaxed">
              {t.reelsShowcase.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                href={CONTACT_INFO.whatsappReelsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#e50920] px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#f2e8d8] hover:bg-[#b8071a] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.reelsShowcase.ctaWhatsapp}</span>
              </MagneticButton>
              <button
                type="button"
                onClick={() => onFilterPortfolio('social')}
                className="inline-flex items-center gap-1.5 border border-[#f2e8d8]/35 bg-transparent px-4 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#f2e8d8] hover:border-[#e50920] hover:bg-[#e50920]/20 transition-colors cursor-pointer"
              >
                <span>{t.reelsShowcase.seeAllArchive}</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <AnimatedBezierTimeline dark={true} />

        {/* Balanced 4-Column Vertical Reels Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {reelProjects.map((project) => {
            const titleText = getText(project.title, lang);
            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group flex flex-col border border-[#f2e8d8]/15 bg-[#171A1B] hover:border-[#e50920] transition-colors cursor-pointer overflow-hidden"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1d2021]">
                  <img
                    src={project.posterSrc}
                    alt={titleText}
                    loading="lazy"
                    decoding="async"
                    width={400}
                    height={500}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#101112]/35 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="flex items-center gap-1.5 bg-[#e50920] px-3.5 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#f2e8d8]">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      {t.portfolio.watchBtn}
                    </span>
                  </div>
                  <span className="absolute top-2.5 left-2.5 bg-[#101112]/90 border border-[#e50920]/70 px-2 py-0.5 font-mono-tech text-[9px] sm:text-[10px] uppercase tracking-wider text-[#f2e8d8]">
                    {t.portfolio.categories[project.category]}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 bg-[#101112]/90 border border-[#f2e8d8]/20 px-2 py-0.5 font-mono-tech text-[10px] text-[#f2e8d8]">
                    {project.duration}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4 space-y-2">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#e50920] font-bold truncate">
                      {project.clientOrProject}
                    </div>
                    <h3 className="mt-0.5 font-display text-base sm:text-lg font-extrabold text-[#f2e8d8] group-hover:text-[#e50920] transition-colors leading-snug line-clamp-2">
                      {titleText}
                    </h3>
                  </div>

                  <div className="border-t border-dashed border-[#684638]/60 pt-2 font-mono-tech text-[10px] text-[#dfd2be]/85 truncate">
                    {getText(project.role, lang)}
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
