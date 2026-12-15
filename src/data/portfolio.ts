import type { Language } from '../i18n/translations';

export type PortfolioCategory =
  | 'all'
  | 'vsl'
  | 'commercial'
  | 'ai'
  | 'technology'
  | 'courses'
  | 'motion'
  | 'youtube'
  | 'gastronomy'
  | 'social'
  | 'institutional'
  | 'sports'
  | 'original';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface DirectResponseCaseStudy {
  nicheOrOffer: LocalizedText;
  deliverable: LocalizedText;
  objective: LocalizedText;
  editingDecision: LocalizedText;
  /**
   * [PENDÊNCIA HENRIQUE]: Preencher quando tiver métricas autorizadas.
   * Enquanto começar com "[INSERIR", não é exibido publicamente na interface.
   */
  result: string;
}

export interface VideoProject {
  id: string;
  title: LocalizedText;
  clientOrProject: string;
  category: Exclude<PortfolioCategory, 'all'>;
  aspect: '16:9' | '9:16' | '1:1' | '9:11';
  duration: string;
  resolution: string;
  videoSrc: string;
  posterSrc: string;
  description: LocalizedText;
  role: LocalizedText;
  tools: string[];
  directResponse?: boolean;
  featured?: boolean;
  startAtSeconds?: number;
  caseStudy?: DirectResponseCaseStudy;
}

export const MEDIA_ASSETS = {
  heroVideo: '/media/hero/video-tv-site.mp4',
  heroPoster: '/media/thumbnails/hero-tv.webp',
  showreelVideo: '/media/motion-design/intro-cafe-prosa.mp4',
  showreelPoster: '/media/thumbnails/intro-cafe-prosa.webp',
  profilePhoto: '/images/henrique-neto-profile.jpg',
  anikoLogo: '/images/aniko/logo.jpeg',
  aiOriginalVideo: '/media/ai-demo/romulo-original.mp4',
  aiOriginalPoster: '/media/thumbnails/romulo-original.webp',
  aiCloneVideo: '/media/ai-demo/romulo-ai-clone-avatar.mp4',
  aiClonePoster: '/media/thumbnails/romulo-ai-clone.webp',
  aiAvatarAdPhoto: '/media/ai-demo/avatar-ad-photo.webp',
  aiAvatarAdVideo: '/media/ai-demo/avatar-ad-video.mp4',
  aiAvatarAdPoster: '/media/thumbnails/avatar-ad-video.webp',
};

const WHATSAPP_PREFILL = encodeURIComponent(
  'Olá, Henrique! Vi seu portfólio H.N Visual e quero falar sobre um projeto/vaga.'
);

const WHATSAPP_REELS_PREFILL = encodeURIComponent(
  'Olá, Henrique! Vi seu portfólio H.N Visual e quero conversar sobre edição de reels e criativos para redes sociais.'
);

export const CONTACT_INFO = {
  whatsappUrl: `https://wa.me/5581988420706?text=${WHATSAPP_PREFILL}`,
  whatsappReelsUrl: `https://wa.me/5581988420706?text=${WHATSAPP_REELS_PREFILL}`,
  phoneDisplay: '+55 (81) 98842-0706',
  email: 'henriquenetopsi@gmail.com',
  emailUrl: 'mailto:henriquenetopsi@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/henrique-neto-8495b2223/',
  resumePdfUrl: '/docs/curriculo-henrique-neto.pdf',
};

export const PORTFOLIO_CATEGORY_ORDER: PortfolioCategory[] = [
  'all',
  'social',
  'commercial',
  'gastronomy',
  'motion',
  'youtube',
  'ai',
  'courses',
  'vsl',
  'institutional',
  'sports',
  'technology',
  'original',
];

/**
 * Default archive priority order (unfiltered):
 * Redes sociais, publicidade e gastronomia primeiro; depois motion, YouTube, IA, cursos,
 * VSLs/direct response, institucionais, esportes, tecnologia e projetos autorais.
 */
export const ARCHIVE_CATEGORY_PRIORITY: Exclude<PortfolioCategory, 'all'>[] = [
  'social',
  'commercial',
  'gastronomy',
  'motion',
  'youtube',
  'ai',
  'courses',
  'vsl',
  'institutional',
  'sports',
  'technology',
  'original',
];

/**
 * Curated highlights for 01 // Reels & Criativos (existing real work across Social, Commercial & Gastronomy)
 */
export const REELS_SHOWCASE_IDS: string[] = [
  'squeeze-criancas',
  'plugou-recarga-rapida',
  'trattoria-camillis',
  'panda-origem',
  'philipeia-felicidades',
  'reels-dinamico-social',
  'squeeze-black',
  'prediletto',
];

