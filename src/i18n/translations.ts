import type { PortfolioCategory } from '../data/portfolio';

export type Language = 'pt' | 'en';

export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  desc: string;
  /**
   * [PENDÊNCIA HENRIQUE]: Substituir "[INSERIR: volume/prazo]" pelo volume/prazo real
   * quando quiser exibir essa informação nos cards.
   */
  placeholderNote: string;
  portfolioCategory?: PortfolioCategory;
}

export interface TranslationSchema {
  meta: {
    title: string;
    htmlLang: string;
  };
  nav: {
    reels: string;
    services: string;
    aiLab: string;
    directResponse: string;
    courses: string;
    about: string;
    portfolio: string;
    contact: string;
    menu: string;
    closeMenu: string;
  };
  hero: {
    nameBadge: string;
    remoteBadge: string;
    roles: string[];
    titleLine1: string;
    titleLine2: string;
    positioning: string;
    proofLine: string;
    description: string;
    ctaWhatsapp: string;
    ctaWork: string;
    parallaxHintDesktop: string;
    parallaxHintMobile: string;
    recDot: string;
    cameraSpecs: string;
    fps: string;
    timecode: string;
    obstacleTitle: string;
    dimensions: { tag: string; desc: string }[];
  };
  reelsShowcase: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    ctaWhatsapp: string;
    seeAllArchive: string;
  };
  services: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    viewExamples: string;
    viewManagement: string;
    cardCta: string;
    retainerEyebrow: string;
    retainerTitle: string;
    retainerCta: string;
    items: ServiceItem[];
  };
  aiLab: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    compareCalloutLabel: string;
    compareCalloutText: string;
    originalLabel: string;
    originalBadge: string;
    originalNoteTitle: string;
    originalDesc: string;
    cloneLabel: string;
    cloneBadge: string;
    cloneNoteTitle: string;
    cloneDesc: string;
    avatarAdEyebrow: string;
    avatarAdTitle: string;
    avatarAdSubtitle: string;
    avatarAdPhotoLabel: string;
    avatarAdPhotoBadge: string;
    avatarAdPhotoDesc: string;
    avatarAdVideoLabel: string;
    avatarAdVideoBadge: string;
    avatarAdVideoDesc: string;
    workflowTitle: string;
    workflowSteps: { code: string; label: string }[];
  };
  directResponse: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    disclaimer: string;
    capabilities: { title: string; desc: string }[];
    watchCase: string;
    caseLabels: {
      role: string;
      deliverable: string;
      objective: string;
      editingDecision: string;
      result: string;
    };
  };
  coursesSection: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    proofBadge: string;
    seeAllBtn: string;
    pillars: { title: string; desc: string }[];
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
    leadershipBlocks: { tag: string; title: string; points: string[] }[];
    toolkitGroups: { category: string; items: { name: string; level?: string }[] }[];
    timelineTitle: string;
    timelinePeriod: string;
    metrics: { value: string; label: string; detail: string }[];
    jobs: {
      id: string;
      company: string;
      role: string;
      period: string;
      responsibilities: string[];
    }[];
  };
  portfolio: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    searchPlaceholder: string;
    loadMore: string;
    showingCount: (shown: number, total: number) => string;
    emptyState: string;
    watchBtn: string;
    categories: Record<PortfolioCategory, string>;
  };
  aniko: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    watchEpisode: string;
    showAll: string;
    showLess: string;
  };
  contact: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    availability: string;
    whatsappBtn: string;
    resumeBtn: string;
    copyright: string;
  };
  modal: {
    close: string;
    playAria: string;
    pauseAria: string;
    muteAria: string;
    unmuteAria: string;
    fullscreenAria: string;
    timelineAria: string;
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
}

