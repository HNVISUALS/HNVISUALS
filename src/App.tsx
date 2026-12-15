import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ReelsShowcaseSection } from './components/ReelsShowcaseSection';
import { ServicesSection } from './components/ServicesSection';
import { AiLabSection } from './components/AiLabSection';
import { DirectResponseSection } from './components/DirectResponseSection';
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
      <div aria-hidden="true" className="film-grain-overlay pointer-events-none fixed inset-0 z-50" />

      <Navbar />
      <main>
        {/* HERO: Above-the-fold identity + 6-layer interactive woodcut parallax */}
        <HeroSection />
        <KineticScrollMarquee />

        {/* 01. REELS & CRIATIVOS (Flagship: Social, Commercial & Gastronomy highlights) */}
        <TornPaperEdge fromColor="#0B0C0D" toColor="#f2e8d8" />
        <ReelsShowcaseSection
          onSelectProject={setSelectedProject}
          onFilterPortfolio={handleFilterPortfolio}
        />

        {/* 02. SERVIÇOS (Reordered: Reels in volume first -> Motion -> AI -> Courses -> DR -> Management) */}
        <TornPaperEdge fromColor="#f2e8d8" toColor="#101112" flip />
        <ServicesSection onFilterPortfolio={handleFilterPortfolio} />

        {/* 03. IA PARA VÍDEO (Avatar clip starting directly on presenter, zero drone B-roll) */}
        <AiLabSection />

        {/* 04. DIRECT RESPONSE & VSLS (Secondary specialty with 6 contextual mini-cases) */}
        <TornPaperEdge fromColor="#141617" toColor="#f2e8d8" />
        <DirectResponseSection onSelectProject={setSelectedProject} />

        {/* 05. CURSOS E INFOPRODUTOS (+100 courses edited for Kiwify & Hotmart) */}
        <TornPaperEdge fromColor="#f2e8d8" toColor="#101112" flip />
        <CoursesSection
          onSelectProject={setSelectedProject}
          onFilterPortfolio={handleFilterPortfolio}
        />

        {/* 06. SOBRE & GESTÃO */}
        <TornPaperEdge fromColor="#101112" toColor="#f2e8d8" />
        <AboutSection />

        {/* 07. ARQUIVO DE TRABALHOS (Social/Commercial/Gastronomy first) */}
        <TornPaperEdge fromColor="#f2e8d8" toColor="#101112" flip />
        <VideoGallerySection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={setSelectedProject}
        />

        {/* 08. ANIKO (Compact original animation break before Contact) */}
        <TornPaperEdge fromColor="#101112" toColor="#F7F9FC" />
        <AnikoSection onSelectProject={setSelectedProject} />
        <TornPaperEdge fromColor="#F7F9FC" toColor="#0C0D0E" flip />
      </main>
      {/* 09. CONTATO */}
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
