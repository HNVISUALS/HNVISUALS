export type Language = 'pt' | 'en';

export interface TranslationSchema {
  meta: {
    title: string;
    htmlLang: string;
  };
  nav: {
    showreel: string;
    directResponse: string;
    portfolio: string;
    aiLab: string;
    aniko: string;
    about: string;
    contact: string;
    availableFull: string;
    availableShort: string;
    menu: string;
    closeMenu: string;
  };
  hero: {
    roles: string[];
    titleLine1: string;
    titleLine2: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    recDot: string;
    cameraSpecs: string;
    fps: string;
    timecode: string;
    obstacleTitle: string;
    dimensions: { tag: string; desc: string }[];
  };
  showreel: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    playOverlay: string;
    mute: string;
    audio: string;
    playAria: string;
    pauseAria: string;
    fullscreenAria: string;
    scrubAria: string;
  };
  directResponse: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    disclaimer: string;
    capabilities: { title: string; desc: string }[];
    featuredLabel: string;
    watchCase: string;
  };
  portfolio: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    searchPlaceholder: string;
    allCountSuffix: string;
    loadMore: string;
    showingCount: (shown: number, total: number) => string;
    emptyState: string;
    watchBtn: string;
    categories: {
      all: string;
      commercial: string;
      sports: string;
      gastronomy: string;
      social: string;
      youtube: string;
      institutional: string;
      vsl: string;
      courses: string;
      motion: string;
      technology: string;
      ai: string;
      original: string;
    };
  };
  aiLab: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    originalLabel: string;
    originalBadge: string;
    originalNoteTitle: string;
    originalDesc: string;
    cloneLabel: string;
    cloneBadge: string;
    cloneNoteTitle: string;
    cloneDesc: string;
    workflowTitle: string;
    workflowSteps: { code: string; label: string }[];
    pillars: { title: string; desc: string }[];
  };
  aniko: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    pills: string[];
    authorialBadge: string;
    watchEpisode: string;
  };
  about: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    photoRole: string;
    photoBadge: string;
    bioP1: string;
    bioP2: string;
    bioP3: string;
    formationsTitle: string;
    formations: string[];
    leadershipEyebrow: string;
    leadershipTitle: string;
    leadershipNote: string;
    leadershipBlocks: { tag: string; title: string; points: string[] }[];
    toolkitTitle: string;
    toolkitGroups: { category: string; items: { name: string; level?: string }[] }[];
    pipelineTitle: string;
    pipelineStages: { code: string; name: string }[];
    timelineTitle: string;
    timelinePeriod: string;
    currentBadge: string;
    metrics: { value: string; label: string; detail: string; note?: string }[];
    jobs: {
      id: string;
      company: string;
      role: string;
      period: string;
      current?: boolean;
      responsibilities: string[];
    }[];
  };
  contact: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    whatsappBtn: string;
    emailBtn: string;
    location: string;
    copyright: string;
    tagline: string;
  };
  modal: {
    close: string;
    roleLabel: string;
    toolsLabel: string;
    resolutionLabel: string;
    durationLabel: string;
    playAria: string;
    pauseAria: string;
    muteAria: string;
    unmuteAria: string;
    fullscreenAria: string;
    timelineAria: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  pt: {
    meta: {
      title: 'H.N VISUALS — Creative Production & Motion · Henrique Neto',
      htmlLang: 'pt-BR',
    },
    nav: {
      showreel: 'Showreel',
      directResponse: 'Direct Response',
      portfolio: 'Portfólio',
      aiLab: 'AI Production',
      aniko: 'ANIKO',
      about: 'Sobre & Gestão',
      contact: 'Contato',
      availableFull: 'Disponível para projetos',
      availableShort: 'Disponível',
      menu: 'Menu',
      closeMenu: 'Fechar menu',
    },
    hero: {
      roles: ['VIDEO EDITOR', 'MOTION DESIGNER', 'DIRECT RESPONSE VIDEO EDITOR'],
      titleLine1: 'TRANSFORMANDO IDEIAS',
      titleLine2: 'EM EXPERIÊNCIAS VISUAIS.',
      description:
        'Edição audiovisual avançada, Motion Design 2D, Direct Response, produção de vídeos com IA e supervisão de pós-produção para marcas, infoprodutos e projetos autorais.',
      ctaPrimary: 'Iniciar Projeto',
      ctaSecondary: 'Explorar Portfólio',
      recDot: 'REC',
      cameraSpecs: 'F3.3 / ISO 400',
      fps: '4K 60FPS',
      timecode: '00:00:00:00',
      obstacleTitle: 'Obstáculo da pista',
      dimensions: [
        { tag: 'CREATIVE', desc: 'Edição, storytelling, motion design e direção visual.' },
        { tag: 'TECHNICAL', desc: 'Pós-produção avançada, IA, animação e soluções complexas.' },
        { tag: 'LEADERSHIP', desc: 'Coordenação, supervisão de qualidade e escala de produção.' },
      ],
    },
    showreel: {
      eyebrow: '01 // SHOWREEL',
      titleStart: 'REEL DE',
      titleAccent: 'PRODUÇÃO',
      description:
        'Seleção condensada de projetos reais combinando publicidade, gastronomia, séries para YouTube, VSLs, Motion Design 2D, produção com IA e animação autoral.',
      playOverlay: 'REPRODUZIR SHOWREEL',
      mute: 'Mudo',
      audio: 'Áudio',
      playAria: 'Reproduzir Showreel',
      pauseAria: 'Pausar Showreel',
      fullscreenAria: 'Tela cheia',
      scrubAria: 'Linha do tempo do Showreel',
    },
    directResponse: {
      eyebrow: '02 // ESPECIALIDADE EM DESTAQUE',
      titleStart: 'DIRECT RESPONSE',
      titleAccent: '& PERFORMANCE CREATIVES',
      subtitle:
        'Edição audiovisual orientada à comunicação persuasiva, retenção e apresentação clara de ofertas — com foco estrito na execução de edição, ritmo e motion graphics.',
      disclaimer:
        'Atuação focada exclusivamente na execução audiovisual (edição, montagem, retenção e motion graphics), sem atribuição de copywriting, tráfego pago ou estratégia de campanhas.',
      capabilities: [
        {
          title: 'VSLs & Vídeos de Vendas',
          desc: 'Montagem narrativa estruturada com ritmo de retenção, B-rolls contextuais e legendagem estratégica.',
        },
        {
          title: 'Criativos Publicitários',
          desc: 'Anúncios dinâmicos para campanhas digitais com impacto visual e clareza na apresentação de ofertas.',
        },
        {
          title: 'Hotmart & Kiwify',
          desc: 'Mais de 100 cursos e conteúdos educacionais editados com padronização visual e controle de qualidade.',
        },
        {
          title: 'Motion Comercial',
          desc: 'Tipografia cinética, inserções gráficas e animação 2D aplicadas à comunicação de vendas.',
        },
      ],
      featuredLabel: 'TRABALHOS REAIS EM DIRECT RESPONSE & PUBLICIDADE',
      watchCase: 'Assistir Case',
    },
    portfolio: {
      eyebrow: '03 // PORTFÓLIO COMPLETO',
      titleStart: 'ARQUIVO DE',
      titleAccent: 'TRABALHOS',
      description:
        'Acervo real consolidado e organizado por área profissional. Clique em qualquer trabalho para abrir o player completo com ficha técnica.',
      searchPlaceholder: 'Buscar por projeto, cliente ou formato...',
      allCountSuffix: 'projetos',
      loadMore: 'Carregar mais projetos',
      showingCount: (shown, total) => `Exibindo ${shown} de ${total} projetos`,
      emptyState: 'Nenhum projeto encontrado para esse filtro.',
      watchBtn: 'Assistir',
      categories: {
        all: 'Todos',
        commercial: 'Publicidade e Comerciais',
        sports: 'Esportes',
        gastronomy: 'Gastronomia',
        social: 'Redes Sociais',
        youtube: 'YouTube',
        institutional: 'Vídeos Institucionais',
        vsl: 'VSLs',
        courses: 'Cursos e Educação',
        motion: 'Motion Design',
        technology: 'Tecnologia',
        ai: 'Inteligência Artificial',
        original: 'Projetos Autorais',
      },
    },
    aiLab: {
      eyebrow: '04 // AI VIDEO PRODUCTION',
      titleStart: 'PRODUÇÃO AUDIOVISUAL COM',
      titleAccent: 'INTELIGÊNCIA ARTIFICIAL',
      subtitle:
        'Especialidade profissional unindo avatares digitais a partir de fotografias, novos ambientes (estúdios e escritórios), clonagem de voz autorizada e Lip Sync — sempre finalizados com edição tradicional, motion design e pós-produção manual.',
      originalLabel: '01. Vídeo Matriz de Referência (Câmera)',
      originalBadge: 'REFERÊNCIA',
      originalNoteTitle: 'Captação original de referência',
      originalDesc:
        'Material curto de referência utilizado para mapeamento facial, expressões, construção do avatar e reprodução vocal autorizada.',
      cloneLabel: '02. Videoaula Finalizada (Avatar IA + Pós-Produção)',
      cloneBadge: 'IA + PREMIERE PRO',
      cloneNoteTitle: 'Integração IA + edição tradicional',
      cloneDesc:
        'Avatar e voz digitais sincronizados (Lip Sync) integrados à montagem manual no Premiere Pro: cortes, trilha, B-rolls e finalização.',
      workflowTitle: 'FLUXO DE PRODUÇÃO COM IA (7 ETAPAS)',
      workflowSteps: [
        { code: '01', label: 'Foto & Vídeo de Referência' },
        { code: '02', label: 'Criação do Avatar Digital' },
        { code: '03', label: 'Reprodução de Voz (IA)' },
        { code: '04', label: 'Novo Ambiente Visual' },
        { code: '05', label: 'Sincronização Lip Sync' },
        { code: '06', label: 'Edição & Pós-Produção' },
        { code: '07', label: 'Entrega para Plataformas' },
      ],
      pillars: [
        {
          title: 'Avatares a partir de Fotos',
          desc: 'Criação de avatares digitais realistas e reprodução visual em novos ambientes como estúdios e escritórios.',
        },
        {
          title: 'Voz Autorizada & Lip Sync',
          desc: 'Clonagem e reprodução vocal sob autorização com sincronização labial natural.',
        },
        {
          title: 'Escala de Conteúdo Educacional',
          desc: 'Transformação de vídeos curtos de referência em aulas completas para cursos online.',
        },
        {
          title: 'Acabamento de Estúdio',
          desc: 'Integração direta com Premiere Pro, After Effects, motion graphics e tratamento audiovisual.',
        },
      ],
    },
    aniko: {
      eyebrow: '05 // PROJETO AUTORAL',
      titleLine1: 'ANIKO',
      titleLine2: 'ANIMAÇÃO COM PROPÓSITO.',
      description:
        'Projeto autoral de animação educativa infantil criado por Henrique Neto. Desenvolve personagens e narrativas lúdicas sobre higiene, escovação dos dentes, empatia, respeito e convivência — incluindo conteúdos dedicados a crianças neurodivergentes e autistas.',
      pills: ['Higiene & Rotina', 'Empatia & Respeito', 'Inclusão & Autismo', 'Projeto Autoral'],
      authorialBadge: 'Criação Autoral',
      watchEpisode: 'Assistir Episódio',
    },
    about: {
      eyebrow: '06 // SOBRE, LIDERANÇA & TECNOLOGIA',
      titleStart: 'CREATIVE, TECHNICAL',
      titleAccent: '& LEADERSHIP',
      photoRole: 'Video Editor · Motion Designer',
      photoBadge: 'JOÃO PESSOA, PB',
      bioP1:
        'Profissional audiovisual que reúne criação visual, domínio técnico em pós-produção avançada e coordenação de operações de vídeo em alto volume.',
      bioP2:
        'Atua diretamente nas demandas de maior complexidade — animações, Motion Graphics 2D, VFX, correção de cor, produção com IA e refinamento de projetos com múltiplas rodadas de ajustes.',
      bioP3:
        'Na coordenação de produção, orienta editores, padroniza a qualidade técnica das entregas e organiza fluxos para cumprir prazos em escala.',
      formationsTitle: 'Formação Técnica',
      formations: [
        'Layer Lemonade — Motion Design Avançado',
        'Alura — Carreira de Edição Audiovisual',
        'Gaveta Filmes — Curso de Edição Rítmica',
      ],
      leadershipEyebrow: 'COMPETÊNCIAS DE COORDENAÇÃO & ESCALA',
      leadershipTitle: 'Creative Lead · Video Production Supervisor · Senior Video Editor',
      leadershipNote:
        'Descrições funcionais das competências e responsabilidades exercidas na prática (não representam cargos formais anteriores).',
      leadershipBlocks: [
        {
          tag: 'LEADERSHIP',
          title: 'Coordenação & Supervisão',
          points: [
            'Supervisão da qualidade técnica e visual das entregas da equipe.',
            'Orientação, acompanhamento e padronização de outros editores.',
            'Intervenção direta em demandas complexas e projetos com alto volume de ajustes.',
          ],
        },
        {
          tag: 'TECHNICAL',
          title: 'Edição Avançada & Motion',
          points: [
            'Motion Graphics 2D, composição visual, animações e efeitos visuais (VFX).',
            'Tratamento e sincronização de áudio, correção de cor e finalização.',
            'Resolução de problemas técnicos e criativos em projetos exigentes.',
          ],
        },
        {
          tag: 'HIGH-VOLUME',
          title: 'Produção em Escala',
          points: [
            'Mais de 100 cursos editados para plataformas como Hotmart e Kiwify.',
            'Organização de processos de pós-produção e gestão de demandas simultâneas.',
            'Controle de qualidade rigoroso e otimização contínua do fluxo de trabalho.',
          ],
        },
      ],
      toolkitTitle: 'Softwares e Tecnologias',
      toolkitGroups: [
        {
          category: 'Edição e Pós-Produção',
          items: [
            { name: 'Adobe Premiere Pro', level: 'Avançado' },
            { name: 'Adobe After Effects', level: 'Avançado' },
            { name: 'DaVinci Resolve', level: 'Intermediário' },
            { name: 'CapCut', level: 'Operacional / Interm.-Avançado' },
          ],
        },
        {
          category: 'Design',
          items: [
            { name: 'Adobe Photoshop', level: 'Intermediário / Avançado' },
            { name: 'Adobe Illustrator', level: 'Intermediário / Avançado' },
          ],
        },
        {
          category: 'Inteligência Artificial',
          items: [
            { name: 'Geração de avatares digitais' },
            { name: 'Geração e reprodução de voz autorizada' },
            { name: 'Sincronização labial (Lip Sync)' },
            { name: 'Geração de vídeos com IA' },
            { name: 'Integração de IA em fluxos de pós-produção' },
          ],
        },
      ],
      pipelineTitle: 'Pipeline de Pós-Produção',
      pipelineStages: [
        { code: '01', name: 'Briefing' },
        { code: '02', name: 'Planejamento' },
        { code: '03', name: 'Edição' },
        { code: '04', name: 'Motion' },
        { code: '05', name: 'Color' },
        { code: '06', name: 'Revisão' },
        { code: '07', name: 'Entrega Final' },
      ],
      timelineTitle: 'Trajetória Profissional',
      timelinePeriod: '2020 — Atual',
      currentBadge: 'Atual',
      metrics: [
        {
          value: '+100',
          label: 'Cursos Editados',
          detail: 'Produção em alto volume para plataformas como Hotmart e Kiwify.',
        },
        {
          value: '+5 Anos',
          label: 'Edição para YouTube',
          detail: 'Montagem contínua, introduções e retenção narrativa.',
        },
        {
          value: '7 Anos*',
          label: 'Motion Design',
          detail: 'Motion Graphics 2D, tipografia cinética e composição.',
          note: 'Confirmar referência temporal com o currículo.',
        },
        {
          value: '6 Anos*',
          label: 'Edição de Vídeo',
          detail: 'Pós-produção, VSLs, publicidade e supervisão de entregas.',
          note: 'Confirmar referência temporal com o currículo.',
        },
      ],
      jobs: [
        {
          id: 'escala',
          company: 'Grupo Escala de Milhões',
          role: 'Gerente de Produção de Vídeo',
          period: '09/2024 – Atual',
          current: true,
          responsibilities: [
            'Coordenação do setor audiovisual, supervisão de qualidade e orientação de editores.',
            'Especialização em IA para criação de avatares, voz autorizada e cursos online.',
            'Gestão de pipeline de pós-produção e demandas complexas em alto volume.',
            'Otimização de processos operacionais e cumprimento de prazos.',
          ],
        },
        {
          id: 'freelancer',
          company: 'Freelancer',
          role: 'Editor de Vídeo & Motion Designer',
          period: '2020 – Atual',
          current: true,
          responsibilities: [
            'Edição para criadores de conteúdo e canais do YouTube.',
            'Edição de VSLs e cursos para empresas de infoprodutos.',
            'Produção audiovisual para restaurantes, marcas e publicidade.',
          ],
        },
        {
          id: 'royal-bets',
          company: 'Royal Bets',
          role: 'Editor de Vídeo Pleno e Motion Designer',
          period: '03/2023 – 08/2024',
          responsibilities: [
            'Motion Graphics 2D para campanhas de marketing digital.',
            'Edição de campanhas publicitárias e peças de performance.',
            'Criação de conteúdos audiovisuais para redes sociais.',
          ],
        },
        {
          id: 'hexon',
          company: 'Héxon Marketing Digital',
          role: 'Motion Designer e Editor de Vídeo',
          period: '01/2021 – 11/2022',
          responsibilities: [
            'Produção de vídeos institucionais e anúncios.',
            'Conteúdo audiovisual estruturado para YouTube.',
            'Edição criativa com foco em retenção e storytelling.',
          ],
        },
      ],
    },
    contact: {
      eyebrow: '07 // CONTATO',
      titleStart: 'VAMOS PRODUZIR SEU',
      titleAccent: 'PRÓXIMO PROJETO.',
      subtitle:
        'Disponível para projetos freelance, contratos fixos, edição de Direct Response, Motion Design 2D, produção com IA e coordenação de pós-produção.',
      whatsappBtn: 'Conversar no WhatsApp',
      emailBtn: 'Enviar E-mail',
      location: 'João Pessoa, PB — Brasil',
      copyright: '© 2026 H.N VISUALS · Creative Production & Motion. Todos os direitos reservados.',
      tagline: 'Video Editor · Motion Designer · Direct Response Video Editor',
    },
    modal: {
      close: 'Fechar',
      roleLabel: 'Atuação',
      toolsLabel: 'Ferramentas',
      resolutionLabel: 'Formato',
      durationLabel: 'Duração',
      playAria: 'Reproduzir vídeo',
      pauseAria: 'Pausar vídeo',
      muteAria: 'Silenciar áudio',
      unmuteAria: 'Ativar áudio',
      fullscreenAria: 'Tela cheia',
      timelineAria: 'Linha do tempo do vídeo',
    },
  },
  en: {
    meta: {
      title: 'H.N VISUALS — Creative Production & Motion · Henrique Neto',
      htmlLang: 'en-US',
    },
    nav: {
      showreel: 'Showreel',
      directResponse: 'Direct Response',
      portfolio: 'Portfolio',
      aiLab: 'AI Production',
      aniko: 'ANIKO',
      about: 'About & Leadership',
      contact: 'Contact',
      availableFull: 'Available for projects',
      availableShort: 'Available',
      menu: 'Menu',
      closeMenu: 'Close menu',
    },
    hero: {
      roles: ['VIDEO EDITOR', 'MOTION DESIGNER', 'DIRECT RESPONSE VIDEO EDITOR'],
      titleLine1: 'TURNING IDEAS INTO',
      titleLine2: 'VISUAL EXPERIENCES.',
      description:
        'Advanced video editing, 2D Motion Design, Direct Response, AI video production, and post-production supervision for brands, digital products, and original projects.',
      ctaPrimary: 'Start a Project',
      ctaSecondary: 'Explore Portfolio',
      recDot: 'REC',
      cameraSpecs: 'F3.3 / ISO 400',
      fps: '4K 60FPS',
      timecode: '00:00:00:00',
      obstacleTitle: 'Track obstacle',
      dimensions: [
        { tag: 'CREATIVE', desc: 'Editing, storytelling, motion design, and visual direction.' },
        { tag: 'TECHNICAL', desc: 'Advanced post-production, AI workflows, animation, and problem-solving.' },
        { tag: 'LEADERSHIP', desc: 'Team coordination, quality supervision, and scalable production.' },
      ],
    },
    showreel: {
      eyebrow: '01 // SHOWREEL',
      titleStart: 'PRODUCTION',
      titleAccent: 'SHOWREEL',
      description:
        'A curated highlight reel featuring real commercial campaigns, gastronomy, YouTube travel series, VSLs, 2D Motion Design, AI production, and original animation.',
      playOverlay: 'PLAY SHOWREEL',
      mute: 'Muted',
      audio: 'Audio',
      playAria: 'Play Showreel',
      pauseAria: 'Pause Showreel',
      fullscreenAria: 'Fullscreen',
      scrubAria: 'Showreel timeline',
    },
    directResponse: {
      eyebrow: '02 // FEATURED SPECIALTY',
      titleStart: 'DIRECT RESPONSE',
      titleAccent: '& PERFORMANCE CREATIVES',
      subtitle:
        'Audiovisual editing engineered for persuasive communication, viewer retention, and clear offer presentation — focused strictly on editing, pacing, and motion graphics.',
      disclaimer:
        'Scope focused exclusively on audiovisual execution (video editing, pacing, retention, and motion graphics), not copywriting, paid media buying, or campaign strategy.',
      capabilities: [
        {
          title: 'VSLs & Sales Videos',
          desc: 'Structured narrative edits built with retention pacing, contextual B-roll, and crisp subtitles.',
        },
        {
          title: 'Performance Ad Creatives',
          desc: 'Dynamic advertising spots crafted for visual impact and clear offer communication.',
        },
        {
          title: 'Hotmart & Kiwify',
          desc: 'Over 100 online courses and educational videos edited with consistent quality standards.',
        },
        {
          title: 'Commercial Motion',
          desc: 'Kinetic typography, graphic callouts, and 2D animation applied to commercial storytelling.',
        },
      ],
      featuredLabel: 'REAL DIRECT RESPONSE & COMMERCIAL WORK',
      watchCase: 'Watch Case',
    },
    portfolio: {
      eyebrow: '03 // FULL PORTFOLIO',
      titleStart: 'SELECTED',
      titleAccent: 'ARCHIVE',
      description:
        'Complete real portfolio organized by professional category. Click any project to open the custom player and technical sheet.',
      searchPlaceholder: 'Search by project, client, or format...',
      allCountSuffix: 'projects',
      loadMore: 'Load more projects',
      showingCount: (shown, total) => `Showing ${shown} of ${total} projects`,
      emptyState: 'No projects matched this filter.',
      watchBtn: 'Watch',
      categories: {
        all: 'All Work',
        commercial: 'Advertising & Commercials',
        sports: 'Sports',
        gastronomy: 'Gastronomy',
        social: 'Social Media',
        youtube: 'YouTube',
        institutional: 'Institutional Videos',
        vsl: 'VSLs',
        courses: 'Courses & Education',
        motion: 'Motion Design',
        technology: 'Technology',
        ai: 'Artificial Intelligence',
        original: 'Original Projects',
      },
    },
    aiLab: {
      eyebrow: '04 // AI VIDEO PRODUCTION',
      titleStart: 'AUDIOVISUAL PRODUCTION WITH',
      titleAccent: 'ARTIFICIAL INTELLIGENCE',
      subtitle:
        'Professional workflow combining photorealistic digital avatars from photos, new studio/office environments, authorized voice cloning, and Lip Sync — always finished with manual editing, motion design, and post-production.',
      originalLabel: '01. Raw Reference Footage (Camera)',
      originalBadge: 'REFERENCE',
      originalNoteTitle: 'Original reference recording',
      originalDesc:
        'Short reference video used for facial mapping, expressions, avatar construction, and authorized voice synthesis.',
      cloneLabel: '02. Final Edited Lesson (AI Avatar + Post-Production)',
      cloneBadge: 'AI + PREMIERE PRO',
      cloneNoteTitle: 'AI + traditional editing integration',
      cloneDesc:
        'Synchronized digital avatar and voice (Lip Sync) integrated into manual Premiere Pro assembly: cuts, score, B-roll, and finishing.',
      workflowTitle: 'AI PRODUCTION WORKFLOW (7 STAGES)',
      workflowSteps: [
        { code: '01', label: 'Photo & Video Reference' },
        { code: '02', label: 'Digital Avatar Creation' },
        { code: '03', label: 'AI Voice Reproduction' },
        { code: '04', label: 'New Visual Environment' },
        { code: '05', label: 'Lip Sync Alignment' },
        { code: '06', label: 'Editing & Finishing' },
        { code: '07', label: 'Course Platform Delivery' },
      ],
      pillars: [
        {
          title: 'Photo-Based Avatars',
          desc: 'Creation of realistic digital presenters placed in new environments such as studios and offices.',
        },
        {
          title: 'Authorized Voice & Lip Sync',
          desc: 'Permission-based voice cloning paired with natural facial and lip synchronization.',
        },
        {
          title: 'Scalable Educational Content',
          desc: 'Transforming short reference clips into extensive online course lessons.',
        },
        {
          title: 'Studio Post-Production',
          desc: 'Seamless integration with Premiere Pro, After Effects, motion graphics, and audio/color finishing.',
        },
      ],
    },
    aniko: {
      eyebrow: '05 // ORIGINAL PROJECT',
      titleLine1: 'ANIKO',
      titleLine2: 'ANIMATION WITH PURPOSE.',
      description:
        'An original educational children’s animation project created by Henrique Neto. It builds characters and playful stories about hygiene, brushing teeth, empathy, respect, and daily routines — including episodes tailored for neurodivergent and autistic children.',
      pills: ['Hygiene & Routines', 'Empathy & Respect', 'Inclusion & Autism', 'Original IP'],
      authorialBadge: 'Original IP',
      watchEpisode: 'Watch Episode',
    },
    about: {
      eyebrow: '06 // ABOUT, LEADERSHIP & TECH',
      titleStart: 'CREATIVE, TECHNICAL',
      titleAccent: '& LEADERSHIP',
      photoRole: 'Video Editor · Motion Designer',
      photoBadge: 'JOÃO PESSOA, BRAZIL',
      bioP1:
        'Audiovisual professional combining visual craft, advanced post-production mastery, and coordination of high-volume video operations.',
      bioP2:
        'Directly handles high-complexity projects — animations, 2D Motion Graphics, VFX, color grading, AI video workflows, and multi-revision refinement cycles.',
      bioP3:
        'In production coordination, mentors editors, enforces visual and technical quality standards, and organizes workflows to meet high-volume deadlines.',
      formationsTitle: 'Technical Training',
      formations: [
        'Layer Lemonade — Advanced Motion Design',
        'Alura — Audiovisual Editing Career Track',
        'Gaveta Filmes — Rhythmic Editing Course',
      ],
      leadershipEyebrow: 'COORDINATION & SCALE COMPETENCIES',
      leadershipTitle: 'Creative Lead · Video Production Supervisor · Senior Video Editor',
      leadershipNote:
        'Functional descriptions of hands-on competencies and responsibilities exercised in practice (not formal previous job titles).',
      leadershipBlocks: [
        {
          tag: 'LEADERSHIP',
          title: 'Coordination & Supervision',
          points: [
            'Quality supervision and technical/visual review of team deliverables.',
            'Guidance, mentoring, and quality standardization for fellow editors.',
            'Direct intervention on complex projects and high-revision deliverables.',
          ],
        },
        {
          tag: 'TECHNICAL',
          title: 'Advanced Editing & Motion',
          points: [
            '2D Motion Graphics, visual compositing, animation, and visual effects (VFX).',
            'Audio treatment and synchronization, color correction, and finishing.',
            'Technical and creative troubleshooting on demanding audiovisual projects.',
          ],
        },
        {
          tag: 'HIGH-VOLUME',
          title: 'Scalable Production',
          points: [
            'Over 100 online courses edited for platforms such as Hotmart and Kiwify.',
            'Post-production workflow organization and simultaneous demand management.',
            'Strict quality control, deadline reliability, and continuous process optimization.',
          ],
        },
      ],
      toolkitTitle: 'Software & Technologies',
      toolkitGroups: [
        {
          category: 'Editing & Post-Production',
          items: [
            { name: 'Adobe Premiere Pro', level: 'Advanced' },
            { name: 'Adobe After Effects', level: 'Advanced' },
            { name: 'DaVinci Resolve', level: 'Intermediate' },
            { name: 'CapCut', level: 'Operational / Upper-Interm.' },
          ],
        },
        {
          category: 'Design',
          items: [
            { name: 'Adobe Photoshop', level: 'Intermediate / Advanced' },
            { name: 'Adobe Illustrator', level: 'Intermediate / Advanced' },
          ],
        },
        {
          category: 'Artificial Intelligence',
          items: [
            { name: 'Digital avatar generation' },
            { name: 'Authorized voice generation & cloning' },
            { name: 'Lip Sync alignment' },
            { name: 'AI-assisted video generation' },
            { name: 'AI integration in post-production workflows' },
          ],
        },
      ],
      pipelineTitle: 'Post-Production Pipeline',
      pipelineStages: [
        { code: '01', name: 'Briefing' },
        { code: '02', name: 'Planning' },
        { code: '03', name: 'Editing' },
        { code: '04', name: 'Motion' },
        { code: '05', name: 'Color' },
        { code: '06', name: 'Review' },
        { code: '07', name: 'Final Delivery' },
      ],
      timelineTitle: 'Career Timeline',
      timelinePeriod: '2020 — Present',
      currentBadge: 'Current',
      metrics: [
        {
          value: '100+',
          label: 'Courses Edited',
          detail: 'High-volume production for platforms including Hotmart and Kiwify.',
        },
        {
          value: '5+ Years',
          label: 'YouTube Editing',
          detail: 'Ongoing channel editing, animated intros, and narrative retention.',
        },
        {
          value: '7 Years*',
          label: 'Motion Design',
          detail: '2D Motion Graphics, kinetic typography, and compositing.',
          note: 'Confirm exact year figure against resume.',
        },
        {
          value: '6 Years*',
          label: 'Video Editing',
          detail: 'Post-production, VSLs, commercials, and delivery supervision.',
          note: 'Confirm exact year figure against resume.',
        },
      ],
      jobs: [
        {
          id: 'escala',
          company: 'Grupo Escala de Milhões',
          role: 'Video Production Manager',
          period: '09/2024 – Present',
          current: true,
          responsibilities: [
            'Video department coordination, quality supervision, and editor guidance.',
            'Specialization in AI workflows for digital avatars, authorized voice, and online courses.',
            'Post-production pipeline management and complex high-volume deliveries.',
            'Operational process optimization and reliable deadline execution.',
          ],
        },
        {
          id: 'freelancer',
          company: 'Freelancer',
          role: 'Video Editor & Motion Designer',
          period: '2020 – Present',
          current: true,
          responsibilities: [
            'Video editing for digital creators and YouTube channels.',
            'VSL and course editing for infoproduct companies.',
            'Commercial audiovisual production for restaurants and brands.',
          ],
        },
        {
          id: 'royal-bets',
          company: 'Royal Bets',
          role: 'Mid-Level Video Editor & Motion Designer',
          period: '03/2023 – 08/2024',
          responsibilities: [
            '2D Motion Graphics for digital marketing campaigns.',
            'Editing commercial campaigns and performance creatives.',
            'Audiovisual content creation for social media.',
          ],
        },
        {
          id: 'hexon',
          company: 'Héxon Marketing Digital',
          role: 'Motion Designer & Video Editor',
          period: '01/2021 – 11/2022',
          responsibilities: [
            'Production of institutional videos and advertising spots.',
            'Structured audiovisual content for YouTube.',
            'Creative editing focused on retention and storytelling.',
          ],
        },
      ],
    },
    contact: {
      eyebrow: '07 // CONTACT',
      titleStart: 'LET’S PRODUCE YOUR',
      titleAccent: 'NEXT PROJECT.',
      subtitle:
        'Available for freelance projects, ongoing contracts, Direct Response video editing, 2D Motion Design, AI video production, and post-production coordination.',
      whatsappBtn: 'Message on WhatsApp',
      emailBtn: 'Send Email',
      location: 'João Pessoa, PB — Brazil',
      copyright: '© 2026 H.N VISUALS · Creative Production & Motion. All rights reserved.',
      tagline: 'Video Editor · Motion Designer · Direct Response Video Editor',
    },
    modal: {
      close: 'Close',
      roleLabel: 'Role',
      toolsLabel: 'Tools',
      resolutionLabel: 'Format',
      durationLabel: 'Duration',
      playAria: 'Play video',
      pauseAria: 'Pause video',
      muteAria: 'Mute audio',
      unmuteAria: 'Unmute audio',
      fullscreenAria: 'Fullscreen',
      timelineAria: 'Video timeline',
    },
  },
};
