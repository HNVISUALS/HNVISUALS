import React, { useState } from 'react';
import { Briefcase } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { InkStampBadge, ScrollParallaxEmblem } from './EditorialMotifs';

/**
 * 05 // SOBRE & GESTÃO
 * Cream Paper Zine Spread (#f2e8d8 + #101112 Ink + #e50920 Brand Red)
 * - Untouched personal photograph of Henrique Neto.
 * - Zero geographic locations anywhere (only "Trabalho remoto").
 * - Unified "Desde 2020" timeline, zero "Atual" labels on jobs, zero internal notes.
 */
export const AboutSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeJobId, setActiveJobId] = useState(t.about.jobs[0].id);

  return (
    <section
      id="about"
      className="relative bg-[#f2e8d8] text-[#101112] py-20 sm:py-28 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-16">
        {/* Top Editorial Zine Row: Preserved Photo + Bio + Woodcut Soldadinho */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start border-b-2 border-[#101112] pb-14">
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
            <div className="relative w-full max-w-sm bg-[#101112] p-3 shadow-[10px_10px_0px_#e50920]">
              <div className="relative aspect-square w-full overflow-hidden bg-[#101112]">
                <img
                  src={MEDIA_ASSETS.profilePhoto}
                  alt="Henrique Neto"
                  loading="lazy"
                  decoding="async"
                  width={480}
                  height={480}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 border-t border-dashed border-[#684638] pt-3 font-mono-tech text-xs text-[#f2e8d8]">
                <div>
                  <div className="font-bold">HENRIQUE NETO</div>
                  <div className="text-[10px] text-[#dfd2be] uppercase">{t.about.photoRole}</div>
                </div>
                <span className="shrink-0 bg-[#e50920] px-2 py-0.5 text-[10px] text-[#f2e8d8] font-semibold">
                  {t.about.photoBadge}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-3">
                <InkStampBadge variant="red">{t.about.eyebrow}</InkStampBadge>
                <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black leading-[0.94] text-[#101112]">
                  {t.about.titleStart}{' '}
                  <span className="italic text-[#e50920]">{t.about.titleAccent}</span>
                </h2>
              </div>

              <ScrollParallaxEmblem
                src="/assets/hn-visuals/cultural/soldadinho-woodcut.png"
                speed={16}
                rotate={8}
                className="hidden sm:block w-24 lg:w-28 h-auto shrink-0 rounded-full bg-[#101112] p-2 shadow-lg"
              />
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-[#1d2021] leading-relaxed font-medium">
              <p>{t.about.bioP1}</p>
              <p>{t.about.bioP2}</p>
              <p>{t.about.bioP3}</p>
            </div>

            {/* Unified, Consistent Proof Metrics Strip (No internal notes, no contradictory year counts) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-dashed border-[#684638]/70 pt-6">
              {t.about.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-3xl sm:text-4xl font-black text-[#e50920]">
                    {m.value}
                  </div>
                  <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#101112]">
                    {m.label}
                  </div>
                  <p className="mt-1 text-xs text-[#1d2021]/85 leading-snug">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Creative Leadership, Advanced Editing & High-Volume */}
        <div className="space-y-6">
          <div>
            <div className="font-mono-tech text-xs font-bold tracking-[0.18em] text-[#e50920]">
              {t.about.leadershipEyebrow}
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#101112] mt-1">
              {t.about.leadershipTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.about.leadershipBlocks.map((block) => (
              <div
                key={block.tag}
                className="border-t-2 border-[#101112] bg-[#f8f2e8] p-5 space-y-3"
              >
                <div className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#e50920]">
                  {block.tag}
                </div>
                <h4 className="font-display text-2xl font-bold text-[#101112]">{block.title}</h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#1d2021]">
                  {block.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#e50920]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Categorized Software & Formations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-dashed border-[#684638]/70 pt-10">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {t.about.toolkitGroups.map((group) => (
              <div key={group.category} className="space-y-2.5">
                <h3 className="font-display text-xl font-extrabold text-[#101112] border-b border-[#101112] pb-1.5">
                  {group.category}
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm">
                  {group.items.map((item) => (
                    <li key={item.name} className="flex flex-col">
                      <span className="font-semibold text-[#101112]">{item.name}</span>
                      {item.level && (
                        <span className="font-mono-tech text-[10px] text-[#684638] font-medium">
                          {item.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 bg-[#101112] text-[#f2e8d8] p-6 space-y-3">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#e50920]">
              {t.about.formationsTitle}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#dfd2be]">
              {t.about.formations.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#e50920]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Career Index (No "Atual" labels, clean periods & roles) */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between border-b-2 border-[#101112] pb-2 font-mono-tech text-xs font-bold tracking-[0.16em] text-[#101112]">
            <span className="flex items-center gap-2">
              <Briefcase className="h-3.5 w-3.5 text-[#e50920]" />
              {t.about.timelineTitle}
            </span>
            <span className="text-[#e50920]">{t.about.timelinePeriod}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {t.about.jobs.map((job) => {
              const isOpen = activeJobId === job.id;
              return (
                <div
                  key={job.id}
                  onClick={() => setActiveJobId(job.id)}
                  className={`border-2 p-5 transition-colors cursor-pointer ${
                    isOpen
                      ? 'border-[#101112] bg-white shadow-[6px_6px_0px_#101112]'
                      : 'border-[#684638]/40 bg-[#f8f2e8] hover:border-[#101112]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-[#101112]">
                        {job.company}
                      </h3>
                      <div className="mt-0.5 font-mono-tech text-xs font-semibold text-[#e50920]">
                        {job.role}
                      </div>
                    </div>
                    <span className="shrink-0 font-mono-tech text-[11px] font-semibold text-[#1d2021]">
                      {job.period}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5 border-t border-dashed border-[#684638]/50 pt-3 text-xs sm:text-sm text-[#1d2021]">
                    {job.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#e50920]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
