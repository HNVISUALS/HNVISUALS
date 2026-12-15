# RESEARCH AND TECHNICAL PLAN — HENRIQUE NETO EDIT

> **Projeto:** Portfólio Profissional Audiovisual — Henrique Neto Edit (`VIDEO EDITOR • MOTION DESIGNER • CREATIVE PRODUCER`)  
> **Direção de Arte:** Industrial Cinematic / Creative Studio (`#111111` Carvão, `#202020` Grafite, `#FF6500` Laranja Assinatura)  
> **Stack:** Vite + React 19 + TypeScript + Tailwind CSS v4 + GSAP (`ScrollTrigger`, `SplitText`, `Flip`) + Lenis + Motion (`motion/react`) + React Three Fiber (lazy-loaded)

---

## 1. Análise dos Repositórios Estudados

| Repositório | Licença | Avaliação Técnica & Decisão |
| :--- | :--- | :--- |
| **`greensock/GSAP`** | GreenSock Standard ("No Charge" — 100% gratuito incl. `ScrollTrigger`, `SplitText`, `Flip`) | **ADOTADO (Core).** `SplitText` reescrito (-50% peso, acessibilidade + `mask: "lines"`), `ScrollTrigger` com `scrub`/`pin` e `useGSAP` para cleanup seguro em React 19. |
| **`darkroomengineering/lenis`** | MIT | **ADOTADO (Core).** Smooth scroll com inércia cinematográfica mantendo `position: sticky` e a11y. Sincronizado ao `gsap.ticker` em um único loop `RAF`. |
| **`motiondivision/motion`** | MIT | **ADOTADO (Core).** `motion/react` para `AnimatePresence`, `layoutId`, `useMotionValue` + `useSpring` (botões magnéticos e player modal). |
| **`pmndrs/react-three-fiber`** | MIT | **ADOTADO (Pontual / Lazy).** `@react-three/fiber` v9 (compatível com React 19) carregado via `React.lazy` apenas para o elemento 3D industrial da abertura/viewport com `dpr={[1, 2]}`. |
| **`DavidHDev/react-bits`** | MIT + Commons Clause | **REFERÊNCIA ADAPTADA.** Inspiração para textura `Noise` (film grain), `Magnet` e inclinação especular `TiltedCard`, reescritos com estética industrial própria. |
| **`itsjwill/motion-primitives-website`** | Open-Source (MIT ecossistema) | **REFERÊNCIA ADAPTADA.** Padrões de `TextEffect` e `Magnetic` desacoplados de estilos genéricos. |
| **`magicuidesign/magicui`** | MIT (Core) | **REFERÊNCIA SELETIVA.** Estrutura de faixa *Marquee* contínua para créditos/clientes e revelação sutil sem efeitos neon. |
| **`aceternity/aceternity-ui`** | Aceternity License (Proprietária — uso em produto final) | **REFERÊNCIA CONCEITUAL.** Mecânica de *Spotlight* direcional e máscaras SVG/CSS sem copiar blocos SaaS. |
| **`theatre-js/theatre`** | Apache 2.0 | **AVALIADO / DESCARTADO NA V1.** `@theatre/core` + `@theatre/studio` adicionam peso desnecessário para um único elemento 3D pontual; `GSAP` + `useFrame` resolve com menor bundle. |

---

## 2. Inventário Completo dos Vídeos Reais

Todos os **42 arquivos** originais na raiz (`video-tv-site.mp4`) e em `VIDEOS/` foram inspecionados via `ffprobe` (resolução, duração, FPS, codec, áudio) e amostragem visual de keyframes (`ffmpeg`). Os originais permanecem intactos; versões otimizadas H.264 (`-movflags +faststart`) e thumbnails WebP são geradas em `public/media/`.

