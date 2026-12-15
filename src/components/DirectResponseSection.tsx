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
 * 01 // DIRECT RESPONSE & PERFORMANCE CREATIVES
 * Cream Paper Editorial Spread (#f2e8d8 + #101112 Ink + #e50920 Brand Red)
 * Balanced 2-column grid of structured mini-cases (zero orphan cards).
 */
export const DirectResponseSection: React.FC<DirectResponseSectionProps> = ({
  onSelectProject,
}) => {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const drProjects = VIDEO_PROJECTS.filter((p) => p.directResponse);

  useGSAP(
    () => {
      gsap.fromTo(
        '.dr-editorial-reveal',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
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
      className="relative bg-[#f2e8d8] text-[#101112] py-20 sm:py-28 overflow-hidden"
    >
      <ScrollParallaxEmblem
        src="/assets/hn-visuals/audiovisual/cinema-clapperboard-woodcut.png"
        speed={30}
        rotate={12}
        className="hidden xl:block absolute -right-10 top-10 w-48 opacity-85 drop-shadow-xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        {/* Editorial Magazine Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b-2 border-[#101112] pb-8">
          <div className="lg:col-span-7 space-y-4">
            <InkStampBadge variant="red">{t.directResponse.eyebrow}</InkStampBadge>
            <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black leading-[0.94] tracking-tight text-[#101112]">
              {t.directResponse.titleStart}
              <br />
              <span className="italic text-[#e50920]">{t.directResponse.titleAccent}</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm sm:text-base text-[#1d2021] leading-relaxed font-medium">
              {t.directResponse.subtitle}
            </p>
            <p className="flex items-start gap-2 text-xs text-[#684638] border-l-2 border-[#e50920] pl-3">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#e50920]" />
              <span>{t.directResponse.disclaimer}</span>
            </p>
          </div>
        </div>

        <AnimatedBezierTimeline dark={false} />

        {/* 4 Core Direct Response Capabilities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-b border-dashed border-[#684638]/60 pb-10">
          {t.directResponse.capabilities.map((cap, idx) => (
            <div key={cap.title} className="dr-editorial-reveal space-y-2">
              <div className="font-mono-tech text-xs font-bold text-[#e50920]">0{idx + 1} //</div>
              <h3 className="font-display text-2xl font-bold text-[#101112] leading-tight">
                {cap.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#1d2021]/90 leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>

        {/* Balanced 2-Column Mini-Cases Grid (6 cases -> 3 full rows, zero orphan card) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {drProjects.map((project, idx) => {
            const cs = project.caseStudy;
            const hasFilledResult =
              cs?.result && !cs.result.trim().startsWith('[INSERIR');

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="dr-editorial-reveal group flex flex-col border-2 border-[#101112] bg-[#f8f2e8] shadow-[6px_6px_0px_#101112] hover:shadow-[6px_6px_0px_#e50920] transition-shadow cursor-pointer overflow-hidden"
              >
                {/* Fixed 16:9 Poster Container */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#101112] border-b-2 border-[#101112]">
                  <img
                    src={project.posterSrc}
                    alt={getText(project.title, lang)}
                    loading="lazy"
                    decoding="async"
                    width={640}
                    height={360}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#101112]/30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="flex items-center gap-2 bg-[#e50920] px-4 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#f2e8d8]">
                      <Play className="h-4 w-4 fill-current" />
                      {t.directResponse.watchCase}
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 bg-[#101112]/90 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-widest text-[#f2e8d8]">
                    CASE 0{idx + 1} · {project.duration}
                  </span>
                </div>

                {/* Structured Mini-Case Context */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-4">
                  <div className="space-y-2.5">
                    <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#e50920] font-bold">
                      {cs ? getText(cs.nicheOrOffer, lang) : project.clientOrProject}
                    </div>
                    <h3 className="font-display text-2xl sm:text-[1.65rem] font-extrabold text-[#101112] group-hover:text-[#e50920] transition-colors leading-tight">
                      {getText(project.title, lang)}
                    </h3>

                    {cs && (
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 pt-2 text-xs text-[#1d2021]">
                        <div>
                          <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#684638] font-bold">
                            {t.directResponse.caseLabels.role}
                          </dt>
                          <dd className="mt-0.5 font-medium">{getText(project.role, lang)}</dd>
                        </div>
                        <div>
                          <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#684638] font-bold">
                            {t.directResponse.caseLabels.deliverable}
                          </dt>
                          <dd className="mt-0.5 font-medium">{getText(cs.deliverable, lang)}</dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#684638] font-bold">
                            {t.directResponse.caseLabels.objective}
                          </dt>
                          <dd className="mt-0.5">{getText(cs.objective, lang)}</dd>
                        </div>
                        <div className="sm:col-span-2 border-l-2 border-[#e50920] pl-2.5">
                          <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#e50920] font-bold">
                            {t.directResponse.caseLabels.editingDecision}
                          </dt>
                          <dd className="mt-0.5">{getText(cs.editingDecision, lang)}</dd>
                        </div>
                      </dl>
                    )}

                    {hasFilledResult && (
                      <div className="mt-2 bg-[#101112] px-3 py-2 font-mono-tech text-[11px] text-[#f2e8d8]">
                        <strong className="text-[#e50920]">{t.directResponse.caseLabels.result}: </strong>
                        {cs?.result}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-dashed border-[#684638]/50 pt-3 font-mono-tech text-[11px] font-semibold">
                    <span className="text-[#684638]">{project.tools.join(' · ')}</span>
                    <span className="inline-flex items-center gap-1 text-[#e50920]">
                      {t.directResponse.watchCase}
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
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
