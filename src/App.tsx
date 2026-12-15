import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TornPaperEdge } from './components/EditorialMotifs';
import type { PortfolioCategory, VideoProject } from './data/portfolio';

// Code-split every below-the-fold section so ONLY Navbar + Hero load on initial paint
const KineticScrollMarquee = lazy(() =>
  import('./components/EditorialMotifs').then((m) => ({ default: m.KineticScrollMarquee }))
);
const ReelsShowcaseSection = lazy(() =>
  import('./components/ReelsShowcaseSection').then((m) => ({ default: m.ReelsShowcaseSection }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const AiLabSection = lazy(() =>
  import('./components/AiLabSection').then((m) => ({ default: m.AiLabSection }))
);
const DirectResponseSection = lazy(() =>
  import('./components/DirectResponseSection').then((m) => ({ default: m.DirectResponseSection }))
);
const CoursesSection = lazy(() =>
  import('./components/CoursesSection').then((m) => ({ default: m.CoursesSection }))
);
const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const VideoGallerySection = lazy(() =>
  import('./components/VideoGallerySection').then((m) => ({ default: m.VideoGallerySection }))
);
const AnikoSection = lazy(() =>
  import('./components/AnikoSection').then((m) => ({ default: m.AnikoSection }))
);
const ContactFooter = lazy(() =>
  import('./components/ContactFooter').then((m) => ({ default: m.ContactFooter }))
);
const VideoModal = lazy(() =>
  import('./components/VideoModal').then((m) => ({ default: m.VideoModal }))
);

gsap.registerPlugin(ScrollTrigger);

/**
 * Progressive section loader:
 * Keeps the DOM & network completely focused on the Hero on frame 1, then mounts
 * each below-the-fold section as the user approaches it (or when unlocked globally).
 */
const DeferredSection: React.FC<{
  id: string;
  forceMount: boolean;
  minHeight?: string;
  bgColor?: string;
  children: React.ReactNode;
}> = ({ id, forceMount, minHeight = 'min-h-[320px]', bgColor = '#101112', children }) => {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const shouldRender = mounted || forceMount;

  useEffect(() => {
    if (shouldRender) return;
    const el = sentinelRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shouldRender]);

  if (!shouldRender) {
    return (
      <div
        id={id}
        ref={sentinelRef}
        className={`w-full ${minHeight}`}
        style={{ backgroundColor: bgColor }}
      />
    );
  }

  return (
    <Suspense
      fallback={
        <div id={id} className={`w-full ${minHeight}`} style={{ backgroundColor: bgColor }} />
      }
    >
      {children}
    </Suspense>
  );
};

function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<VideoProject | null>(null);
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const [restReady, setRestReady] = useState(false);
  const [forceAllSections, setForceAllSections] = useState(false);

  // Stage 1: Paint Hero immediately; Stage 2: unlock below-the-fold progressive loading once browser is idle
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setRestReady(true), { timeout: 650 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setRestReady(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  // Unlock all sections immediately if the user jumps via hash/nav
  useEffect(() => {
    const unlock = () => {
      setRestReady(true);
      setForceAllSections(true);
    };
    window.addEventListener('hashchange', unlock);
    return () => window.removeEventListener('hashchange', unlock);
  }, []);

  const handleFilterPortfolio = (category: PortfolioCategory) => {
    setRestReady(true);
    setForceAllSections(true);
    setActiveCategory(category);
    window.requestAnimationFrame(() => {
      const el = document.getElementById('portfolio');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  // Run Lenis smooth wheel ONLY on fine-pointer desktop devices; keep native smooth scroll on mobile/touch
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#101112] text-[#f2e8d8]">
      <Navbar
        onBeforeNavigate={() => {
          setRestReady(true);
          setForceAllSections(true);
        }}
      />
      <main>
        {/* HERO loads first and alone on frame 1 for instant responsiveness */}
        <HeroSection />

        {restReady && (
          <>
            <Suspense fallback={<div className="h-16 bg-[#0B0C0D]" />}>
              <KineticScrollMarquee />
            </Suspense>

            {/* 01. SOBRE & GESTÃO (Right after Hero so visitors immediately see who Henrique Neto is) */}
            <TornPaperEdge fromColor="#0B0C0D" toColor="#f2e8d8" />
            <DeferredSection id="about" forceMount={forceAllSections} bgColor="#f2e8d8">
              <AboutSection />
            </DeferredSection>

            {/* 02. REELS & CRIATIVOS */}
            <TornPaperEdge fromColor="#f2e8d8" toColor="#101112" flip />
            <DeferredSection id="reels" forceMount={forceAllSections} bgColor="#101112">
              <ReelsShowcaseSection
                onSelectProject={setSelectedProject}
                onFilterPortfolio={handleFilterPortfolio}
              />
            </DeferredSection>

            {/* 03. SERVIÇOS */}
            <TornPaperEdge fromColor="#101112" toColor="#f2e8d8" />
            <DeferredSection id="services" forceMount={forceAllSections} bgColor="#f2e8d8">
              <ServicesSection onFilterPortfolio={handleFilterPortfolio} />
            </DeferredSection>

            {/* 04. CLONES DE IA & VÍDEO */}
            <TornPaperEdge fromColor="#f2e8d8" toColor="#141617" flip />
            <DeferredSection id="ai-lab" forceMount={forceAllSections} bgColor="#141617">
              <AiLabSection />
            </DeferredSection>

            {/* 05. DIRECT RESPONSE & VSLS */}
            <TornPaperEdge fromColor="#141617" toColor="#f2e8d8" />
            <DeferredSection id="direct-response" forceMount={forceAllSections} bgColor="#f2e8d8">
              <DirectResponseSection onSelectProject={setSelectedProject} />
            </DeferredSection>

            {/* 06. CURSOS E INFOPRODUTOS */}
            <TornPaperEdge fromColor="#f2e8d8" toColor="#101112" flip />
            <DeferredSection id="courses" forceMount={forceAllSections} bgColor="#101112">
              <CoursesSection
                onSelectProject={setSelectedProject}
                onFilterPortfolio={handleFilterPortfolio}
              />
            </DeferredSection>

            {/* 07. ARQUIVO DE TRABALHOS */}
            <DeferredSection id="portfolio" forceMount={forceAllSections} bgColor="#101112">
              <VideoGallerySection
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                onSelectProject={setSelectedProject}
              />
            </DeferredSection>

            {/* 08. ANIKO */}
            <TornPaperEdge fromColor="#101112" toColor="#F7F9FC" />
            <DeferredSection id="aniko" forceMount={forceAllSections} bgColor="#F7F9FC">
              <AnikoSection onSelectProject={setSelectedProject} />
            </DeferredSection>
            <TornPaperEdge fromColor="#F7F9FC" toColor="#0C0D0E" flip />

            {/* 09. CONTATO */}
            <DeferredSection id="contact" forceMount={forceAllSections} bgColor="#0C0D0E">
              <ContactFooter />
            </DeferredSection>
          </>
        )}
      </main>

      {selectedProject && (
        <Suspense fallback={null}>
          <VideoModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </Suspense>
      )}
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <PortfolioApp />
    </LanguageProvider>
  );
}

export default App;
