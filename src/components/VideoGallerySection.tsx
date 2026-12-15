import React, { useMemo, useRef, useState } from 'react';
import { Play, Search } from 'lucide-react';
import { motion } from 'motion/react';
import {
  AnimatedBezierTimeline,
  ScrollParallaxEmblem,
} from './EditorialMotifs';
import {
  ARCHIVE_CATEGORY_PRIORITY,
  PORTFOLIO_CATEGORY_ORDER,
  VIDEO_PROJECTS,
  getText,
  type PortfolioCategory,
  type VideoProject,
} from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

interface VideoGallerySectionProps {
  activeCategory: PortfolioCategory;
  onCategoryChange: (category: PortfolioCategory) => void;
  onSelectProject: (project: VideoProject) => void;
}

const INITIAL_BATCH = 12;

const ProjectCard: React.FC<{
  project: VideoProject;
  eager?: boolean;
  onSelect: (p: VideoProject) => void;
}> = ({ project, eager = false, onSelect }) => {
  const { lang, t } = useLanguage();
  const previewRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const handleEnter = () => {
    setHovered(true);
  };

  const handleLeave = () => {
    setHovered(false);
    setVideoReady(false);
    const v = previewRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  const isWide = project.aspect === '16:9';
  const titleText = getText(project.title, lang);

  return (
    <article
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => onSelect(project)}
      className={`group flex flex-col border border-[#f2e8d8]/14 bg-[#171A1B] hover:border-[#e50920] transition-all duration-300 cursor-pointer ${
        isWide ? 'sm:col-span-2' : ''
      }`}
    >
      {/* Fixed Aspect Container — Poster stays visible until preview video is actually decoded (zero black flash) */}
      <div
        className={`relative w-full overflow-hidden bg-[#1d2021] ${
          isWide ? 'aspect-video' : 'aspect-[4/5]'
        }`}
      >
        <img
          src={project.posterSrc}
          alt={titleText}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          width={isWide ? 640 : 400}
          height={isWide ? 360 : 500}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {hovered && (
          <video
            ref={previewRef}
            src={project.videoSrc}
            poster={project.posterSrc}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.12em]">
          <span className="truncate bg-[#101112]/90 px-2 py-1 text-[#f2e8d8] border border-[#e50920]/70">
            {t.portfolio.categories[project.category]}
          </span>
          <span className="shrink-0 bg-[#101112]/90 px-2 py-1 text-[#f2e8d8] border border-[#f2e8d8]/25">
            {project.duration}
          </span>
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-[#101112]/30">
          <span className="flex items-center gap-2 border border-[#f2e8d8]/30 bg-[#e50920] px-4 py-2 font-mono-tech text-xs tracking-[0.16em] text-[#f2e8d8]">
            <Play className="h-3.5 w-3.5 fill-current" />
            {t.portfolio.watchBtn}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#e50920] font-semibold">
            {project.clientOrProject}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold tracking-wide text-[#f2e8d8] group-hover:text-[#e50920] transition-colors">
            {titleText}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-[#dfd2be] line-clamp-2">
            {getText(project.description, lang)}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between gap-2 leather-stitch-line pt-3 font-mono-tech text-[10px] text-[#dfd2be]/85">
          <span className="truncate text-[#f2e8d8]/90">{getText(project.role, lang)}</span>
          <span className="shrink-0">{project.resolution}</span>
        </div>
      </div>
    </article>
  );
};

export const VideoGallerySection: React.FC<VideoGallerySectionProps> = ({
  activeCategory,
  onCategoryChange,
  onSelectProject,
}) => {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [batchState, setBatchState] = useState<{ cat: PortfolioCategory; count: number }>({
    cat: activeCategory,
    count: INITIAL_BATCH,
  });

  const visibleCount = batchState.cat === activeCategory ? batchState.count : INITIAL_BATCH;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = VIDEO_PROJECTS.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        getText(p.title, lang).toLowerCase().includes(q) ||
        p.clientOrProject.toLowerCase().includes(q) ||
        getText(p.description, lang).toLowerCase().includes(q) ||
        p.tools.some((tool) => tool.toLowerCase().includes(q))
      );
    });

    // Strategic default priority order:
    // VSL/DR -> Commercial -> AI -> Technology -> Courses -> Motion -> YouTube -> Gastronomy -> Social -> Institutional -> Sports -> Original
    return [...list].sort((a, b) => {
      const catA = ARCHIVE_CATEGORY_PRIORITY.indexOf(a.category);
      const catB = ARCHIVE_CATEGORY_PRIORITY.indexOf(b.category);
      if (catA !== catB) return catA - catB;
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });
  }, [activeCategory, query, lang]);

  const displayed = filtered.slice(0, visibleCount);

  return (
    <section
      id="portfolio"
      className="relative border-t border-[#684638]/40 bg-[#101112] editorial-grid-bg py-20 sm:py-28 overflow-hidden"
    >
      <ScrollParallaxEmblem
        src="/assets/hn-visuals/cultural/reisado-ornament-medallion.png"
        speed={36}
        rotate={45}
        className="hidden xl:block absolute -left-16 top-20 w-56 opacity-25"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#e50920] mb-3">
              {t.portfolio.eyebrow}
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#f2e8d8]">
              {t.portfolio.titleStart}{' '}
              <span className="italic text-[#e50920]">{t.portfolio.titleAccent}</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#dfd2be]">{t.portfolio.description}</p>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#dfd2be]/75" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setBatchState({ cat: activeCategory, count: INITIAL_BATCH });
              }}
              placeholder={t.portfolio.searchPlaceholder}
              className="w-full border border-[#684638]/80 bg-[#181B1C] py-2.5 pl-10 pr-4 text-sm text-[#f2e8d8] placeholder:text-[#dfd2be]/60 focus:border-[#e50920] focus:outline-none"
            />
          </div>
        </div>

        <div className="mb-6">
          <AnimatedBezierTimeline dark={true} />
        </div>

        {/* Responsive Category Filters: Horizontal scroll on mobile (zero cramped wall), wrap on desktop */}
        <div
          role="tablist"
          aria-label="Category filters"
          className="mb-8 flex sm:flex-wrap gap-2 overflow-x-auto no-scrollbar border-y border-dashed border-[#684638]/60 py-4 -mx-5 px-5 sm:mx-0 sm:px-0"
        >
          {PORTFOLIO_CATEGORY_ORDER.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(cat)}
                className={`shrink-0 px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#e50920] text-[#f2e8d8] font-semibold border border-[#e50920]'
                    : 'border border-[#684638]/70 bg-[#181B1C] text-[#dfd2be] hover:border-[#e50920] hover:text-[#f2e8d8]'
                }`}
              >
                {t.portfolio.categories[cat]}
              </button>
            );
          })}
        </div>

        {displayed.length === 0 ? (
          <div className="surface-craft p-12 text-center font-mono-tech text-sm text-[#dfd2be]">
            {t.portfolio.emptyState}
          </div>
        ) : (
          <>
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {displayed.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  eager={idx < 4}
                  onSelect={onSelectProject}
                />
              ))}
            </motion.div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-dashed border-[#684638]/60 pt-6">
              <span className="font-mono-tech text-xs text-[#dfd2be]">
                {t.portfolio.showingCount(displayed.length, filtered.length)}
              </span>

              {visibleCount < filtered.length && (
                <button
                  type="button"
                  onClick={() =>
                    setBatchState({ cat: activeCategory, count: visibleCount + 12 })
                  }
                  className="border border-[#e50920] bg-[#e50920]/15 px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#f2e8d8] hover:bg-[#e50920] transition-colors cursor-pointer"
                >
                  {t.portfolio.loadMore}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
