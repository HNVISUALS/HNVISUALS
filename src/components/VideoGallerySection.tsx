import React, { useMemo, useRef, useState } from 'react';
import { Play, Search } from 'lucide-react';
import { motion } from 'motion/react';
import {
  AnimatedBezierTimeline,
  ScrollParallaxEmblem,
} from './EditorialMotifs';
import {
  FEATURED_PRIORITY_IDS,
  PORTFOLIO_CATEGORY_ORDER,
  VIDEO_PROJECTS,
  getText,
  type PortfolioCategory,
  type VideoProject,
} from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

interface VideoGallerySectionProps {
  onSelectProject: (project: VideoProject) => void;
}

const INITIAL_BATCH = 12;

const ProjectCard: React.FC<{
  project: VideoProject;
  onSelect: (p: VideoProject) => void;
}> = ({ project, onSelect }) => {
  const { lang, t } = useLanguage();
  const previewRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleEnter = () => {
    setHovered(true);
    previewRef.current?.play().catch(() => {});
  };

  const handleLeave = () => {
    setHovered(false);
    const v = previewRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  const isWide = project.aspect === '16:9';

  return (
    <article
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => onSelect(project)}
      className={`group flex flex-col border border-[#CFC5B4]/12 bg-[#171A1B] hover:border-[#176B70] transition-all duration-300 cursor-pointer ${
        isWide ? 'sm:col-span-2' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#101112] ${
          isWide ? 'aspect-video' : 'aspect-[4/5]'
        }`}
      >
        <img
          src={project.posterSrc}
          alt={project.title}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
            hovered ? 'opacity-0' : 'opacity-100'
          }`}
        />
        {hovered && (
          <video
            ref={previewRef}
            src={project.videoSrc}
            muted
            loop
            playsInline
            autoPlay
            preload="none"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em]">
          <span className="bg-[#101112]/85 px-2 py-1 text-[#E8E5DC] border border-[#176B70]/60">
            {t.portfolio.categories[project.category]}
          </span>
          <span className="bg-[#101112]/85 px-2 py-1 text-[#CFC5B4] border border-[#684638]/60">
            {project.duration}
          </span>
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-[#101112]/30">
          <span className="flex items-center gap-2 border border-[#E8E5DC]/30 bg-[#B9474B] px-4 py-2 font-mono-tech text-xs tracking-[0.16em] text-[#E8E5DC]">
            <Play className="h-3.5 w-3.5 fill-current" />
            {t.portfolio.watchBtn}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#176B70]">
            {project.clientOrProject}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold tracking-wide text-[#E8E5DC] group-hover:text-[#B9474B] transition-colors">
            {project.title}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-[#CFC5B4]/80 line-clamp-2">
            {getText(project.description, lang)}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between gap-2 leather-stitch-line pt-3 font-mono-tech text-[10px] text-[#CFC5B4]/60">
          <span className="text-[#CFC5B4]/85">{getText(project.role, lang)}</span>
          <span>{project.resolution}</span>
        </div>
      </div>
    </article>
  );
};

export const VideoGallerySection: React.FC<VideoGallerySectionProps> = ({ onSelectProject }) => {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = VIDEO_PROJECTS.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.clientOrProject.toLowerCase().includes(q) ||
        getText(p.description, lang).toLowerCase().includes(q) ||
        p.tools.some((tool) => tool.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      const idxA = FEATURED_PRIORITY_IDS.indexOf(a.id);
      const idxB = FEATURED_PRIORITY_IDS.indexOf(b.id);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return 0;
    });
  }, [activeCategory, query, lang]);

  const displayed = filtered.slice(0, visibleCount);

  const handleCategoryChange = (cat: PortfolioCategory) => {
    setActiveCategory(cat);
    setVisibleCount(INITIAL_BATCH);
  };

  return (
    <section
      id="portfolio"
      className="relative border-t border-[#684638]/40 bg-[#101112] editorial-grid-bg py-20 sm:py-28 overflow-hidden"
    >
      <ScrollParallaxEmblem
        src="/assets/hn-visuals/cultural/reisado-ornament-medallion.png"
        speed={36}
        rotate={45}
        className="hidden xl:block absolute -left-16 top-20 w-56 opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.2em] text-[#176B70] mb-3">
              {t.portfolio.eyebrow}
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#E8E5DC]">
              {t.portfolio.titleStart}{' '}
              <span className="italic text-[#B9474B]">{t.portfolio.titleAccent}</span>
            </h2>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#CFC5B4]/55" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(INITIAL_BATCH);
              }}
              placeholder={t.portfolio.searchPlaceholder}
              className="w-full border border-[#684638]/70 bg-[#181B1C] py-2.5 pl-10 pr-4 text-sm text-[#E8E5DC] placeholder:text-[#CFC5B4]/45 focus:border-[#176B70] focus:outline-none"
            />
          </div>
        </div>

        {/* Animated NLE Timeline / Keyframe Bar */}
        <div className="mb-6">
          <AnimatedBezierTimeline dark={true} />
        </div>

        {/* 10 Professional Category Filters */}
        <div className="mb-8 flex flex-wrap gap-2 border-y border-dashed border-[#684638]/60 py-4">
          {PORTFOLIO_CATEGORY_ORDER.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#176B70] text-[#E8E5DC] font-semibold border border-[#176B70]'
                    : 'border border-[#684638]/55 bg-[#181B1C] text-[#CFC5B4] hover:border-[#B9474B] hover:text-[#E8E5DC]'
                }`}
              >
                {t.portfolio.categories[cat]}
              </button>
            );
          })}
        </div>

        {displayed.length === 0 ? (
          <div className="surface-craft p-12 text-center font-mono-tech text-sm text-[#CFC5B4]">
            {t.portfolio.emptyState}
          </div>
        ) : (
          <>
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {displayed.map((project) => (
                <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
              ))}
            </motion.div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-dashed border-[#684638]/60 pt-6">
              <span className="font-mono-tech text-xs text-[#CFC5B4]/70">
                {t.portfolio.showingCount(displayed.length, filtered.length)}
              </span>

              {visibleCount < filtered.length && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="border border-[#B9474B] bg-[#B9474B]/15 px-6 py-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#E8E5DC] hover:bg-[#B9474B] transition-colors cursor-pointer"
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
