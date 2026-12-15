import React from 'react';
import { GraduationCap, Play, ArrowUpRight } from 'lucide-react';
import { VIDEO_PROJECTS, getText, type PortfolioCategory, type VideoProject } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { InkStampBadge } from './EditorialMotifs';

interface CoursesSectionProps {
  onSelectProject: (project: VideoProject) => void;
  onFilterPortfolio: (category: PortfolioCategory) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  onSelectProject,
  onFilterPortfolio,
}) => {
  const { lang, t } = useLanguage();
  const courseProjects = VIDEO_PROJECTS.filter((p) =>
    ['exemplo-aula', 'aula-com-slides', 'aula-curso-online', 'professor-redacao'].includes(p.id)
  );

  return (
    <section
      id="courses"
      className="relative bg-[#101112] text-[#f2e8d8] editorial-grid-bg py-20 sm:py-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-dashed border-[#684638]/70 pb-8">
          <div className="lg:col-span-7 space-y-3">
            <InkStampBadge variant="red">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>{t.coursesSection.eyebrow}</span>
            </InkStampBadge>
            <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black leading-[0.94] tracking-tight text-[#f2e8d8]">
              {t.coursesSection.titleStart}{' '}
              <span className="italic text-[#e50920]">{t.coursesSection.titleAccent}</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm sm:text-base text-[#dfd2be] leading-relaxed">
              {t.coursesSection.subtitle}
            </p>
            <div className="inline-flex items-center gap-2 border border-[#e50920]/60 bg-[#e50920]/10 px-3.5 py-2 font-mono-tech text-xs font-semibold text-[#f2e8d8]">
              <span className="h-2 w-2 rounded-full bg-[#e50920]" />
              <span>{t.coursesSection.proofBadge}</span>
            </div>
          </div>
        </div>

        {/* 3 Key Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.coursesSection.pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className="border-t-2 border-[#e50920] bg-[#181B1C] p-5 space-y-2"
            >
              <div className="font-mono-tech text-[11px] font-bold text-[#e50920]">0{i + 1} //</div>
              <h3 className="font-display text-xl font-bold text-[#f2e8d8]">{pillar.title}</h3>
              <p className="text-xs sm:text-sm text-[#dfd2be] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Balanced 2x2 Grid of Real Course & Infoproduct Examples */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {courseProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group flex flex-col border border-[#f2e8d8]/15 bg-[#171A1B] hover:border-[#e50920] transition-colors cursor-pointer overflow-hidden"
            >
              <div className="relative aspect-video w-full bg-[#101112] overflow-hidden">
                <img
                  src={project.posterSrc}
                  alt={getText(project.title, lang)}
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={360}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#101112]/35 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="flex items-center gap-2 bg-[#e50920] px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#f2e8d8]">
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {t.portfolio.watchBtn}
                  </span>
                </div>
                <span className="absolute top-3 right-3 bg-[#101112]/90 border border-[#f2e8d8]/20 px-2.5 py-1 font-mono-tech text-[10px] text-[#f2e8d8]">
                  {project.duration}
                </span>
              </div>

              <div className="p-5 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#e50920] font-semibold">
                    {project.clientOrProject}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#f2e8d8] group-hover:text-[#e50920] transition-colors">
                    {getText(project.title, lang)}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#dfd2be] leading-relaxed">
                    {getText(project.description, lang)}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-dashed border-[#684638]/60 pt-3 font-mono-tech text-[11px] text-[#dfd2be]/90">
                  <span>{getText(project.role, lang)}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#e50920]" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => onFilterPortfolio('courses')}
            className="inline-flex items-center gap-2 border border-[#e50920] bg-[#e50920]/10 px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.15em] text-[#f2e8d8] hover:bg-[#e50920] transition-colors cursor-pointer"
          >
            <span>{t.coursesSection.seeAllBtn}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