export const VIDEO_PROJECTS: VideoProject[] = [
  // === DIRECT RESPONSE / VSLs ===
  {
    id: 'vsl-petry',
    title: {
      pt: 'VSL Long-Form — Gestão Empresarial',
      en: 'Long-Form VSL — Business Management',
    },
    clientOrProject: 'Direct Response · VSL',
    category: 'vsl',
    aspect: '16:9',
    duration: '04:21',
    resolution: '1920×1080',
    videoSrc: '/media/vsl/vsl-petry.mp4',
    posterSrc: '/media/thumbnails/vsl-petry.webp',
    description: {
      pt: 'Video Sales Letter completa com ritmo de retenção, B-rolls contextuais e legendagem estratégica.',
      en: 'Full-length Video Sales Letter featuring retention pacing, contextual B-roll, and clear subtitles.',
    },
    role: { pt: 'Edição de VSL & Retenção', en: 'VSL Editing & Retention Pacing' },
    tools: ['Premiere Pro', 'After Effects'],
    directResponse: true,
    featured: true,
    caseStudy: {
      nicheOrOffer: { pt: 'Gestão Empresarial · Infoproduto', en: 'Business Management · Digital Product' },
      deliverable: { pt: 'VSL completa widescreen (04:21)', en: 'Full widescreen VSL (04:21)' },
      objective: {
        pt: 'Sustentar a atenção do espectador ao longo da argumentação e conduzir à apresentação da oferta.',
        en: 'Sustain viewer attention through the argument structure and lead into the offer pitch.',
      },
      editingDecision: {
        pt: 'Alternância de planos com B-rolls contextuais, legendas de ênfase em palavras-chave e marcação rítmica para evitar queda de retenção.',
        en: 'Alternating framing with contextual B-roll, emphasized keyword captions, and rhythmic cuts to prevent drop-off.',
      },
      result: '[INSERIR RESULTADO: views, vendas, ROAS, CTR ou retenção]',
    },
  },
  {
    id: 'vsl-tremidao',
    title: {
      pt: 'VSL Narrativa — Abertura de Tensão & Oferta',
      en: 'Narrative VSL — Tension Hook & Offer',
    },
    clientOrProject: 'Direct Response · VSL',
    category: 'vsl',
    aspect: '16:9',
    duration: '01:36',
    resolution: '1920×1080',
    videoSrc: '/media/vsl/vsl-tremidao.mp4',
    posterSrc: '/media/thumbnails/vsl-tremidao.webp',
    description: {
      pt: 'Construção de tensão narrativa com imagens aéreas, trilha sonora e cortes sincronizados para oferta.',
      en: 'Narrative tension built through aerial footage, score, and synchronized cuts for offer presentation.',
    },
    role: { pt: 'Edição & Sound Design', en: 'Video Editing & Sound Design' },
    tools: ['Premiere Pro'],
    directResponse: true,
    featured: true,
    caseStudy: {
      nicheOrOffer: { pt: 'Direct Response · Vídeo de Vendas', en: 'Direct Response · Sales Video' },
      deliverable: { pt: 'Peça de vendas narrativa (01:36)', en: 'Narrative sales video (01:36)' },
      objective: {
        pt: 'Prender atenção nos primeiros segundos e construir clímax visual até a chamada de oferta.',
        en: 'Hook attention in the opening seconds and build visual momentum toward the offer.',
      },
      editingDecision: {
        pt: 'Gancho visual aéreo sincronizado com trilha crescente e cortes secos para reforçar a virada narrativa.',
        en: 'Aerial visual hook synced to a rising score with tight cuts reinforcing the narrative turn.',
      },
      result: '[INSERIR RESULTADO: views, vendas, ROAS, CTR ou retenção]',
    },
  },
  {
    id: 'vsl-mochileira',
    title: {
      pt: 'VSL — Planejamento e Programação de Viagem',
      en: 'VSL — Travel Planning Offer',
    },
    clientOrProject: 'Direct Response · VSL',
    category: 'vsl',
    aspect: '16:9',
    duration: '01:43',
    resolution: '1920×1080',
    videoSrc: '/media/vsl/vsl-mochileira.mp4',
    posterSrc: '/media/thumbnails/vsl-mochileira.webp',
    description: {
      pt: 'Vídeo de vendas sobre planejamento de viagens com composição top-down, gráficos explicativos e ritmo persuasivo.',
      en: 'Travel planning sales video combining top-down framing, graphic callouts, and persuasive editorial pacing.',
    },
    role: { pt: 'Edição & Motion Graphics', en: 'Editing & Motion Graphics' },
    tools: ['Premiere Pro', 'After Effects'],
    directResponse: true,
    caseStudy: {
      nicheOrOffer: { pt: 'Viagens · Infoproduto Digital', en: 'Travel · Digital Product' },
      deliverable: { pt: 'VSL com motion graphics explicativos (01:43)', en: 'VSL with explainer motion graphics (01:43)' },
      objective: {
        pt: 'Tornar o método de planejamento de viagens visualmente claro e atrativo para conversão.',
        en: 'Make the travel planning method visually clear and compelling for conversion.',
      },
      editingDecision: {
        pt: 'Composição top-down integrada a callouts gráficos em 2D que traduzem cada benefício em leitura rápida.',
        en: 'Top-down framing paired with 2D graphic callouts translating each benefit for instant scanning.',
      },
      result: '[INSERIR RESULTADO: views, vendas, ROAS, CTR ou retenção]',
    },
  },
  {
    id: 'ia-analytics',
    title: {
      pt: 'VSL Vertical — Startup de Dados & IA',
      en: 'Vertical VSL — Data & AI Startup Platform',
    },
    clientOrProject: 'Tecnologia · VSL',
    category: 'vsl',
    aspect: '9:16',
    duration: '02:04',
    resolution: '1080×1920',
    videoSrc: '/media/ai-production/ia-analytics.mp4',
    posterSrc: '/media/thumbnails/ia-analytics.webp',
    description: {
      pt: 'Video Sales Letter vertical desenvolvida para venda de plataforma de tecnologia e analytics, combinando edição dinâmica e visualização de dados.',
      en: 'Vertical Video Sales Letter produced for a tech & analytics startup platform, combining dynamic editing and data visuals.',
    },
    role: { pt: 'Edição de VSL & Motion Graphics', en: 'VSL Editing & Motion Graphics' },
    tools: ['Premiere Pro', 'After Effects'],
    directResponse: true,
    featured: true,
    caseStudy: {
      nicheOrOffer: { pt: 'Tecnologia · Startup de Analytics & IA', en: 'Tech · Analytics & AI Startup' },
      deliverable: { pt: 'VSL vertical 9:16 com motion de dados (02:04)', en: 'Vertical 9:16 VSL with data motion (02:04)' },
      objective: {
        pt: 'Apresentar proposta de valor de uma plataforma de dados em formato mobile-first.',
        en: 'Present the value proposition of a data platform in a mobile-first vertical format.',
      },
      editingDecision: {
        pt: 'Gancho visual dinâmico, inserções gráficas simulando painéis de dados e cortes ágeis pensados para retenção no celular.',
        en: 'Dynamic visual hook, animated data callouts, and agile cuts paced for mobile retention.',
      },
      result: '[INSERIR RESULTADO: views, vendas, ROAS, CTR ou retenção]',
    },
  },
  {
    id: 'plugou-viabilidade',
    title: {
      pt: 'Criativo Vertical 4K — Estudo de Viabilidade',
      en: '4K Vertical Ad — Feasibility Study',
    },
    clientOrProject: 'Plugou',
    category: 'commercial',
    aspect: '9:16',
    duration: '00:27',
    resolution: '2160×3840',
    videoSrc: '/media/commercial/plugou-viabilidade.mp4',
    posterSrc: '/media/thumbnails/plugou-viabilidade.webp',
    description: {
      pt: 'Peça comercial vertical em 4K com grafismos integrados e cortes precisos.',
      en: '4K vertical commercial piece featuring integrated motion callouts and sharp cuts.',
    },
    role: { pt: 'Edição & Motion Graphics', en: 'Editing & Motion Graphics' },
    tools: ['Premiere Pro', 'After Effects'],
    directResponse: true,
    featured: true,
    caseStudy: {
      nicheOrOffer: { pt: 'Plugou · Anúncio Comercial 9:16', en: 'Plugou · 9:16 Commercial Ad' },
      deliverable: { pt: 'Criativo publicitário vertical 4K (00:27)', en: '4K vertical ad creative (00:27)' },
      objective: {
        pt: 'Comunicar proposta técnica de forma direta e atrativa em menos de 30 segundos.',
        en: 'Communicate a technical value proposition clearly in under 30 seconds.',
      },
      editingDecision: {
        pt: 'Abertura imediata com grafismos integrados ao discurso e cortes secos para manter retenção até o CTA.',
        en: 'Immediate hook with speech-synced motion callouts and crisp cuts holding retention through the CTA.',
      },
      result: '[INSERIR RESULTADO: views, vendas, ROAS, CTR ou retenção]',
    },
  },
  {
    id: 'vsl-priscila',
    title: {
      pt: 'VSL Vertical — Oferta Mobile 9:16',
      en: 'Vertical VSL — 9:16 Mobile Offer',
    },
    clientOrProject: 'Direct Response · Reels',
    category: 'vsl',
    aspect: '9:16',
    duration: '00:37',
    resolution: '1080×1920',
    videoSrc: '/media/vsl/vsl-priscila.mp4',
    posterSrc: '/media/thumbnails/vsl-priscila.webp',
    description: {
      pt: 'VSL adaptada para formato vertical 9:16 com foco em retenção imediata.',
      en: 'Vertical 9:16 VSL tailored for immediate mobile retention.',
    },
    role: { pt: 'Edição Vertical & Legendas', en: 'Vertical Editing & Subtitles' },
    tools: ['Premiere Pro'],
    directResponse: true,
    caseStudy: {
      nicheOrOffer: { pt: 'Direct Response · Oferta Mobile 9:16', en: 'Direct Response · 9:16 Mobile Offer' },
      deliverable: { pt: 'VSL vertical para feed e anúncios (00:37)', en: 'Vertical VSL for feed & ads (00:37)' },
      objective: {
        pt: 'Capturar atenção nos primeiros segundos no celular e apresentar a oferta de forma direta.',
        en: 'Capture mobile attention in the opening seconds and deliver the offer concisely.',
      },
      editingDecision: {
        pt: 'Cortes ágeis sem pausas, legendagem dinâmica destacada e enquadramento vertical 9:16 otimizado para tela cheia.',
        en: 'Tight jump cuts, high-contrast dynamic captions, and full-screen 9:16 vertical framing.',
      },
      result: '[INSERIR RESULTADO: views, vendas, ROAS, CTR ou retenção]',
    },
  },

  // === COMMERCIAL & PERFORMANCE ADS ===
  {
    id: 'plugou-recarga-rapida',
    title: { pt: 'Recarga Rápida — Campanha Comercial', en: 'Fast Charging — Commercial Spot' },
    clientOrProject: 'Plugou',
    category: 'commercial',
    aspect: '9:16',
    duration: '00:37',
    resolution: '1080×1920',
    videoSrc: '/media/commercial/plugou-recarga-rapida.mp4',
    posterSrc: '/media/thumbnails/plugou-recarga-rapida.webp',
    description: {
      pt: 'Peça comercial vertical com edição dinâmica, grafismos informativos e foco em retenção.',
      en: 'Vertical commercial piece featuring dynamic editing, informative graphics, and retention pacing.',
    },
    role: { pt: 'Edição & Motion Graphics', en: 'Editing & Motion Graphics' },
    tools: ['Premiere Pro', 'After Effects'],
    featured: true,
  },
  {
    id: 'squeeze-black',
    title: { pt: 'Campanha Promocional Black', en: 'Black Promotional Campaign' },
    clientOrProject: 'Squeeze',
    category: 'commercial',
    aspect: '9:16',
    duration: '00:46',
    resolution: '1080×1920',
    videoSrc: '/media/commercial/squeeze-black.mp4',
    posterSrc: '/media/thumbnails/squeeze-black.webp',
    description: {
      pt: 'Campanha promocional com cortes rítmicos, grafismos de oferta e color grading.',
      en: 'Promotional campaign with rhythmic cuts, offer graphics, and color grading.',
    },
    role: { pt: 'Edição & Motion Graphics', en: 'Editing & Motion Graphics' },
    tools: ['Premiere Pro', 'After Effects'],
    featured: true,
  },
  {
    id: 'squeeze-conceito',
    title: { pt: 'O que torna um Squeeze — Posicionamento', en: 'What Makes a Squeeze — Brand Spot' },
    clientOrProject: 'Squeeze',
    category: 'commercial',
    aspect: '9:16',
    duration: '01:21',
    resolution: '1080×1920',
    videoSrc: '/media/commercial/squeeze-conceito.mp4',
    posterSrc: '/media/thumbnails/squeeze-conceito.webp',
    description: {
      pt: 'Filme comercial de posicionamento de marca com narrativa envolvente.',
      en: 'Brand positioning commercial with engaging audiovisual storytelling.',
    },
    role: { pt: 'Edição & Color Grading', en: 'Editing & Color Grading' },
    tools: ['Premiere Pro'],
  },
  {
    id: 'memecoin-ad',
    title: { pt: 'Campanha Web3 & Cripto — Motion 2D', en: 'Web3 & Crypto Ad — 2D Motion' },
    clientOrProject: 'Tecnologia · Web3',
    category: 'technology',
    aspect: '9:16',
    duration: '00:43',
    resolution: '1080×1920',
    videoSrc: '/media/commercial/memecoin-ad.mp4',
    posterSrc: '/media/thumbnails/memecoin-ad.webp',
    description: {
      pt: 'Anúncio publicitário em inglês unindo estética ilustrada, composição 2D e ritmo comercial para produto digital.',
      en: 'English-language advertising spot blending illustrated visuals, 2D compositing, and commercial pacing for a digital product.',
    },
    role: { pt: 'Motion Design & Edição', en: 'Motion Design & Editing' },
    tools: ['After Effects', 'Premiere Pro'],
    featured: true,
  },

  // === ARTIFICIAL INTELLIGENCE ===
  {
    id: 'avatar-ad-video',
    title: {
      pt: 'Avatar de IA para Propaganda (Foto → Vídeo)',
      en: 'AI Commercial Avatar (Photo → Video)',
    },
    clientOrProject: 'AI Video Production',
    category: 'ai',
    aspect: '9:16',
    duration: '00:14',
    resolution: '1080×1920',
    videoSrc: '/media/ai-demo/avatar-ad-video.mp4',
    posterSrc: '/media/thumbnails/avatar-ad-video.webp',
    description: {
      pt: 'Criação de avatar digital de IA para propaganda vertical 9:16 a partir de uma única fotografia.',
      en: 'AI digital avatar commercial created in vertical 9:16 format from a single reference photograph.',
    },
    role: { pt: 'Criação de Avatar IA & Pós-Produção', en: 'AI Avatar Creation & Post-Production' },
    tools: ['AI Workflow', 'Premiere Pro'],
    featured: true,
  },
  {
    id: 'romulo-ai-clone',
    title: {
      pt: 'Videoaula com Avatar IA + Premiere Pro',
      en: 'Online Lesson with AI Avatar + Premiere Pro',
    },
    clientOrProject: 'AI Video Production',
    category: 'ai',
    aspect: '16:9',
    duration: '01:00',
    resolution: '1920×1080',
    videoSrc: '/media/ai-demo/romulo-ai-clone-avatar.mp4',
    posterSrc: '/media/thumbnails/romulo-ai-clone.webp',
    description: {
      pt: 'Avatar digital e voz clonada sob autorização finalizados com edição manual no Premiere Pro.',
      en: 'Authorized AI digital avatar and voice clone finished with manual Premiere Pro editing.',
    },
    role: { pt: 'Pipeline IA & Pós-Produção', en: 'AI Pipeline & Post-Production' },
    tools: ['AI Workflow', 'Premiere Pro'],
    featured: true,
  },

  // === COURSES & EDUCATION ===
  {
    id: 'aula-com-slides',
    title: { pt: 'Aula Online — Composição com Slides', en: 'Online Lesson — Slide Compositing' },
    clientOrProject: 'Hotmart & Kiwify',
    category: 'courses',
    aspect: '16:9',
    duration: '00:22',
    resolution: '1920×1080',
    videoSrc: '/media/courses/aula-com-slides.mp4',
    posterSrc: '/media/thumbnails/aula-com-slides.webp',
    description: {
      pt: 'Trecho de aula online com integração de slides, ritmo didático limpo e tratamento de áudio.',
      en: 'Online course lesson excerpt featuring integrated slide compositing, clean pacing, and audio treatment.',
    },
    role: { pt: 'Edição Educacional & Pós-Produção', en: 'Educational Editing & Post-Production' },
    tools: ['Premiere Pro', 'After Effects'],
    featured: true,
  },
  {
    id: 'aula-curso-online',
    title: { pt: 'Aula Online — Edição Didática & Ritmo', en: 'Online Lesson — Instructional Edit' },
    clientOrProject: 'Hotmart & Kiwify',
    category: 'courses',
    aspect: '16:9',
    duration: '00:47',
    resolution: '1920×1080',
    videoSrc: '/media/courses/aula-curso-online.mp4',
    posterSrc: '/media/thumbnails/aula-curso-online.webp',
    description: {
      pt: 'Trecho de aula gravada para curso online com cortes precisos, clareza visual e acabamento profissional.',
      en: 'Recorded online course lesson excerpt edited with sharp cuts, visual clarity, and studio finishing.',
    },
    role: { pt: 'Edição Educacional', en: 'Educational Editing' },
    tools: ['Premiere Pro'],
    featured: true,
  },
  {
    id: 'exemplo-aula',
    title: { pt: 'Aula Online — Motion Educacional', en: 'Online Lesson — Educational Motion' },
    clientOrProject: 'Hotmart & Kiwify',
    category: 'courses',
    aspect: '16:9',
    duration: '02:41',
    resolution: '1920×1080',
    videoSrc: '/media/vsl/exemplo-aula.mp4',
    posterSrc: '/media/thumbnails/exemplo-aula.webp',
    description: {
      pt: 'Edição de aula online com animações explicativas para clareza didática e retenção.',
      en: 'Online course lesson edited with instructional animations for clarity and retention.',
    },
    role: { pt: 'Edição Educacional & Motion 2D', en: 'Educational Editing & 2D Motion' },
    tools: ['Premiere Pro', 'After Effects'],
    featured: true,
  },
  {
    id: 'curso-gestao',
    title: {
      pt: 'Divulgação — Curso Gestão em Sustentabilidade (ESG)',
      en: 'Promo Ad — ESG Sustainability Course',
    },
    clientOrProject: 'Publicidade · Educação',
    category: 'commercial',
    aspect: '16:9',
    duration: '00:30',
    resolution: '1920×1080',
    videoSrc: '/media/courses/curso-gestao.mp4',
    posterSrc: '/media/thumbnails/curso-gestao.webp',
    description: {
      pt: 'Peça publicitária em motion graphics para divulgação de curso e matrículas.',
      en: 'Promotional motion graphics spot created to advertise course enrollment.',
    },
    role: { pt: 'Motion Graphics & Edição', en: 'Motion Graphics & Editing' },
    tools: ['Premiere Pro', 'After Effects'],
  },
  {
    id: 'masterclass-gestao',
    title: {
      pt: 'Divulgação — Masterclass Energia Solar Fotovoltaica',
      en: 'Promo Ad — Solar Energy Masterclass',
    },
    clientOrProject: 'Publicidade · Curso Presencial',
    category: 'commercial',
    aspect: '16:9',
    duration: '00:30',
    resolution: '1920×1080',
    videoSrc: '/media/courses/masterclass-gestao.mp4',
    posterSrc: '/media/thumbnails/masterclass-gestao.webp',
    description: {
      pt: 'Propaganda promocional para divulgação de masterclass e curso presencial.',
      en: 'Promotional commercial advertising an in-person masterclass and course.',
    },
    role: { pt: 'Edição & Motion 2D', en: 'Editing & 2D Motion' },
    tools: ['Premiere Pro', 'After Effects'],
  },
  {
    id: 'professor-redacao',
    title: { pt: 'Aula de Redação — Edição Didática', en: 'Writing Lesson — Instructional Edit' },
    clientOrProject: 'Educação Online',
    category: 'courses',
    aspect: '16:9',
    duration: '00:53',
    resolution: '1920×1080',
    videoSrc: '/media/courses/professor-redacao.mp4',
    posterSrc: '/media/thumbnails/professor-redacao.webp',
    description: {
      pt: 'Edição didática com inserções de texto e ritmo voltado ao aprendizado.',
      en: 'Instructional edit with on-screen typography structured for student retention.',
    },
    role: { pt: 'Edição Educacional', en: 'Educational Editing' },
    tools: ['Premiere Pro'],
  },
  {
    id: 'intro-desilson',
    title: { pt: 'Vinheta de Abertura — Canal Digital', en: 'Opening Bumper — Digital Channel' },
    clientOrProject: 'Identidade de Canal / Curso',
    category: 'courses',
    aspect: '16:9',
    duration: '00:11',
    resolution: '1920×1080',
    videoSrc: '/media/courses/intro-desilson.mp4',
    posterSrc: '/media/thumbnails/intro-desilson.webp',
    description: {
      pt: 'Vinheta de abertura com acabamento sonoro e identidade visual dedicada.',
      en: 'Opening bumper with dedicated visual identity and sound design.',
    },
    role: { pt: 'Motion Design & Sound Design', en: 'Motion Design & Sound Design' },
    tools: ['After Effects', 'Premiere Pro'],
  },
  {
    id: 'intro-marcelo-vtech',
    title: { pt: 'Vinheta Tecnológica — Abertura Animada', en: 'Tech Animated Intro Bumper' },
    clientOrProject: 'Identidade de Canal',
    category: 'courses',
    aspect: '16:9',
    duration: '00:11',
    resolution: '1920×1080',
    videoSrc: '/media/courses/intro-marcelo-vtech.mp4',
    posterSrc: '/media/thumbnails/intro-marcelo-vtech.webp',
    description: {
      pt: 'Abertura tecnológica animada com sonorização sincronizada.',
      en: 'Tech-themed animated intro with synchronized sound design.',
    },
    role: { pt: 'Motion Design', en: 'Motion Design' },
    tools: ['After Effects'],
  },

  // === MOTION DESIGN ===
  {
    id: 'intro-cafe-prosa',
    title: { pt: 'Café e Prosa — Colagem Animada 2D', en: 'Café e Prosa — 2D Animated Collage' },
    clientOrProject: 'Café e Prosa Podcast',
    category: 'motion',
    aspect: '9:11',
    duration: '00:23',
    resolution: '1080×1320',
    videoSrc: '/media/motion-design/intro-cafe-prosa.mp4',
    posterSrc: '/media/thumbnails/intro-cafe-prosa.webp',
    description: {
      pt: 'Abertura estilizada em colagem 2D, textura analógica e animação quadro a quadro.',
      en: 'Stylized 2D collage opening with analog texture and frame-by-frame animation feel.',
    },
    role: { pt: 'Direção de Arte & Animação 2D', en: 'Art Direction & 2D Animation' },
    tools: ['After Effects', 'Photoshop'],
    featured: true,
  },
  {
    id: 'icasa-institucional',
    title: { pt: 'Icasa Institucional — Tipografia Cinética', en: 'Icasa Institutional — Kinetic Typography' },
    clientOrProject: 'Icasa',
    category: 'motion',
    aspect: '16:9',
    duration: '00:30',
    resolution: '1920×1080',
    videoSrc: '/media/motion-design/icasa-institucional.mp4',
    posterSrc: '/media/thumbnails/icasa-institucional.webp',
    description: {
      pt: 'Composição em Motion Design com tipografia cinética expressiva e ambientação cromática.',
      en: 'Motion Design piece featuring bold kinetic typography and color compositing.',
    },
    role: { pt: 'Motion Design & Composição', en: 'Motion Design & Compositing' },
    tools: ['After Effects'],
    featured: true,
  },
  {
    id: 'animacao-colegio',
    title: { pt: 'Animação Gráfica Institucional', en: 'Institutional Motion Graphics' },
    clientOrProject: 'Campanha Escolar',
    category: 'motion',
    aspect: '1:1',
    duration: '00:19',
    resolution: '1080×1080',
    videoSrc: '/media/motion-design/animacao-colegio.mp4',
    posterSrc: '/media/thumbnails/animacao-colegio.webp',
    description: {
      pt: 'Peça quadrada de motion graphics com transições geométricas limpas.',
      en: 'Square motion graphics piece featuring crisp geometric transitions.',
    },
    role: { pt: 'Motion Design & Animação', en: 'Motion Design & Animation' },
    tools: ['After Effects'],
  },
  {
    id: 'animacao-turismo',
    title: { pt: 'Animação 2D — Turismo Ilustrado', en: '2D Animation — Illustrated Tourism' },
    clientOrProject: 'Motion Graphics 2D',
    category: 'motion',
    aspect: '16:9',
    duration: '00:26',
    resolution: '1920×1080',
    videoSrc: '/media/motion-design/animacao-turismo.mp4',
    posterSrc: '/media/thumbnails/animacao-turismo.webp',
    description: {
      pt: 'Animação 2D temática de turismo com elementos ilustrados em movimento.',
      en: 'Tourism-themed 2D animation bringing illustrated visual assets to life.',
    },
    role: { pt: 'Motion Design 2D', en: '2D Motion Design' },
    tools: ['After Effects', 'Illustrator'],
  },
  {
    id: 'vinhetas-2025',
    title: { pt: 'Compilado de Vinhetas & Pacotes Gráficos', en: 'Animated Bumpers & Graphics Reel' },
    clientOrProject: 'Motion & Identidade',
    category: 'motion',
    aspect: '16:9',
    duration: '03:41',
    resolution: '1920×1080',
    videoSrc: '/media/motion-design/vinhetas-2025.mp4',
    posterSrc: '/media/thumbnails/vinhetas-2025.webp',
    description: {
      pt: 'Compilado de vinhetas animadas, transições e pacotes gráficos.',
      en: 'Compilation of animated bumpers, transitions, and broadcast graphic packages.',
    },
    role: { pt: 'Motion Design & VFX', en: 'Motion Design & VFX' },
    tools: ['After Effects'],
  },

  // === YOUTUBE ===
  {
    id: 'travel-kotor',
    title: { pt: 'Kotor — Montenegro (Intro + Episódio)', en: 'Kotor — Montenegro (Intro + Episode)' },
    clientOrProject: 'O Mundo por Outros Olhos',
    category: 'youtube',
    aspect: '16:9',
    duration: '01:16',
    resolution: '1920×1080',
    videoSrc: '/media/youtube/kotor.mp4',
    posterSrc: '/media/thumbnails/travel-kotor.webp',
    description: {
      pt: 'Episódio com introdução animada autoral do canal, organização narrativa e ritmo cinematográfico de viagem.',
      en: 'Episode featuring the custom animated channel intro, narrative structuring, and cinematic travel pacing.',
    },
    role: { pt: 'Intro Animada, Edição & Identidade', en: 'Animated Intro, Editing & Visual Identity' },
    tools: ['Premiere Pro', 'After Effects'],
    featured: true,
  },
  {
    id: 'travel-efeso',
    title: { pt: 'Éfeso — Turquia (Série de Viagem)', en: 'Ephesus — Turkey (Travel Series)' },
    clientOrProject: 'O Mundo por Outros Olhos',
    category: 'youtube',
    aspect: '16:9',
    duration: '00:47',
    resolution: '1920×1080',
    videoSrc: '/media/youtube/efeso.mp4',
    posterSrc: '/media/thumbnails/travel-efeso.webp',
    description: {
      pt: 'Montagem documental e ritmo visual contínuo destacando arquitetura histórica e ambientação sonora.',
      en: 'Documentary-style travel edit highlighting historic architecture and immersive soundscape.',
    },
    role: { pt: 'Edição, Montagem & Color', en: 'Editing, Assembly & Color Grading' },
    tools: ['Premiere Pro', 'After Effects'],
    featured: true,
  },
  {
    id: 'ribeirao-preto',
    title: { pt: 'Ribeirão Preto — Cobertura de Aviação', en: 'Ribeirão Preto — Aviation Coverage' },
    clientOrProject: 'Nas Asas de um Sonho · YouTube',
    category: 'youtube',
    aspect: '16:9',
    duration: '02:00',
    resolution: '1920×1080',
    videoSrc: '/media/courses/ribeirao-preto.mp4',
    posterSrc: '/media/thumbnails/ribeirao-preto.webp',
    description: {
      pt: 'Edição para canal de aviação no YouTube com ritmo fluido e cobertura documental.',
      en: 'Aviation YouTube channel episode edited with smooth documentary pacing.',
    },
    role: { pt: 'Edição & Finalização', en: 'Editing & Finishing' },
    tools: ['Premiere Pro'],
  },
  {
    id: 'video-yt-dia04',
    title: { pt: 'Episódio YouTube — Aviação', en: 'YouTube Episode — Aviation' },
    clientOrProject: 'Nas Asas de um Sonho · YouTube',
    category: 'youtube',
    aspect: '16:9',
    duration: '02:00',
    resolution: '1920×1080',
    videoSrc: '/media/courses/video-yt-dia04.mp4',
    posterSrc: '/media/thumbnails/video-yt-dia04.webp',
    description: {
      pt: 'Edição estruturada para canal de YouTube com ritmo dinâmico e inserções visuais.',
      en: 'Structured YouTube channel edit featuring dynamic pacing and visual callouts.',
    },
    role: { pt: 'Edição de Vídeo', en: 'Video Editing' },
    tools: ['Premiere Pro'],
  },
  {
    id: 'zdungeon-masters',
    title: { pt: 'Dungeon Masters — Orc na Casa', en: 'Dungeon Masters — Orc in the House' },
    clientOrProject: 'YouTube Entretenimento',
    category: 'youtube',
    aspect: '16:9',
    duration: '00:48',
    resolution: '1920×1080',
    videoSrc: '/media/youtube/zdungeon-masters.mp4',
    posterSrc: '/media/thumbnails/zdungeon-masters.webp',
    description: {
      pt: 'Edição para YouTube com humor visual, efeitos sonoros e ritmo dinâmico.',
      en: 'YouTube edit driven by visual comedy, sound effects, and dynamic pacing.',
    },
    role: { pt: 'Edição & Sound Design', en: 'Editing & Sound Design' },
    tools: ['Premiere Pro'],
  },

  // === GASTRONOMY ===
  {
    id: 'trattoria-camillis',
    title: { pt: 'Trattoria di Camillis — Filme Gastronômico', en: 'Trattoria di Camillis — Culinary Spot' },
    clientOrProject: 'Trattoria di Camillis',
    category: 'gastronomy',
    aspect: '9:16',
    duration: '00:25',
    resolution: '1080×1920',
    videoSrc: '/media/gastronomy/trattoria-camillis.mp4',
    posterSrc: '/media/thumbnails/trattoria-camillis.webp',
    description: {
      pt: 'Direção de ritmo, sound design gastronômico e color grading contrastado.',
      en: 'Pacing, sensory food sound design, and high-contrast color grading.',
    },
    role: { pt: 'Edição, Color & Sound Design', en: 'Editing, Color & Sound Design' },
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    featured: true,
  },
  {
    id: 'panda-origem',
    title: { pt: 'A Origem — Storytelling & Tipografia', en: 'The Origin — Brand Storytelling' },
    clientOrProject: 'Panda Burguer',
    category: 'gastronomy',
    aspect: '9:16',
    duration: '00:35',
    resolution: '1080×1920',
    videoSrc: '/media/gastronomy/panda-origem.mp4',
    posterSrc: '/media/thumbnails/panda-origem.webp',
    description: {
      pt: 'Narrativa de marca com tipografia cinética expressiva para hamburgueria artesanal.',
      en: 'Brand storytelling with bold kinetic typography for an artisanal burger house.',
    },
    role: { pt: 'Edição & Tipografia Cinética', en: 'Editing & Kinetic Typography' },
    tools: ['Premiere Pro', 'After Effects'],
    featured: true,
  },
  {
    id: 'gabriel-restaurante',
    title: { pt: 'Matilha — Bastidores do Sucesso Gastronômico', en: 'Matilha — Inside Restaurant Success' },
    clientOrProject: 'Projeto Matilha',
    category: 'gastronomy',
    aspect: '9:16',
    duration: '03:22',
    resolution: '1080×1920',
    videoSrc: '/media/gastronomy/gabriel-restaurante.mp4',
    posterSrc: '/media/thumbnails/gabriel-restaurante.webp',
    description: {
      pt: 'Projeto Matilha: série audiovisual investigando restaurantes de destaque e os bastidores do que os levou ao sucesso.',
      en: 'Project Matilha: audiovisual series exploring standout restaurants and the key factors behind their success.',
    },
    role: { pt: 'Edição, Storytelling & Color', en: 'Editing, Storytelling & Color' },
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    featured: true,
  },
  {
    id: 'prediletto',
    title: { pt: 'Vídeo Gastronômico — Prediletto', en: 'Culinary Showcase — Prediletto' },
    clientOrProject: 'Prediletto',
    category: 'gastronomy',
    aspect: '9:16',
    duration: '01:07',
    resolution: '1080×1920',
    videoSrc: '/media/gastronomy/prediletto.mp4',
    posterSrc: '/media/thumbnails/prediletto.webp',
    description: {
      pt: 'Conteúdo gastronômico vertical valorizando ambiente e apresentação culinária.',
      en: 'Vertical culinary video highlighting atmosphere and plating.',
    },
    role: { pt: 'Edição & Color Grading', en: 'Editing & Color Grading' },
    tools: ['Premiere Pro'],
  },
  {
    id: 'trattoria-chef',
    title: { pt: 'Sugestão do Chef', en: "Chef's Suggestion" },
    clientOrProject: 'Trattoria di Camillis',
    category: 'gastronomy',
    aspect: '9:16',
    duration: '00:23',
    resolution: '1080×1920',
    videoSrc: '/media/gastronomy/trattoria-chef.mp4',
    posterSrc: '/media/thumbnails/trattoria-chef.webp',
    description: {
      pt: 'Apresentação editorial de prato com cadência elegante e acabamento cinematográfico.',
      en: 'Editorial dish showcase with refined pacing and cinematic color finish.',
    },
    role: { pt: 'Edição & Color Grading', en: 'Editing & Color Grading' },
    tools: ['Premiere Pro'],
  },
  {
    id: 'panda-black-friday',
    title: { pt: 'Campanha Black Friday — Hamburgueria', en: 'Black Friday Campaign — Burger House' },
    clientOrProject: 'Panda Burguer',
    category: 'gastronomy',
    aspect: '9:16',
    duration: '00:28',
    resolution: '1080×1920',
    videoSrc: '/media/gastronomy/panda-black-friday.mp4',
    posterSrc: '/media/thumbnails/panda-black-friday.webp',
    description: {
      pt: 'Campanha promocional dinâmica com foco em apelo visual e urgência.',
      en: 'Dynamic promotional spot built for visual appetite appeal and urgency.',
    },
    role: { pt: 'Edição & Motion Graphics', en: 'Editing & Motion Graphics' },
    tools: ['Premiere Pro', 'After Effects'],
  },
  {
    id: 'squeeze-milkshake',
    title: { pt: 'Montagem Sensorial — Milkshake', en: 'Sensory Product Edit — Milkshake' },
    clientOrProject: 'Squeeze',
    category: 'gastronomy',
    aspect: '9:16',
    duration: '00:24',
    resolution: '1080×1920',
    videoSrc: '/media/gastronomy/squeeze-milkshake.mp4',
    posterSrc: '/media/thumbnails/squeeze-milkshake.webp',
    description: {
      pt: 'Edição sensorial de produto focada em textura, velocidade e cor.',
      en: 'Sensory product edit emphasizing texture, speed ramping, and color.',
    },
    role: { pt: 'Edição & Color Grading', en: 'Editing & Color Grading' },
    tools: ['Premiere Pro'],
  },
  {
    id: 'eleve-sabores',
    title: { pt: 'Mais de 50 Sabores — Cardápio Promocional', en: 'Over 50 Flavors — Menu Promo' },
    clientOrProject: 'Eleve Pizzaria',
    category: 'gastronomy',
    aspect: '9:16',
    duration: '00:29',
    resolution: '1080×1920',
    videoSrc: '/media/gastronomy/eleve-sabores.mp4',
    posterSrc: '/media/thumbnails/eleve-sabores.webp',
    description: {
      pt: 'Vídeo promocional de cardápio com cortes ágeis e inserções gráficas.',
      en: 'Promotional menu video with crisp cuts and graphic callouts.',
    },
    role: { pt: 'Edição & Finalização', en: 'Editing & Finishing' },
    tools: ['Premiere Pro'],
  },

  // === SOCIAL MEDIA (REELS IN VOLUME) ===
  {
    id: 'reels-dinamico-social',
    title: { pt: 'Reels Dinâmico — Conteúdo Vertical', en: 'Dynamic Vertical Reel — Social Media' },
    clientOrProject: 'Social Media',
    category: 'social',
    aspect: '9:16',
    duration: '00:29',
    resolution: '1080×1920',
    videoSrc: '/media/social/reels-dinamico-social.mp4',
    posterSrc: '/media/thumbnails/reels-dinamico-social.webp',
    description: {
      pt: 'Edição vertical ágil para redes sociais com cortes precisos, ritmo de retenção e acabamento limpo.',
      en: 'Agile vertical social media edit with sharp cuts, retention pacing, and clean finishing.',
    },
    role: { pt: 'Edição & Pós-Produção', en: 'Editing & Post-Production' },
    tools: ['Premiere Pro', 'After Effects'],
    featured: true,
  },
  {
    id: 'squeeze-criancas',
    title: { pt: 'Entrevista com as Crianças', en: 'Kids Interview Reel' },
    clientOrProject: 'Squeeze',
    category: 'social',
    aspect: '9:16',
    duration: '01:15',
    resolution: '1080×1920',
    videoSrc: '/media/social/squeeze-criancas.mp4',
    posterSrc: '/media/thumbnails/squeeze-criancas.webp',
    description: {
      pt: 'Edição espontânea com timing leve e efeitos sonoros pontuais.',
      en: 'Spontaneous interview edit with playful comedic timing and subtle SFX.',
    },
    role: { pt: 'Edição & Sound Design', en: 'Editing & Sound Design' },
    tools: ['Premiere Pro'],
    featured: true,
  },
  {
    id: 'philipeia-felicidades',
    title: { pt: 'Pequenas Felicidades', en: 'Small Joys — Narrative Reel' },
    clientOrProject: 'Philipéia',
    category: 'social',
    aspect: '9:16',
    duration: '01:04',
    resolution: '1080×1920',
    videoSrc: '/media/social/philipeia-felicidades.mp4',
    posterSrc: '/media/thumbnails/philipeia-felicidades.webp',
    description: {
      pt: 'Conteúdo narrativo para redes sociais com montagem sensível e fluida.',
      en: 'Narrative social media piece edited with sensitivity and flow.',
    },
    role: { pt: 'Edição & Storytelling', en: 'Editing & Storytelling' },
    tools: ['Premiere Pro'],
    featured: true,
  },
  {
    id: 'plugou-3-lugares',
    title: { pt: '3 Lugares — Reels Informativo', en: '3 Places — Informative Reel' },
    clientOrProject: 'Plugou',
    category: 'social',
    aspect: '9:16',
    duration: '01:20',
    resolution: '1080×1920',
    videoSrc: '/media/social/plugou-3-lugares.mp4',
    posterSrc: '/media/thumbnails/plugou-3-lugares.webp',
    description: {
      pt: 'Reels informativo com identidade gráfica estruturada para redes sociais.',
      en: 'Informative Reel with structured graphic identity for social media.',
    },
    role: { pt: 'Edição & Grafismos', en: 'Editing & Graphics' },
    tools: ['Premiere Pro', 'After Effects'],
  },
  {
    id: 'philipeia-apoio',
    title: { pt: 'Grupo de Apoio', en: 'Support Group — Social Reel' },
    clientOrProject: 'Philipéia',
    category: 'social',
    aspect: '9:16',
    duration: '00:38',
    resolution: '1080×1920',
    videoSrc: '/media/social/philipeia-apoio.mp4',
    posterSrc: '/media/thumbnails/philipeia-apoio.webp',
    description: {
      pt: 'Peça vertical de comunicação com ritmo limpo e legendagem integrada.',
      en: 'Vertical communication piece with clean pacing and integrated captions.',
    },
    role: { pt: 'Edição & Pós-Produção', en: 'Editing & Post-Production' },
    tools: ['Premiere Pro'],
  },
  {
    id: 'allan-03',
    title: { pt: 'Conteúdo Dinâmico — Retenção Social', en: 'Dynamic Short-Form — Social Retention' },
    clientOrProject: 'Social Media',
    category: 'social',
    aspect: '9:16',
    duration: '00:43',
    resolution: '1080×1920',
    videoSrc: '/media/social/allan-03.mp4',
    posterSrc: '/media/thumbnails/allan-03.webp',
    description: {
      pt: 'Vídeo curto com cortes ágeis e retenção visual para redes sociais.',
      en: 'Short-form social video built with agile cuts and visual retention.',
    },
    role: { pt: 'Edição & Legendas', en: 'Editing & Captions' },
    tools: ['Premiere Pro'],
  },

  // === INSTITUTIONAL & TV-DOOR ===
  {
    id: 'mar-e-sol',
    title: { pt: 'Culminância Literária — Cobertura Institucional', en: 'Literary Fair — Institutional Coverage' },
    clientOrProject: 'Colégio Mar e Sol',
    category: 'institutional',
    aspect: '16:9',
    duration: '01:15',
    resolution: '1920×1080',
    videoSrc: '/media/institutional/mar-e-sol.mp4',
    posterSrc: '/media/thumbnails/mar-e-sol.webp',
    description: {
      pt: 'Cobertura institucional de evento educacional com color grading equilibrado.',
      en: 'Institutional coverage of an educational event with balanced color grading.',
    },
    role: { pt: 'Edição & Finalização', en: 'Editing & Finishing' },
    tools: ['Premiere Pro'],
    featured: true,
  },
  {
    id: 'medimagem-novembro',
    title: { pt: 'TV-Door — Novembro Azul', en: 'Digital Signage — Blue November' },
    clientOrProject: 'Medimagem',
    category: 'institutional',
    aspect: '16:9',
    duration: '00:30',
    resolution: '1920×1080',
    videoSrc: '/media/billboard/medimagem-novembro-azul.mp4',
    posterSrc: '/media/thumbnails/medimagem-novembro.webp',
    description: {
      pt: 'Comunicação visual animada para telões e TV-Door corporativo.',
      en: 'Animated visual communication designed for digital signage and corporate TV-Door.',
    },
    role: { pt: 'Motion Design & Edição', en: 'Motion Design & Editing' },
    tools: ['After Effects'],
  },
  {
    id: 'medimagem-sao-joao',
    title: { pt: 'TV-Door — São João', en: 'Digital Signage — São João' },
    clientOrProject: 'Medimagem',
    category: 'institutional',
    aspect: '16:9',
    duration: '00:30',
    resolution: '1920×1080',
    videoSrc: '/media/billboard/medimagem-sao-joao.mp4',
    posterSrc: '/media/thumbnails/medimagem-sao-joao.webp',
    description: {
      pt: 'Peça sazonal em motion graphics para painéis digitais.',
      en: 'Seasonal motion graphics spot created for digital display panels.',
    },
    role: { pt: 'Motion Design', en: 'Motion Design' },
    tools: ['After Effects'],
  },
  {
    id: 'medimagem-equipamentos',
    title: { pt: 'TV-Door — Tecnologia Diagnóstica', en: 'Digital Signage — Diagnostic Tech' },
    clientOrProject: 'Medimagem',
    category: 'institutional',
    aspect: '16:9',
    duration: '00:30',
    resolution: '1920×1080',
    videoSrc: '/media/billboard/medimagem-equipamentos.mp4',
    posterSrc: '/media/thumbnails/medimagem-equipamentos.webp',
    description: {
      pt: 'Apresentação institucional de tecnologia diagnóstica para TV-Door.',
      en: 'Institutional showcase of diagnostic technology for digital signage.',
    },
    role: { pt: 'Motion Design & Edição', en: 'Motion Design & Editing' },
    tools: ['After Effects', 'Premiere Pro'],
  },
  {
    id: 'medimagem-mulheres',
    title: { pt: 'TV-Door — Encontro de Mulheres', en: "Digital Signage — Women's Event" },
    clientOrProject: 'Medimagem',
    category: 'institutional',
    aspect: '16:9',
    duration: '00:15',
    resolution: '1920×1080',
    videoSrc: '/media/billboard/medimagem-mulheres.mp4',
    posterSrc: '/media/thumbnails/medimagem-mulheres.webp',
    description: {
      pt: 'Peça institucional para painel digital e comunicação interna.',
      en: 'Institutional digital signage piece for corporate communication.',
    },
    role: { pt: 'Motion Design', en: 'Motion Design' },
    tools: ['After Effects'],
  },
  {
    id: 'medimagem-natal',
    title: { pt: 'TV-Door — Campanha de Natal', en: 'Digital Signage — Holiday Campaign' },
    clientOrProject: 'Medimagem',
    category: 'institutional',
    aspect: '16:9',
    duration: '00:15',
    resolution: '1920×1080',
    videoSrc: '/media/billboard/medimagem-natal.mp4',
    posterSrc: '/media/thumbnails/medimagem-natal.webp',
    description: {
      pt: 'Animação institucional comemorativa para painéis de alta visibilidade.',
      en: 'Holiday institutional animation for high-visibility digital displays.',
    },
    role: { pt: 'Motion Design', en: 'Motion Design' },
    tools: ['After Effects'],
  },
  {
    id: 'medimagem-julho',
    title: { pt: 'TV-Door — Campanha Julho', en: 'Digital Signage — July Campaign' },
    clientOrProject: 'Medimagem',
    category: 'institutional',
    aspect: '16:9',
    duration: '00:30',
    resolution: '1920×1080',
    videoSrc: '/media/billboard/medimagem-julho.mp4',
    posterSrc: '/media/thumbnails/medimagem-julho.webp',
    description: {
      pt: 'Comunicação institucional animada para rede de clínicas.',
      en: 'Animated institutional messaging for a medical clinic network.',
    },
    role: { pt: 'Motion Design', en: 'Motion Design' },
    tools: ['After Effects'],
  },
  {
    id: 'medimagem-maio',
    title: { pt: 'TV-Door — Campanha Maio', en: 'Digital Signage — May Campaign' },
    clientOrProject: 'Medimagem',
    category: 'institutional',
    aspect: '16:9',
    duration: '00:30',
    resolution: '1920×1080',
    videoSrc: '/media/billboard/medimagem-maio.mp4',
    posterSrc: '/media/thumbnails/medimagem-maio.webp',
    description: {
      pt: 'Peça em motion 2D para exibição contínua em TV-Door.',
      en: '2D motion graphics piece for continuous TV-Door display.',
    },
    role: { pt: 'Motion Design', en: 'Motion Design' },
    tools: ['After Effects'],
  },
  {
    id: 'medimagem-centro',
    title: { pt: 'TV-Door — Unidade Centro', en: 'Digital Signage — Central Unit' },
    clientOrProject: 'Medimagem',
    category: 'institutional',
    aspect: '16:9',
    duration: '00:15',
    resolution: '1920×1080',
    videoSrc: '/media/billboard/medimagem-centro.mp4',
    posterSrc: '/media/thumbnails/medimagem-centro.webp',
    description: {
      pt: 'Vídeo institucional apresentando a unidade central.',
      en: 'Institutional video introducing the central clinic location.',
    },
    role: { pt: 'Motion Design & Edição', en: 'Motion Design & Editing' },
    tools: ['After Effects'],
  },

  // === SPORTS ===
  {
    id: 'royal-bets-bruno',
    title: { pt: 'Royal Bets — Campanha Bruno Blindado', en: 'Royal Bets — Bruno Blindado Campaign' },
    clientOrProject: 'Royal Bets',
    category: 'sports',
    aspect: '16:9',
    duration: '00:36',
    resolution: '1920×1080',
    videoSrc: '/media/commercial/royal-bets-bruno-blindado.mp4',
    posterSrc: '/media/thumbnails/royal-bets-bruno.webp',
    description: {
      pt: 'Campanha publicitária esportiva com motion graphics 2D e ritmo de alto impacto.',
      en: 'Sports advertising campaign with 2D motion graphics and high-impact pacing.',
    },
    role: { pt: 'Edição & Motion Graphics 2D', en: 'Editing & 2D Motion Graphics' },
    tools: ['Premiere Pro', 'After Effects'],
    featured: true,
  },
  {
    id: 'royal-bets-parana',
    title: { pt: 'Royal Bets & Paraná Clube', en: 'Royal Bets & Paraná Clube Sponsorship' },
    clientOrProject: 'Royal Bets',
    category: 'sports',
    aspect: '16:9',
    duration: '01:00',
    resolution: '1920×1080',
    videoSrc: '/media/commercial/royal-bets-parana-clube.mp4',
    posterSrc: '/media/thumbnails/royal-bets-parana.webp',
    description: {
      pt: 'Peça comercial de patrocínio esportivo combinando edição rítmica e grafismos.',
      en: 'Sports sponsorship commercial combining rhythmic editing and motion graphics.',
    },
    role: { pt: 'Edição & Motion Design', en: 'Editing & Motion Design' },
    tools: ['Premiere Pro', 'After Effects'],
  },
  {
    id: 'propaganda-esporte',
    title: { pt: 'Propaganda Esportiva — Painel Widescreen', en: 'Sports Commercial — Widescreen Display' },
    clientOrProject: 'Campanha Esportiva',
    category: 'sports',
    aspect: '16:9',
    duration: '00:15',
    resolution: '1920×1080',
    videoSrc: '/media/billboard/propaganda-esporte.mp4',
    posterSrc: '/media/thumbnails/propaganda-esporte.webp',
    description: {
      pt: 'Peça comercial widescreen para exibição em tela e campanha publicitária.',
      en: 'Widescreen commercial spot crafted for screen display and ad campaigns.',
    },
    role: { pt: 'Motion Design & Edição', en: 'Motion Design & Editing' },
    tools: ['After Effects', 'Premiere Pro'],
  },

  // === ORIGINAL PROJECTS (ANIKO) ===
  {
    id: 'aniko-apresentacao',
    title: { pt: 'ANIKO — Apresentação do Projeto Autoral', en: 'ANIKO — Original Project Intro' },
    clientOrProject: 'ANIKO (Projeto Autoral)',
    category: 'original',
    aspect: '9:16',
    duration: '01:15',
    resolution: '1080×1920',
    videoSrc: '/media/aniko/aniko-apresentacao.mp4',
    posterSrc: '/media/thumbnails/aniko-apresentacao.webp',
    description: {
      pt: 'Apresentação do universo educativo ANIKO criado por Henrique Neto.',
      en: 'Introduction to the ANIKO educational animation universe created by Henrique Neto.',
    },
    role: { pt: 'Criação Autoral, Roteiro & Animação', en: 'Original Creator, Script & Animation' },
    tools: ['After Effects', 'Premiere Pro'],
  },
];

