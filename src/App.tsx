import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DirectResponseSection } from './components/DirectResponseSection';
import { AiLabSection } from './components/AiLabSection';
import { ServicesSection } from './components/ServicesSection';
import { CoursesSection } from './components/CoursesSection';
import { AboutSection } from './components/AboutSection';
import { VideoGallerySection } from './components/VideoGallerySection';
import { AnikoSection } from './components/AnikoSection';
import { ContactFooter } from './components/ContactFooter';
import { VideoModal } from './components/VideoModal';
import { KineticScrollMarquee, TornPaperEdge } from './components/EditorialMotifs';
import type { PortfolioCategory, VideoProject } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<VideoProject | null>(null);
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');

  const handleFilterPortfolio = (category: PortfolioCategory) => {
    setActiveCategory(category);
    const el = document.getElementById('portfolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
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
      {/* Subtle artisanal film grain atmosphere */}
      <div aria-hidden="true" className="film-grain-overlay pointer-events-none fixed inset-0 z-50" />

      <Navbar />
      <main>
        {/* 00. HERO: Above-the-fold identity + 6-layer interactive woodcut parallax */}
        <HeroSection />
        <KineticScrollMarquee />

        {/* 01. DIRECT RESPONSE: Cream paper editorial spread with structured mini-cases */}
        <TornPaperEdge fromColor="#0B0C0D" toColor="#f2e8d8" />
        <DirectResponseSection onSelectProject={setSelectedProject} />

        {/* 02. IA PARA VÍDEO: Deep dark studio with avatar poster & 7-stage pipeline */}
        <TornPaperEdge fromColor="#f2e8d8" toColor="#141617" flip />
        <AiLabSection />

        {/* 03. SERVIÇOS: Cream paper cards for retainers, reels in volume & projects */}
        <TornPaperEdge fromColor="#141617" toColor="#f2e8d8" />
        <ServicesSection onFilterPortfolio={handleFilterPortfolio} />

        {/* 04. CURSOS E INFOPRODUTOS: +100 courses edited for Kiwify & Hotmart */}
        <TornPaperEdge fromColor="#f2e8d8" toColor="#101112" flip />
        <CoursesSection
          onSelectProject={setSelectedProject}
          onFilterPortfolio={handleFilterPortfolio}
        />

        {/* 05. SOBRE & GESTÃO: Editorial zine spread with leadership & career timeline */}
        <TornPaperEdge fromColor="#101112" toColor="#f2e8d8" />
        <AboutSection />

        {/* 06. ARQUIVO DE TRABALHOS: Complete searchable & filterable archive */}
        <TornPaperEdge fromColor="#f2e8d8" toColor="#101112" flip />
        <VideoGallerySection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={setSelectedProject}
        />

        {/* 07. ANIKO: Compact original educational animation showcase before contact */}
        <TornPaperEdge fromColor="#101112" toColor="#F7F9FC" />
        <AnikoSection onSelectProject={setSelectedProject} />
        <TornPaperEdge fromColor="#F7F9FC" toColor="#0C0D0E" flip />
      </main>
      {/* 08. CONTATO */}
      <ContactFooter />
      <VideoModal project={selectedProject} onClose={() => setSelectedProject(null)} />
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