| # | Arquivo Original | Pasta | Duração | Resolução | Proporção | Categoria Classificada | Uso no Site |
| :- | :--- | :--- | :-: | :-: | :-: | :--- | :--- |
| 1 | `video-tv-site.mp4` | Raiz | 10.4s | 1920×978 | ~1.96:1 | Identidade / Hero | **Abertura Cinematográfica (Hero)** |
| 2 | `memecoin_video_ingles.mp4` | `ANÚNCIO DE CRIPTO` | 43.5s | 1080×1920 | 9:16 | Publicidade / Motion / IA | Galeria Comercial + Showreel |
| 3 | `[Plugou] - 3 lugares v01.mp4` | `Plugou` | 79.5s | 1080×1920 | 9:16 | Reels e Social Media | Galeria Social Media |
| 4 | `vídeo plugou [Plugou] - Estudo de Viabilidade v01.mp4` | `Plugou` | 27.1s | 2160×3840 | 9:16 (4K) | Publicidade e Comerciais | Galeria Comercial + Showreel |
| 5 | `[Philipéia] - Grupo de apoio V02.mp4` | `Philipéia` | 38.3s | 1080×1920 | 9:16 | Reels e Social Media | Galeria Social Media |
| 6 | `[Philipéia] - Pequenas Felicidades v02.mp4` | `Philipéia` | 64.4s | 1080×1920 | 9:16 | Reels e Social Media | Galeria Social Media |
| 7 | `[Philipéia] - Vlog v03.mp4` | `Philipéia` | 131.0s | 1080×1920 | 9:16 | Reels e Social Media | Galeria Social Media |
| 8 | `[Squeeze] - Black v02.mp4` | `Squeeze` | 46.2s | 1080×1920 | 9:16 | Publicidade e Comerciais | Galeria Comercial + Showreel |
| 9 | `[Squeeze] - Entrevista com as crianças v02.mp4` | `Squeeze` | 75.2s | 1080×1920 | 9:16 | Reels e Social Media | Galeria Social Media |
| 10 | `[Squeeze] - Montagem milkshake v05.mp4` | `Squeeze` | 24.1s | 1080×1920 | 9:16 | Restaurantes e Gastronomia | Galeria Comercial + Showreel |
| 11 | `[Squeeze] - O que torna um squeeze v03.mp4` | `Squeeze` | 81.1s | 1080×1920 | 9:16 | Publicidade e Comerciais | Galeria Comercial |
| 12 | `Trattoria de Camillis v04.mp4` | `TATTORIA DI CAMILLIS` | 25.3s | 1080×1920 | 9:16 | Restaurantes e Gastronomia | Galeria Comercial + Showreel |
| 13 | `[Trattoria] - Receitas da Nonna V02.mp4` | `TATTORIA DI CAMILLIS` | 38.7s | 1080×1920 | 9:16 | Restaurantes e Gastronomia | Galeria Comercial |
| 14 | `[Trattoria] - Sugestão do Chef v04.mp4` | `TATTORIA DI CAMILLIS` | 22.7s | 1080×1920 | 9:16 | Restaurantes e Gastronomia | Galeria Comercial |
| 15 | `[Panda] - A origem V02.mp4` | `Panda Burguer` | 34.7s | 1080×1920 | 9:16 | Restaurantes e Gastronomia | Galeria Comercial + Showreel |
| 16 | `[Panda] - Black friday v01.mp4` | `Panda Burguer` | 28.1s | 1080×1920 | 9:16 | Publicidade e Comerciais | Galeria Comercial |
| 17 | `[Panda] - Funcionamento novos dias v02.mp4` | `Panda Burguer` | 30.4s | 1080×1920 | 9:16 | Reels e Social Media | Galeria Social Media |
| 18 | `[Eleve] - Dicas V02.mp4` | `ELEVE PIZZARIA` | 78.9s | 1080×1920 | 9:16 | Restaurantes e Gastronomia | Galeria Comercial |
| 19 | `[Eleve] - Mais de 50 sabores v01.mp4` | `ELEVE PIZZARIA` | 29.3s | 1080×1920 | 9:16 | Restaurantes e Gastronomia | Galeria Comercial |
| 20 | `gabriel_restaurante.mp4` | `GASTRONOMIA` | 202.5s | 1080×1920 | 9:16 | Restaurantes e Gastronomia | Galeria Comercial |
| 21 | `video_prediletto.mp4` | `GASTRONOMIA` | 66.6s | 1080×1920 | 9:16 | Restaurantes e Gastronomia | Galeria Comercial |
| 22 | `efeso.mp4` | `YOTUBE DE VIAGEM` | 47.3s | 1920×1080 | 16:9 | YouTube e Viagens | **Case Especial Travel + Showreel** |
| 23 | `kotor.mp4` | `YOTUBE DE VIAGEM` | 75.6s | 1920×1080 | 16:9 | YouTube e Viagens | **Case Especial Travel (Intro + Ep.)** |
| 24 | `copia_de_vsl_petry_site_v02.mp4` | `VSL GERAL` | 261.0s | 1920×1080 | 16:9 | VSLs e Infoprodutos | Seção VSL & Digital Content |
| 25 | `vsl_site_-_tremidao.mp4` | `VSL GERAL` | 96.0s | 1920×1080 | 16:9 | VSLs e Infoprodutos | Seção VSL & Digital Content |
| 26 | `vsl_visao_mochileira.mp4` | `VSL GERAL` | 103.1s | 1920×1080 | 16:9 | VSLs e Infoprodutos | Seção VSL & Digital Content |
| 27 | `vsl_reels_ia_analytics.mp4` | `VSL GERAL` | 123.9s | 1080×1920 | 9:16 | Inteligência Artificial / VSL | **Seção AI Video Production** |
| 28 | `exemplo_de_aula_02.mp4` | `EDIÇÃO DE AULAS` | 160.7s | 1920×1080 | 16:9 | VSLs e Infoprodutos | Seção VSL & Digital Content |
| 29 | `icasa_institucional.mp4` | `Motions em geral` | 30.0s | 1920×1080 | 16:9 | Motion Design / Institucional | **Seção Motion Design + Showreel** |
| 30 | `animacao_colegio.mp4` | `Motions em geral` | 19.3s | 1080×1080 | 1:1 | Motion Design / Animações | **Seção Motion Design** |
| 31 | `intro_cafe_e_prosa.mp4` | `Motions em geral` | 23.0s | 1080×1320 | 9:11 | Motion Design / Animações | **Seção Motion Design** |
| 32 | `[Mar e sol] - Culminância literária v02.mp4` | `Colégio Mar e Sol` | 74.6s | 1920×1080 | 16:9 | Conteúdos Institucionais | Galeria YouTube/Institucional |
| 33 | `[Mar e sol] - Culminância literária.mp4` | `Colégio Mar e Sol` | 74.6s | 1920×1080 | 16:9 | Conteúdos Institucionais | *Versão v01 (preservada nos originais)* |
| 34–42 | `aniko_apresentacao.mp4`, `aniko_penguin_loop.mp4`, `ben10_exame_sangue.mp4`, `bluey_escovar_dentes.mp4`, `bob_sponja_almoco.mp4`, `chase_alexandre_filho.mp4`, `daniel_tigre_dentista.mp4`, `goku_responsabilidade_forca.mp4`, `jessie_ida_ao_banheiro.mp4` | `ANIKO` | 10.1s–77.3s | 1080×1920 / 1080×1080 | 9:16 / 1:1 | Projetos Autorais / Animações | **Seção Especial ANIKO (Animação com Propósito)** |

---

## 3. Estratégia de Otimização e Organização (`/public/media/`)

- **Showreel Compilado (`public/media/showreel/showreel_2026.mp4`):** Montagem dinâmica de ~48s gerada via `ffmpeg` a partir de trechos reais de Publicidade (`Plugou`, `Squeeze`), Gastronomia (`Trattoria`, `Panda`), Viagens (`Efeso`, `Kotor`), Motion (`Icasa`, `Café e Prosa`), IA (`IA Analytics`) e Projeto Autoral (`ANIKO`).
- **Versões Web Otimizadas:** H.264 (`libx264`, `-crf 24`, `-preset fast`, `-movflags +faststart`), escaladas para no máximo `720px` de largura nos vídeos verticais e `1280px` nos horizontais para reprodução instantânea no navegador.
- **Thumbnails WebP:** Extraídas em resolução otimizada (`public/media/thumbnails/*.webp`) para garantir *zero* downloads de vídeo até o usuário interagir (hover preview ou clique no *Screening Room*).