export interface AnikoEpisode {
  id: string;
  title: LocalizedText;
  theme: LocalizedText;
  duration: string;
  videoSrc: string;
  posterSrc: string;
}

export const ANIKO_EPISODES: AnikoEpisode[] = [
  {
    id: 'aniko-apresentacao',
    title: { pt: 'Apresentação do Universo ANIKO', en: 'Introducing the ANIKO Universe' },
    theme: { pt: 'Propósito Educativo', en: 'Educational Purpose' },
    duration: '01:15',
    videoSrc: '/media/aniko/aniko-apresentacao.mp4',
    posterSrc: '/media/thumbnails/aniko-apresentacao.webp',
  },
  {
    id: 'aniko-escovar-dentes',
    title: { pt: 'Importância de Escovar os Dentes', en: 'Brushing Teeth Routine' },
    theme: { pt: 'Higiene & Autonomia', en: 'Hygiene & Autonomy' },
    duration: '00:50',
    videoSrc: '/media/aniko/aniko-escovar-dentes.mp4',
    posterSrc: '/media/thumbnails/aniko-escovar-dentes.webp',
  },
  {
    id: 'aniko-dentista',
    title: { pt: 'Ida ao Dentista sem Medo', en: 'Visiting the Dentist' },
    theme: { pt: 'Regulação Emocional', en: 'Emotional Regulation' },
    duration: '00:44',
    videoSrc: '/media/aniko/aniko-dentista.mp4',
    posterSrc: '/media/thumbnails/aniko-dentista.webp',
  },
  {
    id: 'aniko-ben10',
    title: { pt: 'Exame de Sangue — Coragem', en: 'Blood Test — Building Courage' },
    theme: { pt: 'Apoio Neurodivergente', en: 'Neurodivergent Support' },
    duration: '01:17',
    videoSrc: '/media/aniko/ben10-exame-sangue.mp4',
    posterSrc: '/media/thumbnails/aniko-ben10.webp',
  },
  {
    id: 'aniko-bob-sponja',
    title: { pt: 'Hora do Almoço', en: 'Lunchtime Routine' },
    theme: { pt: 'Alimentação & Rotina', en: 'Meals & Routine' },
    duration: '00:33',
    videoSrc: '/media/aniko/bob-sponja-almoco.mp4',
    posterSrc: '/media/thumbnails/aniko-bob-sponja.webp',
  },
  {
    id: 'aniko-chase',
    title: { pt: 'Convivência e Amizade', en: 'Friendship & Social Skills' },
    theme: { pt: 'Interação Social', en: 'Social Interaction' },
    duration: '00:43',
    videoSrc: '/media/aniko/chase-alexandre.mp4',
    posterSrc: '/media/thumbnails/aniko-chase.webp',
  },
  {
    id: 'aniko-goku',
    title: { pt: 'Responsabilidade da Força', en: 'Responsibility & Empathy' },
    theme: { pt: 'Empatia & Respeito', en: 'Empathy & Respect' },
    duration: '00:39',
    videoSrc: '/media/aniko/goku-forca.mp4',
    posterSrc: '/media/thumbnails/aniko-goku.webp',
  },
  {
    id: 'aniko-jessie',
    title: { pt: 'Ida ao Banheiro com Autonomia', en: 'Bathroom Independence' },
    theme: { pt: 'Autonomia Diária', en: 'Daily Independence' },
    duration: '00:57',
    videoSrc: '/media/aniko/jessie-banheiro.mp4',
    posterSrc: '/media/thumbnails/aniko-jessie.webp',
  },
];

export function getText(text: LocalizedText, lang: Language): string {
  return text[lang];
}