export const translations: Record<Language, TranslationSchema> = {
  pt: {
    meta: {
      title: 'Henrique Neto — Editor de Vídeo e Motion Designer | Reels, Criativos e IA',
      htmlLang: 'pt-BR',
    },
    nav: {
      reels: 'Reels & Criativos',
      services: 'Serviços',
      aiLab: 'IA para Vídeo',
      directResponse: 'Direct Response',
      courses: 'Cursos',
      about: 'Sobre & Gestão',
      portfolio: 'Arquivo',
      contact: 'Contato',
      menu: 'Menu',
      closeMenu: 'Fechar menu',
    },
    hero: {
      nameBadge: 'Henrique Neto · H.N Visuals',
      remoteBadge: 'Trabalho remoto',
      roles: ['EDITOR DE VÍDEO', 'MOTION DESIGNER', 'REELS & PÓS-PRODUÇÃO'],
      titleLine1: 'Editor de Vídeo &',
      titleLine2: 'Motion Designer',
      positioning:
        'Reels e criativos para redes sociais. Motion, IA para vídeo e infoprodutos.',
      proofLine:
        'Desde 2020 · entregas recorrentes em volume para várias contas · +100 cursos editados para Kiwify e Hotmart',
      description:
        'Atuação focada em edição recorrente de reels e criativos em volume para marcas, agências e criadores, além de Motion Design 2D, produção com IA, VSLs e gestão de pós-produção.',
      ctaWhatsapp: 'Falar no WhatsApp',
      ctaWork: 'Ver trabalhos',
      parallaxHintDesktop: 'Mova o mouse · Parallax 6 camadas',
      parallaxHintMobile: 'Toque ou deslize · Parallax 6 camadas',
      recDot: 'REC',
      cameraSpecs: 'F3.3 / ISO 400',
      fps: '4K 60FPS',
      timecode: '00:00:00:00',
      obstacleTitle: 'Obstáculo da pista',
      dimensions: [
        { tag: 'CRIATIVO', desc: 'Reels em volume, storytelling, motion design 2D e direção visual.' },
        { tag: 'TÉCNICO', desc: 'Pós-produção avançada, IA para vídeo, animação e color grading.' },
        { tag: 'GESTÃO', desc: 'Coordenação de pipeline, supervisão de qualidade e constância de entrega.' },
      ],
    },
    reelsShowcase: {
      eyebrow: '02 // REELS & CRIATIVOS',
      titleStart: 'REELS E CRIATIVOS',
      titleAccent: 'EM VOLUME',
      subtitle:
        'Edição recorrente para marcas, agências e criadores, atendendo várias contas ao mesmo tempo com identidade consistente, ritmo de retenção e constância para o calendário de redes sociais.',
      ctaWhatsapp: 'Orçar no WhatsApp',
      seeAllArchive: 'Ver no arquivo',
    },
    services: {
      eyebrow: '03 // SERVIÇOS',
      titleStart: 'COMO POSSO',
      titleAccent: 'ATENDER SUA OPERAÇÃO',
      subtitle:
        'Atendimento remoto para contratos recorrentes mensais, vagas fixas e projetos pontuais — da produção contínua de reels para múltiplas contas à supervisão de pós-produção.',
      viewExamples: 'Ver exemplos',
      viewManagement: 'Ver gestão & trajetória',
      cardCta: 'Orçar no WhatsApp',
      retainerEyebrow: 'CONTRATOS RECORRENTES & PROJETOS',
      retainerTitle: 'Precisa de ritmo constante em reels ou reforço na pós-produção?',
      retainerCta: 'Conversar no WhatsApp',
      items: [
        {
          id: 'reels-social',
          badge: 'RECORRENTE · VOLUME',
          title: 'Reels e Criativos para Redes Sociais',
          desc: 'Edição recorrente em volume para marcas, agências e criadores, atendendo várias contas ao mesmo tempo com consistência de identidade e ritmo de entrega para calendário de conteúdo.',
          placeholderNote: '[INSERIR: volume/prazo]',
          portfolioCategory: 'social',
        },
        {
          id: 'motion-design',
          badge: 'AFTER EFFECTS 2D',
          title: 'Motion Design',
          desc: 'Vinhetas de abertura, animações 2D, tipografia cinética, colagens animadas e peças gráficas em movimento.',
          placeholderNote: '[INSERIR: volume/prazo]',
          portfolioCategory: 'motion',
        },
        {
          id: 'ai-video',
          badge: 'IA + PÓS-PRODUÇÃO',
          title: 'IA para Vídeo',
          desc: 'Criação de avatares digitais, clone de voz autorizado, Lip Sync e produção de videoaulas finalizadas com edição tradicional.',
          placeholderNote: '[INSERIR: volume/prazo]',
          portfolioCategory: 'ai',
        },
        {
          id: 'courses-infoproducts',
          badge: 'HOTMART · KIWIFY',
          title: 'Cursos e Infoprodutos',
          desc: 'Edição de aulas, módulos completos, masterclasses e materiais de funil com padronização visual e clareza didática.',
          placeholderNote: '[INSERIR: volume/prazo]',
          portfolioCategory: 'courses',
        },
        {
          id: 'ads-direct-response',
          badge: 'VSLS & ANÚNCIOS',
          title: 'Anúncios e Direct Response',
          desc: 'VSLs, vídeos de vendas e criativos de performance com foco em retenção e variações de gancho para testes.',
          placeholderNote: '[INSERIR: volume/prazo]',
          portfolioCategory: 'vsl',
        },
        {
          id: 'post-management',
          badge: 'PIPELINE & TIME',
          title: 'Gestão de Pós-Produção',
          desc: 'Estruturação de pipeline, padronização de qualidade, revisão técnica e coordenação de entregas em equipe.',
          placeholderNote: '[INSERIR: volume/prazo]',
        },
      ],
    },
    aiLab: {
      eyebrow: '04 // CLONES DE IA & VÍDEO',
      titleStart: 'CLONES DE IA &',
      titleAccent: 'PRODUÇÃO AUDIOVISUAL',
      subtitle:
        'Criação de clones digitais realistas (avatar, voz autorizada, Lip Sync e novos cenários) a partir de poucos segundos de referência — sempre finalizados com edição manual no Premiere Pro.',
      compareCalloutLabel: 'COMPARATIVO REAL — CLONE DE IA:',
      compareCalloutText:
        'À esquerda, a pessoa real gravada na câmera. À direita, um clone gerado por Inteligência Artificial (rosto, voz autorizada, gestos e novo cenário) integrado à edição manual.',
      originalLabel: '01. Pessoa Real — Vídeo de Referência',
      originalBadge: 'ORIGINAL · CÂMERA',
      originalNoteTitle: 'Captação real de referência',
      originalDesc:
        'Apenas alguns segundos de gravação usados para mapear rosto, expressões e gerar o clone de IA e a voz autorizada.',
      cloneLabel: '02. Clone de IA — Avatar, Voz e Cenário por IA',
      cloneBadge: 'CLONE DE IA',
      cloneNoteTitle: 'Resultado 100% clone de IA + edição manual',
      cloneDesc:
        'Clone digital (imagem, voz sincronizada em Lip Sync e novo cenário) finalizado no Premiere Pro com cortes, trilha, B-rolls e legendas.',
      avatarAdEyebrow: 'AVATAR PARA PROPAGANDA · FOTO → VÍDEO COM IA',
      avatarAdTitle: 'Criação de Avatar para Propaganda',
      avatarAdSubtitle:
        'Transformação de uma única fotografia em um apresentador digital realista para anúncios e vídeos comerciais em formato vertical 9:16.',
      avatarAdPhotoLabel: '01. Fotografia Original de Referência',
      avatarAdPhotoBadge: 'FOTO ORIGINAL',
      avatarAdPhotoDesc:
        'Imagem estática utilizada como base para preservar traços faciais, identidade e expressão natural na criação do avatar.',
      avatarAdVideoLabel: '02. Propaganda Finalizada com Avatar de IA',
      avatarAdVideoBadge: 'AVATAR DE IA · PROPAGANDA',
      avatarAdVideoDesc:
        'Vídeo comercial gerado com avatar digital de IA a partir da foto original, pronto para campanhas e redes sociais.',
      workflowTitle: 'FLUXO DE PRODUÇÃO COM IA (ROTEIRO · CLONE DE VOZ · AVATAR · EDIÇÃO)',
      workflowSteps: [
        { code: '01', label: 'Roteiro & Referência' },
        { code: '02', label: 'Criação do Avatar' },
        { code: '03', label: 'Clone de Voz (Autorizado)' },
        { code: '04', label: 'Novo Ambiente Visual' },
        { code: '05', label: 'Sincronização Lip Sync' },
        { code: '06', label: 'Edição & Motion Manual' },
        { code: '07', label: 'Entrega para Plataformas' },
      ],
    },
    directResponse: {
      eyebrow: '05 // DIRECT RESPONSE & VSLS',
      titleStart: 'VSLS & CRIATIVOS',
      titleAccent: 'DE PERFORMANCE',
      subtitle:
        'Além da frente de reels e redes sociais, também edito VSLs e peças de vendas estruturadas para retenção e apresentação clara de ofertas.',
      disclaimer:
        'Atuação focada na execução audiovisual (edição, montagem, retenção e motion graphics), sem atribuição de copywriting ou gestão de tráfego pago.',
      capabilities: [
        {
          title: 'VSLs & Vídeos de Vendas',
          desc: 'Montagem narrativa estruturada com ritmo de retenção, B-rolls contextuais e legendagem de ênfase.',
        },
        {
          title: 'Criativos Publicitários',
          desc: 'Anúncios dinâmicos e variações de gancho com impacto visual e apresentação direta da oferta.',
        },
        {
          title: 'Motion Comercial',
          desc: 'Tipografia cinética, inserções gráficas e animação 2D aplicadas à comunicação persuasiva.',
        },
        {
          title: 'Ritmo & Retenção',
          desc: 'Cortes precisos, sound design e hierarquia visual pensados para consumo em desktop e mobile.',
        },
      ],
      watchCase: 'Assistir Case',
      caseLabels: {
        role: 'Papel',
        deliverable: 'Entrega',
        objective: 'Objetivo',
        editingDecision: 'Decisão de Edição',
        result: 'Resultado',
      },
    },
    coursesSection: {
      eyebrow: '06 // CURSOS E INFOPRODUTOS',
      titleStart: 'PRODUÇÃO EM VOLUME PARA',
      titleAccent: 'KIWIFY & HOTMART',
      subtitle:
        'Experiência prática na edição de cursos online, masterclasses e materiais educacionais com ritmo didático, grafismos explicativos e padronização visual de ponta a ponta.',
      proofBadge: '+100 cursos editados para Kiwify e Hotmart',
      seeAllBtn: 'Ver todos os projetos de cursos no arquivo',
      pillars: [
        {
          title: 'Edição Didática & Retenção',
          desc: 'Cortes limpos, tratamento de áudio e inserções visuais que facilitam a compreensão do aluno.',
        },
        {
          title: 'Identidade de Módulo & Vinhetas',
          desc: 'Aberturas animadas, lower thirds e pacotes gráficos consistentes em todo o curso.',
        },
        {
          title: 'Fluxo de Alto Volume',
          desc: 'Organização de cronograma, revisões estruturadas e controle de qualidade para múltiplos módulos.',
        },
      ],
    },
    about: {
      eyebrow: '01 // SOBRE & GESTÃO',
      titleStart: 'CRIATIVO, TÉCNICO',
      titleAccent: '& GESTÃO DE PIPELINE',
      photoRole: 'Editor de Vídeo · Motion Designer',
      photoBadge: 'TRABALHO REMOTO',
      bioP1:
        'Henrique Neto atua desde 2020 reunindo edição de reels e criativos em volume, Motion Design 2D, produção de vídeos com IA e gestão de pós-produção.',
      bioP2:
        'Executa diretamente demandas de maior complexidade — reels para múltiplas contas, animações, VSLs, correção de cor, avatares com IA e projetos com múltiplas rodadas de refinamento.',
      bioP3:
        'Na gestão de produção, orienta editores, padroniza a qualidade técnica e visual das entregas e organiza pipelines para manter previsibilidade em alto volume.',
      formationsTitle: 'Formação Técnica',
      formations: [
        'Layer Lemonade — Motion Design Avançado',
        'Alura — Carreira de Edição Audiovisual',
        'Gaveta Filmes — Curso de Edição Rítmica',
      ],
      leadershipEyebrow: 'COMPETÊNCIAS DE EXECUÇÃO & COORDENAÇÃO',
      leadershipTitle: 'Edição Avançada · Motion Design · Supervisão de Pós-Produção',
      leadershipBlocks: [
        {
          tag: 'ALTO VOLUME',
          title: 'Produção em Alto Volume',
          points: [
            'Atendimento recorrente de múltiplas contas em reels e criativos.',
            '+100 cursos editados para plataformas como Kiwify e Hotmart.',
            'Gestão de demandas simultâneas e organização de pipeline.',
          ],
        },
        {
          tag: 'TÉCNICO',
          title: 'Edição Avançada & Motion',
          points: [
            'Motion Graphics 2D, composição visual, animações e VFX.',
            'Tratamento e sincronização de áudio, color grading e finalização.',
            'Integração de IA generativa ao fluxo tradicional de pós-produção.',
          ],
        },
        {
          tag: 'GESTÃO',
          title: 'Coordenação & Qualidade',
          points: [
            'Supervisão técnica e visual das entregas do time de edição.',
            'Orientação e padronização de qualidade para outros editores.',
            'Intervenção direta em demandas complexas e projetos críticos.',
          ],
        },
      ],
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
            { name: 'Criação de avatares digitais' },
            { name: 'Clone e reprodução de voz autorizada' },
            { name: 'Sincronização labial (Lip Sync)' },
            { name: 'Integração de IA na pós-produção' },
          ],
        },
      ],
      timelineTitle: 'Trajetória Profissional',
      timelinePeriod: 'Desde 2020',
      metrics: [
        {
          value: 'Desde 2020',
          label: 'Experiência Profissional',
          detail: 'Reels em volume, Motion Design, YouTube, anúncios e pós-produção.',
        },
        {
          value: '+100',
          label: 'Cursos Editados',
          detail: 'Produção em alto volume para Kiwify e Hotmart.',
        },
        {
          value: 'IA + Pipeline',
          label: 'Gestão & Inovação',
          detail: 'Avatares digitais, clone de voz autorizado e coordenação de equipe.',
        },
      ],
      jobs: [
        {
          id: 'producao-audiovisual',
          company: 'Operação de Infoprodutos & Educação Digital',
          role: 'Gerente de Produção de Vídeo',
          period: 'Início em 09/2024',
          responsibilities: [
            'Coordenação do setor audiovisual, supervisão de qualidade e orientação de editores.',
            'Produção com IA: avatares digitais, clone de voz autorizado e videoaulas.',
            'Gestão de pipeline de pós-produção e demandas complexas em alto volume.',
            'Otimização de processos operacionais e padronização de entregas.',
          ],
        },
        {
          id: 'freelancer',
          company: 'Atuação Independente',
          role: 'Editor de Vídeo & Motion Designer',
          period: 'Desde 2020',
          responsibilities: [
            'Edição recorrente em volume de reels e criativos para marcas e criadores.',
            'Edição de VSLs e cursos online para empresas de infoprodutos.',
            'Edição de canais do YouTube, gastronomia, publicidade e motion 2D.',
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
    portfolio: {
      eyebrow: '07 // ARQUIVO DE TRABALHOS',
      titleStart: 'PORTFÓLIO',
      titleAccent: 'COMPLETO',
      description:
        'Acervo real começando por redes sociais, publicidade e gastronomia — filtrável por categoria ou palavra-chave. Clique em qualquer vídeo para abrir o player.',
      searchPlaceholder: 'Buscar por projeto, cliente ou formato...',
      loadMore: 'Carregar mais projetos',
      showingCount: (shown, total) => `Exibindo ${shown} de ${total} projetos`,
      emptyState: 'Nenhum projeto encontrado para esse filtro.',
      watchBtn: 'Assistir',
      categories: {
        all: 'Todos',
        social: 'Redes Sociais',
        commercial: 'Publicidade',
        gastronomy: 'Gastronomia',
        motion: 'Motion Design',
        youtube: 'YouTube',
        ai: 'IA para Vídeo',
        courses: 'Cursos e Educação',
        vsl: 'VSLs / Direct Response',
        institutional: 'Institucionais',
        sports: 'Esportes',
        technology: 'Tecnologia',
        original: 'Projetos Autorais',
      },
    },
    aniko: {
      eyebrow: '08 // PROJETO AUTORAL',
      titleLine1: 'ANIKO',
      titleLine2: 'ANIMAÇÃO COM PROPÓSITO',
      description:
        'Projeto autoral de animação educativa infantil criado por Henrique Neto, com episódios curtos sobre rotina, higiene, empatia e inclusão — incluindo conteúdos voltados a crianças neurodivergentes e autistas.',
      watchEpisode: 'Assistir',
      showAll: 'Ver todos os 8 episódios',
      showLess: 'Mostrar menos',
    },
    contact: {
      eyebrow: '09 // CONTATO',
      titleStart: 'VAMOS CONVERSAR SOBRE',
      titleAccent: 'SEU PROJETO OU VAGA.',
      subtitle:
        'Entre em contato para edição recorrente de reels e criativos em volume, vagas em edição e motion design, produção com IA, VSLs ou gestão de pós-produção.',
      availability: 'Trabalho remoto · CLT, PJ ou projetos',
      whatsappBtn: 'Falar no WhatsApp',
      resumeBtn: 'Baixar currículo (PDF)',
      copyright: '© 2026 H.N VISUALS · Henrique Neto.',
    },
    modal: {
      close: 'Fechar',
      playAria: 'Reproduzir vídeo',
      pauseAria: 'Pausar vídeo',
      muteAria: 'Silenciar áudio',
      unmuteAria: 'Ativar áudio',
      fullscreenAria: 'Tela cheia',
      timelineAria: 'Linha do tempo do vídeo',
    },
    showreel: {
      eyebrow: 'SHOWREEL',
      titleStart: 'REEL DE',
      titleAccent: 'PRODUÇÃO',
      description: 'Seleção condensada de projetos reais.',
      playOverlay: 'REPRODUZIR SHOWREEL',
      mute: 'Mudo',
      audio: 'Áudio',
      playAria: 'Reproduzir Showreel',
      pauseAria: 'Pausar Showreel',
      fullscreenAria: 'Tela cheia',
      scrubAria: 'Linha do tempo do Showreel',
    },
  },
  en: {
    meta: {
      title: 'Henrique Neto — Video Editor & Motion Designer | Reels, Creatives & AI Video',
      htmlLang: 'en-US',
    },
    nav: {
      reels: 'Reels & Creatives',
      services: 'Services',
      aiLab: 'AI Video',
      directResponse: 'Direct Response',
      courses: 'Courses',
      about: 'About & Lead',
      portfolio: 'Archive',
      contact: 'Contact',
      menu: 'Menu',
      closeMenu: 'Close menu',
    },
    hero: {
      nameBadge: 'Henrique Neto · H.N Visuals',
      remoteBadge: 'Remote work',
      roles: ['VIDEO EDITOR', 'MOTION DESIGNER', 'REELS & POST-PRODUCTION'],
      titleLine1: 'Video Editor &',
      titleLine2: 'Motion Designer',
      positioning:
        'Reels & social media creatives. Motion design, AI video, and digital courses.',
      proofLine:
        'Since 2020 · high-volume recurring editing for multiple accounts · 100+ courses edited for Kiwify & Hotmart',
      description:
        'Focused on recurring high-volume social media reels and ad creatives for brands, agencies, and creators, alongside 2D Motion Design, AI video production, VSLs, and post-production management.',
      ctaWhatsapp: 'Message on WhatsApp',
      ctaWork: 'View Work',
      parallaxHintDesktop: 'Move cursor · 6-layer parallax',
      parallaxHintMobile: 'Touch or drag · 6-layer parallax',
      recDot: 'REC',
      cameraSpecs: 'F3.3 / ISO 400',
      fps: '4K 60FPS',
      timecode: '00:00:00:00',
      obstacleTitle: 'Track obstacle',
      dimensions: [
        { tag: 'CREATIVE', desc: 'High-volume reels, storytelling, 2D motion design, and visual direction.' },
        { tag: 'TECHNICAL', desc: 'Advanced post-production, AI video workflows, animation, and color grading.' },
        { tag: 'LEADERSHIP', desc: 'Pipeline management, quality supervision, and reliable delivery cadence.' },
      ],
    },
    reelsShowcase: {
      eyebrow: '02 // REELS & CREATIVES',
      titleStart: 'REELS & CREATIVES',
      titleAccent: 'AT SCALE',
      subtitle:
        'Recurring high-volume editing for brands, agencies, and creators — handling multiple accounts simultaneously with consistent visual identity, retention pacing, and dependable calendar cadence.',
      ctaWhatsapp: 'Inquire on WhatsApp',
      seeAllArchive: 'Browse in archive',
    },
    services: {
      eyebrow: '03 // SERVICES',
      titleStart: 'HOW I CAN SUPPORT',
      titleAccent: 'YOUR PRODUCTION',
      subtitle:
        'Remote availability for recurring monthly retainers, full-time roles, and project work — from continuous multi-account reels production to post-production supervision.',
      viewExamples: 'View examples',
      viewManagement: 'View management & bio',
      cardCta: 'Inquire on WhatsApp',
      retainerEyebrow: 'MONTHLY RETAINERS & PROJECTS',
      retainerTitle: 'Need consistent reels output or senior post-production support?',
      retainerCta: 'Chat on WhatsApp',
      items: [
        {
          id: 'reels-social',
          badge: 'RECURRING · HIGH VOLUME',
          title: 'Reels & Social Media Creatives',
          desc: 'High-volume recurring editing for brands, agencies, and creators, handling multiple accounts simultaneously with consistent identity and content-calendar cadence.',
          placeholderNote: '[INSERIR: volume/prazo]',
          portfolioCategory: 'social',
        },
        {
          id: 'motion-design',
          badge: 'AFTER EFFECTS 2D',
          title: 'Motion Design',
          desc: 'Animated intros, 2D animations, kinetic typography, animated collages, and motion graphics packages.',
          placeholderNote: '[INSERIR: volume/prazo]',
          portfolioCategory: 'motion',
        },
        {
          id: 'ai-video',
          badge: 'AI + POST-PRODUCTION',
          title: 'AI Video Production',
          desc: 'Digital avatars, authorized voice cloning, Lip Sync, and AI-powered online lessons finished with traditional editing.',
          placeholderNote: '[INSERIR: volume/prazo]',
          portfolioCategory: 'ai',
        },
        {
          id: 'courses-infoproducts',
          badge: 'HOTMART · KIWIFY',
          title: 'Courses & Digital Products',
          desc: 'Lesson editing, full course modules, masterclasses, and funnel videos with clean visual standards.',
          placeholderNote: '[INSERIR: volume/prazo]',
          portfolioCategory: 'courses',
        },
        {
          id: 'ads-direct-response',
          badge: 'VSLS & ADS',
          title: 'Ads & Direct Response',
          desc: 'VSLs, sales videos, and performance creatives engineered for retention and hook testing variations.',
          placeholderNote: '[INSERIR: volume/prazo]',
          portfolioCategory: 'vsl',
        },
        {
          id: 'post-management',
          badge: 'PIPELINE & TEAM',
          title: 'Post-Production Management',
          desc: 'Workflow setup, quality standards, technical review, and team delivery coordination.',
          placeholderNote: '[INSERIR: volume/prazo]',
        },
      ],
    },
    aiLab: {
      eyebrow: '04 // AI CLONES & VIDEO',
      titleStart: 'AI CLONES &',
      titleAccent: 'VIDEO PRODUCTION',
      subtitle:
        'Realistic digital clones (AI avatar, authorized voice clone, Lip Sync, and new environments) built from short reference footage — always finished with manual Premiere Pro editing.',
      compareCalloutLabel: 'REAL COMPARISON — AI CLONE:',
      compareCalloutText:
        'On the left, the real person recorded on camera. On the right, an AI-generated clone (face, authorized voice, gestures, and new environment) integrated into manual editing.',
      originalLabel: '01. Real Person — Reference Footage',
      originalBadge: 'ORIGINAL · CAMERA',
      originalNoteTitle: 'Real reference recording',
      originalDesc:
        'A short camera clip used to map facial expressions and build the AI avatar clone and authorized voice.',
      cloneLabel: '02. AI Clone — AI Avatar, Voice & Scene',
      cloneBadge: 'AI CLONE',
      cloneNoteTitle: 'AI clone result + manual post-production',
      cloneDesc:
        'Digital AI clone (visuals, Lip-Synced voice, and new environment) finished in Premiere Pro with cuts, score, B-roll, and captions.',
      avatarAdEyebrow: 'AI COMMERCIAL AVATAR · PHOTO → AI VIDEO',
      avatarAdTitle: 'AI Avatar Creation for Commercials',
      avatarAdSubtitle:
        'Turning a single still photograph into a realistic digital presenter for vertical 9:16 advertising and commercial videos.',
      avatarAdPhotoLabel: '01. Original Reference Photograph',
      avatarAdPhotoBadge: 'ORIGINAL PHOTO',
      avatarAdPhotoDesc:
        'Single still photograph used as the base reference to preserve facial features and natural likeness.',
      avatarAdVideoLabel: '02. Final Commercial Video with AI Avatar',
      avatarAdVideoBadge: 'AI AVATAR · AD',
      avatarAdVideoDesc:
        'Commercial spot generated with an AI digital avatar from the original photo, ready for ad campaigns and social feeds.',
      workflowTitle: 'AI PRODUCTION WORKFLOW (SCRIPT · VOICE CLONE · AVATAR · EDITING)',
      workflowSteps: [
        { code: '01', label: 'Script & Reference' },
        { code: '02', label: 'Avatar Creation' },
        { code: '03', label: 'Authorized Voice Clone' },
        { code: '04', label: 'Visual Environment' },
        { code: '05', label: 'Lip Sync Alignment' },
        { code: '06', label: 'Manual Edit & Motion' },
        { code: '07', label: 'Platform Delivery' },
      ],
    },
    directResponse: {
      eyebrow: '05 // DIRECT RESPONSE & VSLS',
      titleStart: 'VSLS & PERFORMANCE',
      titleAccent: 'AD CREATIVES',
      subtitle:
        'Alongside social media reels and creatives, I also edit VSLs and sales videos structured for retention and clear offer presentation.',
      disclaimer:
        'Scope focused strictly on audiovisual execution (editing, pacing, retention, and motion graphics), not copywriting or paid media buying.',
      capabilities: [
        {
          title: 'VSLs & Sales Videos',
          desc: 'Structured narrative edits with retention pacing, contextual B-roll, and emphasis subtitles.',
        },
        {
          title: 'Performance Creatives',
          desc: 'Dynamic ad spots and hook variations designed for visual clarity and commercial impact.',
        },
        {
          title: 'Commercial Motion',
          desc: 'Kinetic typography, graphic callouts, and 2D animation applied to persuasive storytelling.',
        },
        {
          title: 'Pacing & Retention',
          desc: 'Sharp cuts, sound design, and visual hierarchy tailored for both mobile and desktop feeds.',
        },
      ],
      watchCase: 'Watch Case',
      caseLabels: {
        role: 'Role',
        deliverable: 'Deliverable',
        objective: 'Objective',
        editingDecision: 'Editing Decision',
        result: 'Result',
      },
    },
    coursesSection: {
      eyebrow: '06 // COURSES & DIGITAL PRODUCTS',
      titleStart: 'HIGH-VOLUME EDITING FOR',
      titleAccent: 'KIWIFY & HOTMART',
      subtitle:
        'Hands-on production of online courses, masterclasses, and educational content with clear pacing, explainer graphics, and end-to-end visual consistency.',
      proofBadge: '100+ courses edited for Kiwify & Hotmart',
      seeAllBtn: 'View all course projects in archive',
      pillars: [
        {
          title: 'Instructional Pacing',
          desc: 'Clean cuts, audio treatment, and visual callouts structured to keep students engaged.',
        },
        {
          title: 'Module Packaging & Bumpers',
          desc: 'Animated intros, lower thirds, and cohesive graphic templates across every module.',
        },
        {
          title: 'Scalable Delivery',
          desc: 'Organized timelines, structured revisions, and quality control across high-volume courses.',
        },
      ],
    },
    about: {
      eyebrow: '01 // ABOUT & MANAGEMENT',
      titleStart: 'CREATIVE, TECHNICAL',
      titleAccent: '& PIPELINE LEADERSHIP',
      photoRole: 'Video Editor · Motion Designer',
      photoBadge: 'REMOTE WORK',
      bioP1:
        'Since 2020, Henrique Neto has combined high-volume reels & social creative editing, 2D Motion Design, AI video production, and post-production management.',
      bioP2:
        'Directly executes high-complexity deliverables — multi-account reels, animations, VSLs, color grading, AI avatars, and multi-revision projects.',
      bioP3:
        'In production management, mentors editors, enforces technical and visual quality standards, and organizes pipelines for reliable scale.',
      formationsTitle: 'Technical Training',
      formations: [
        'Layer Lemonade — Advanced Motion Design',
        'Alura — Audiovisual Editing Career Track',
        'Gaveta Filmes — Rhythmic Editing Course',
      ],
      leadershipEyebrow: 'EXECUTION & COORDINATION COMPETENCIES',
      leadershipTitle: 'Senior Video Editing · Motion Design · Post-Production Supervision',
      leadershipBlocks: [
        {
          tag: 'SCALE',
          title: 'High-Volume Production',
          points: [
            'Recurring multi-account social media reels & ad creatives.',
            '100+ online courses edited for Kiwify and Hotmart.',
            'Simultaneous deadline management and pipeline organization.',
          ],
        },
        {
          tag: 'TECHNICAL',
          title: 'Advanced Editing & Motion',
          points: [
            '2D Motion Graphics, visual compositing, animation, and VFX.',
            'Audio cleanup and sync, color grading, and finishing.',
            'Integrating generative AI into traditional post-production.',
          ],
        },
        {
          tag: 'LEADERSHIP',
          title: 'Coordination & Quality',
          points: [
            'Technical and visual quality supervision of team editing deliverables.',
            'Guidance and standardization for fellow video editors.',
            'Direct intervention on complex and high-revision projects.',
          ],
        },
      ],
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
            { name: 'Authorized voice cloning & synthesis' },
            { name: 'Lip Sync alignment' },
            { name: 'AI integration in post-production' },
          ],
        },
      ],
      timelineTitle: 'Career Timeline',
      timelinePeriod: 'Since 2020',
      metrics: [
        {
          value: 'Since 2020',
          label: 'Professional Experience',
          detail: 'High-volume reels, Motion Design, YouTube, ad creatives, and post-production.',
        },
        {
          value: '100+',
          label: 'Courses Edited',
          detail: 'High-volume educational production for Kiwify and Hotmart.',
        },
        {
          value: 'AI + Pipeline',
          label: 'Management & Innovation',
          detail: 'Digital avatars, authorized voice cloning, and team coordination.',
        },
      ],
      jobs: [
        {
          id: 'producao-audiovisual',
          company: 'Digital Education & Infoproducts Operation',
          role: 'Video Production Manager',
          period: 'Started 09/2024',
          responsibilities: [
            'Video department coordination, quality supervision, and editor guidance.',
            'AI production: digital avatars, authorized voice cloning, and online lessons.',
            'Post-production pipeline management and complex high-volume deliveries.',
            'Operational process optimization and delivery standardization.',
          ],
        },
        {
          id: 'freelancer',
          company: 'Independent Practice',
          role: 'Video Editor & Motion Designer',
          period: 'Since 2020',
          responsibilities: [
            'High-volume recurring reels and ad creatives for brands and creators.',
            'VSL and online course editing for digital product companies.',
            'YouTube channels, gastronomy, commercials, and 2D motion design.',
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
    portfolio: {
      eyebrow: '07 // WORK ARCHIVE',
      titleStart: 'COMPLETE',
      titleAccent: 'PORTFOLIO',
      description:
        'Real work archive starting with social media, advertising, and gastronomy — filterable by category or keyword. Click any video to open the player.',
      searchPlaceholder: 'Search by project, client, or format...',
      loadMore: 'Load more projects',
      showingCount: (shown, total) => `Showing ${shown} of ${total} projects`,
      emptyState: 'No projects matched this filter.',
      watchBtn: 'Watch',
      categories: {
        all: 'All Work',
        social: 'Social Media',
        commercial: 'Advertising',
        gastronomy: 'Gastronomy',
        motion: 'Motion Design',
        youtube: 'YouTube',
        ai: 'AI Video',
        courses: 'Courses & Education',
        vsl: 'VSLs / Direct Response',
        institutional: 'Institutional',
        sports: 'Sports',
        technology: 'Technology',
        original: 'Original Projects',
      },
    },
    aniko: {
      eyebrow: '08 // ORIGINAL PROJECT',
      titleLine1: 'ANIKO',
      titleLine2: 'ANIMATION WITH PURPOSE',
      description:
        'An original educational children’s animation project created by Henrique Neto, featuring short episodes about daily routines, hygiene, empathy, and inclusion — including content tailored for neurodivergent and autistic children.',
      watchEpisode: 'Watch',
      showAll: 'Show all 8 episodes',
      showLess: 'Show less',
    },
    contact: {
      eyebrow: '09 // CONTACT',
      titleStart: 'LET’S DISCUSS YOUR',
      titleAccent: 'PROJECT OR ROLE.',
      subtitle:
        'Reach out for recurring high-volume reels and social creatives, video editing & motion design roles, AI video production, VSLs, or post-production management.',
      availability: 'Remote work · Full-time, contract, or project-based',
      whatsappBtn: 'Message on WhatsApp',
      resumeBtn: 'Download Resume (PDF)',
      copyright: '© 2026 H.N VISUALS · Henrique Neto.',
    },
    modal: {
      close: 'Close',
      playAria: 'Play video',
      pauseAria: 'Pause video',
      muteAria: 'Mute audio',
      unmuteAria: 'Unmute audio',
      fullscreenAria: 'Fullscreen',
      timelineAria: 'Video timeline',
    },
    showreel: {
      eyebrow: 'SHOWREEL',
      titleStart: 'PRODUCTION',
      titleAccent: 'SHOWREEL',
      description: 'Curated highlight reel of real projects.',
      playOverlay: 'PLAY SHOWREEL',
      mute: 'Muted',
      audio: 'Audio',
      playAria: 'Play Showreel',
      pauseAria: 'Pause Showreel',
      fullscreenAria: 'Fullscreen',
      scrubAria: 'Showreel timeline',
    },
  },
};
