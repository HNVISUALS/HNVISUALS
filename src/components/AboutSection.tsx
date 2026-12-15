import React, { useState } from 'react';
import { Briefcase, AlertCircle, Info } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { InkStampBadge, ScrollParallaxEmblem } from './EditorialMotifs';

/**
 * AGED PAPER ZINE SPREAD (#E8E5DC Paper + #101112 Ink + Woodcut Soldadinho)
 * Replaces dark repetitive card walls with an authentic editorial spread.
 */
export const AboutSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeJobId, setActiveJobId] = useState(t.about.jobs[0].id);

  return (
    <section
      id="about"
      className="relative bg-[#E8E5DC] text-[#101112] py-20 sm:py-28 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-16">
        {/* Top Editorial Zine Row: Preserved Photo + Bio + Woodcut Soldadinho */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start border-b-2 border-[#101112] pb-14">
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
            <div className="relative w-full max-w-sm bg-[#101112] p-3 shadow-[10px_10px_0px_#176B70]">
              <div className="relative aspect-square w-full overflow-hidden bg-[#101112]">
                <img
                  src={MEDIA_ASSETS.profilePhoto}
                  alt="Henrique Neto"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-dashed border-[#684638] pt-3 font-mono-tech text-xs text-[#E8E5DC]">
                <div>
                  <div className="font-bold">HENRIQUE NETO</div>
                  <div className="text-[10px] text-[#CFC5B4] uppercase">{t.about.photoRole}</div>
                </div>
                <span className="bg-[#B9474B] px-2 py-0.5 text-[10px] text-[#E8E5DC]">
                  {t.about.photoBadge}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-3">
                <InkStampBadge variant="teal">{t.about.eyebrow}</InkStampBadge>
                <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black leading-[0.94] text-[#101112]">
                  {t.about.titleStart}{' '}
                  <span className="italic text-[#B9474B]">{t.about.titleAccent}</span>
                </h2>
              </div>

              <ScrollParallaxEmblem
                src="/assets/hn-visuals/cultural/soldadinho-woodcut.png"
                speed={16}
                rotate={8}
                className="hidden sm:block w-28 lg:w-32 h-auto shrink-0 rounded-full bg-[#101112] p-2.5 shadow-lg"
              />
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-[#252A2B] leading-relaxed font-medium">
              <p>{t.about.bioP1}</p>
              <p>{t.about.bioP2}</p>
              <p>{t.about.bioP3}</p>
            </div>

            {/* Oversized Editorial Numbers Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 border-t border-dashed border-[#684638]/70 pt-6">
              {t.about.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-3xl sm:text-4xl font-black text-[#B9474B]">
                    {m.value}
                  </div>
                  <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#101112]">
                    {m.label}
                  </div>
                  {m.note && (
                    <div className="mt-1 flex items-start gap-1 font-mono-tech text-[10px] text-[#684638]">
                      <AlertCircle className="h-3 w-3 shrink-0 mt-0.5" />
                      <span>{m.note}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Creative Leadership, Advanced Editing & High-Volume (Editorial Columns) */}
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-xs font-bold tracking-[0.18em] text-[#176B70]">
                {t.about.leadershipEyebrow}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#101112] mt-1">
                {t.about.leadershipTitle}
              </h3>
            </div>
            <p className="flex items-start gap-2 max-w-md text-xs text-[#684638]">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#B9474B]" />
              <span>{t.about.leadershipNote}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.about.leadershipBlocks.map((block) => (
              <div
                key={block.tag}
                className="border-t-2 border-[#101112] bg-[#CFC5B4]/35 p-5 space-y-3"
              >
                <div className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-[#B9474B]">
                  {block.tag}
                </div>
                <h4 className="font-display text-2xl font-bold text-[#101112]">{block.title}</h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#252A2B]">
                  {block.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#176B70]" />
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
                        <span className="font-mono-tech text-[10px] text-[#176B70]">
                          {item.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 bg-[#101112] text-[#E8E5DC] p-6 space-y-3">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#B9474B]">
              {t.about.formationsTitle}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#CFC5B4]">
              {t.about.formations.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#176B70]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Career Index */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between border-b-2 border-[#101112] pb-2 font-mono-tech text-xs font-bold tracking-[0.16em] text-[#101112]">
            <span className="flex items-center gap-2">
              <Briefcase className="h-3.5 w-3.5 text-[#B9474B]" />
              {t.about.timelineTitle}
            </span>
            <span className="text-[#176B70]">{t.about.timelinePeriod}</span>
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
                      : 'border-[#684638]/40 bg-[#CFC5B4]/30 hover:border-[#101112]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-xl font-extrabold text-[#101112]">
                          {job.company}
                        </h3>
                        {job.current && (
                          <span className="bg-[#176B70] px-2 py-0.5 font-mono-tech text-[10px] uppercase text-[#E8E5DC]">
                            {t.about.currentBadge}
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 font-mono-tech text-xs font-semibold text-[#B9474B]">
                        {job.role}
                      </div>
                    </div>
                    <span className="shrink-0 font-mono-tech text-[11px] font-semibold text-[#252A2B]">
                      {job.period}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5 border-t border-dashed border-[#684638]/50 pt-3 text-xs sm:text-sm text-[#252A2B]">
                    {job.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#176B70]" />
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
