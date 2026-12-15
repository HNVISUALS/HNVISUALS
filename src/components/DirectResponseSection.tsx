import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Play, Info, ArrowUpRight } from 'lucide-react';
import { VIDEO_PROJECTS, getText, type VideoProject } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import {
  AnimatedBezierTimeline,
  InkStampBadge,
  ScrollParallaxEmblem,
} from './EditorialMotifs';

gsap.registerPlugin(ScrollTrigger);

interface DirectResponseSectionProps {
  onSelectProject: (project: VideoProject) => void;
}

/**
 * AGED PAPER EDITORIAL MAGAZINE SPREAD (#E8E5DC surface + #101112 Charcoal Ink)
 * Breaks visual monotony with an asymmetric 2-tier editorial layout:
 * - Oversized lead case + stacked editorial index on the right
 * - Horizontal contact-sheet strip for remaining cases
 */
export const DirectResponseSection: React.FC<DirectResponseSectionProps> = ({
  onSelectProject,
}) => {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const drProjects = VIDEO_PROJECTS.filter((p) => p.directResponse);
  const leadCase = drProjects[0];
  const secondaryCases = drProjects.slice(1, 5);
  const stripCases = drProjects.slice(5);

  useGSAP(
    () => {
      gsap.fromTo(
        '.dr-editorial-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="direct-response"
      ref={sectionRef}
      className="relative bg-[#E8E5DC] text-[#101112] py-20 sm:py-28 overflow-hidden"
    >
      {/* Floating Parallax Woodcut Clapperboard + Filmstrip Craft Detail */}
      <ScrollParallaxEmblem
        src="/assets/hn-visuals/audiovisual/cinema-clapperboard-woodcut.png"
        speed={34}
        rotate={14}
        className="hidden xl:block absolute -right-10 top-10 w-52 opacity-90 drop-shadow-xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-14">
        {/* Editorial Magazine Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b-2 border-[#101112] pb-8">
          <div className="lg:col-span-7 space-y-4">
            <InkStampBadge variant="red">{t.directResponse.eyebrow}</InkStampBadge>
            <h2 className="font-display text-4xl sm:text-6xl xl:text-[4.25rem] font-black leading-[0.92] tracking-tight text-[#101112]">
              {t.directResponse.titleStart}
              <br />
              <span className="italic text-[#176B70]">{t.directResponse.titleAccent}</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm sm:text-base text-[#252A2B] leading-relaxed font-medium">
              {t.directResponse.subtitle}
            </p>
            <p className="flex items-start gap-2 text-xs text-[#684638] border-l-2 border-[#B9474B] pl-3">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#B9474B]" />
              <span>{t.directResponse.disclaimer}</span>
            </p>
          </div>
        </div>

        {/* Motion-Designer Bezier Keyframe & Audio Sync Strip */}
        <AnimatedBezierTimeline dark={false} />

        {/* Editorial Capabilities Strip (Clean Ink Rules, No Generic Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-b border-dashed border-[#684638]/60 pb-10">
          {t.directResponse.capabilities.map((cap, idx) => (
            <div key={cap.title} className="dr-editorial-reveal space-y-2">
              <div className="font-mono-tech text-xs font-bold text-[#B9474B]">0{idx + 1} //</div>
              <h3 className="font-display text-2xl font-bold text-[#101112] leading-tight">
                {cap.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#252A2B]/85 leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>

        {/* Asymmetric Editorial Spread: Lead Case (7 cols) + Editorial Index (5 cols) */}
        {leadCase && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <article
              onClick={() => onSelectProject(leadCase)}
              className="dr-editorial-reveal lg:col-span-7 group cursor-pointer"
            >
              <div className="relative aspect-video overflow-hidden bg-[#101112] border-2 border-[#101112] shadow-[8px_8px_0px_#684638]">
                <img
                  src={leadCase.posterSrc}
                  alt={leadCase.title}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#101112]/25 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="flex items-center gap-2 bg-[#B9474B] px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E8E5DC]">
                    <Play className="h-4 w-4 fill-current" />
                    {t.directResponse.watchCase}
                  </span>
                </div>
                <span className="absolute top-3 left-3 bg-[#101112] px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#E8E5DC]">
                  FEATURED CASE · {leadCase.duration}
                </span>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#176B70] font-semibold">
                    {leadCase.clientOrProject}
                  </div>
                  <h3 className="mt-1 font-display text-3xl font-extrabold text-[#101112] group-hover:text-[#B9474B] transition-colors">
                    {leadCase.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#252A2B]/85 max-w-xl">
                    {getText(leadCase.description, lang)}
                  </p>
                </div>
                <span className="shrink-0 font-mono-tech text-xs font-semibold text-[#B9474B] flex items-center gap-1">
                  {t.directResponse.watchCase}
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </article>

            {/* Stacked Editorial Index List */}
            <div className="lg:col-span-5 divide-y divide-[#684638]/40 border-y-2 border-[#101112]">
              {secondaryCases.map((project, idx) => (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className="dr-editorial-reveal group flex items-center gap-4 py-4 hover:bg-[#CFC5B4]/45 px-2 transition-colors cursor-pointer"
                >
                  <div className="relative w-28 sm:w-32 aspect-video shrink-0 overflow-hidden bg-[#101112] border border-[#101112]">
                    <img
                      src={project.posterSrc}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#176B70] font-semibold">
                      0{idx + 2} · {project.duration}
                    </div>
                    <h4 className="font-display text-lg font-bold text-[#101112] group-hover:text-[#B9474B] transition-colors truncate">
                      {project.title}
                    </h4>
                    <p className="text-xs text-[#252A2B]/80 line-clamp-1">
                      {getText(project.role, lang)}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#684638] group-hover:text-[#B9474B]" />
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Remaining Cases Strip */}
        {stripCases.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
            {stripCases.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group flex items-center gap-3.5 border border-[#101112]/25 bg-[#CFC5B4]/35 p-3 hover:border-[#B9474B] transition-colors cursor-pointer"
              >
                <div className="w-24 aspect-video shrink-0 overflow-hidden bg-[#101112]">
                  <img
                    src={project.posterSrc}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-tech text-[10px] text-[#176B70] font-semibold">
                    {project.duration}
                  </div>
                  <h4 className="font-display text-base font-bold text-[#101112] truncate group-hover:text-[#B9474B]">
                    {project.title}
                  </h4>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
