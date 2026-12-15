import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DirectResponseSection } from './components/DirectResponseSection';
import { VideoGallerySection } from './components/VideoGallerySection';
import { AiLabSection } from './components/AiLabSection';
import { AnikoSection } from './components/AnikoSection';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { VideoModal } from './components/VideoModal';
import { KineticScrollMarquee, TornPaperEdge } from './components/EditorialMotifs';
import type { VideoProject } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<VideoProject | null>(null);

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
    <div className="relative min-h-screen bg-[#101112] text-[#E8E5DC]">
      {/* Subtle artisanal film grain atmosphere */}
      <div aria-hidden="true" className="film-grain-overlay pointer-events-none fixed inset-0 z-50" />

      <Navbar />
      <main>
        {/* Darkroom Hero with 100% Vivid Approved Collage Banner */}
        <HeroSection />
        <KineticScrollMarquee />

        {/* Charcoal Cinema Archive (10 Categories — Top Curated Highlights First) */}
        <VideoGallerySection onSelectProject={setSelectedProject} />

        {/* Torn Paper Tear -> Aged Paper Magazine Spread (Direct Response) */}
        <TornPaperEdge fromColor="#101112" toColor="#E8E5DC" />
        <DirectResponseSection onSelectProject={setSelectedProject} />

        {/* Torn Paper Tear -> Deep Petroleum Green AI Production Studio */}
        <TornPaperEdge fromColor="#E8E5DC" toColor="#0E3F42" flip />
        <AiLabSection />
        <TornPaperEdge fromColor="#0E3F42" toColor="#F7F9FC" flip />

        {/* Playful Original Project Break (ANIKO) */}
        <AnikoSection onSelectProject={setSelectedProject} />

        {/* Torn Paper Tear -> Aged Paper Zine Spread (About & Leadership) */}
        <TornPaperEdge fromColor="#F7F9FC" toColor="#E8E5DC" />
        <AboutSection />
        <TornPaperEdge fromColor="#E8E5DC" toColor="#0C0D0E" flip />
      </main>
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
