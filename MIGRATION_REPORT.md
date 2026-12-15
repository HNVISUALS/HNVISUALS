# MIGRATION REPORT — HENRIQUE NETO EDIT

> **Data:** 15/12/2026  
> **Origens Preservadas Intactas:** `C:\beckup do disco d\MEU SITE PORT`, `C:\beckup do disco d\vídeos port` e `e:\MEU NOVO PORTIFÓLIO\VIDEOS`  
> **Destino do Novo Projeto:** `e:\MEU NOVO PORTIFÓLIO\SITE`

---

## 1. Materiais Encontrados
- **Projeto do Site Antigo (`C:\beckup do disco d\MEU SITE PORT`):**
  - 56 arquivos de vídeo em `public/videos/` (`video-tv-site.mp4`, `ai-demo/` com 2 vídeos, `aniko/` com 9 vídeos, `billboard/` com 9 vídeos, `commercials/` com 7 vídeos, `courses/` com 8 vídeos, `shorts/` com 7 vídeos, `vsl/` com 10 vídeos, `youtube/` com 3 vídeos).
  - Fotografia pessoal original: `public/images/henrique-neto-profile.jpg` (287 KB).
  - Logo oficial ANIKO: `public/images/aniko/logo.jpeg` (81 KB).
  - Código-fonte React/Vite com implementação original do Banner (`Hero.tsx`), animação `Bouncing Ball` (`Hero.tsx` + `main.css`), comparativo IA (`AiShowcase.tsx`), dados de contatos reais (WhatsApp, e-mail, João Pessoa/PB) e formações (*Layer Lemonade*, *Alura*, *Gaveta Filmes*).
- **Workspace Novo (`e:\MEU NOVO PORTIFÓLIO\VIDEOS`):**
  - 41 vídeos, sendo ~18 inéditos (`Plugou`, `Philipéia`, `Squeeze`, `Panda Burguer`, `Eleve Pizzaria`, `Trattoria di Camillis`, `Colégio Mar e Sol`) e ~23 já presentes no acervo do site antigo.
- **Backup Bruto (`C:\beckup do disco d\vídeos port`):**
  - Projetos editáveis (`.prproj`, `.aep`), rascunhos duplicados e peças gráficas estáticas (`.png`, `.pdf`, `.jpg` de campanhas impressas).

---

## 2. Materiais Migrados
- **Fotografia Pessoal:** Copiada byte-a-byte sem qualquer alteração para `SITE/public/images/henrique-neto-profile.jpg` e exibida na seção **Sobre** (`AboutSection.tsx`).
- **Logo ANIKO:** Copiada byte-a-byte para `SITE/public/images/aniko/logo.jpeg` e exibida na seção **ANIKO** (`AnikoSection.tsx`).
- **Banner Principal:** `video-tv-site.mp4` otimizado em `SITE/public/media/hero/video-tv-site.mp4` + `hero-tv.webp`, reproduzindo fielmente o viewfinder `aspect-video`, `object-cover`, 4 cantoneiras, HUD discreto e loop silencioso do site antigo (`HeroSection.tsx`).
- **Vídeos Consolidados & Deduplicados:** 57 projetos catalogados em `SITE/src/data/portfolio.ts` + 9 episódios completos do ANIKO + 2 vídeos do comparativo real de IA (`romulo-original.mp4` vs. `romulo-ai-clone.mp4`) + Showreel compilado (`showreel_2026.mp4`). Todos convertidos em H.264 com `-movflags +faststart` e acompanhados de thumbnails `.webp` em `SITE/public/media/thumbnails/`.

---

## 3. Materiais Não Utilizados e Motivos
- **Duplicatas entre `MEU SITE PORT` e `e:\MEU NOVO PORTIFÓLIO\VIDEOS`:** Vídeos idênticos (`efeso`, `kotor`, `aniko/*`, `icasa`, `animacao_colegio`, `intro_cafe_e_prosa`, `memecoin`, `vsls`) foram mantidos em cópia única para evitar redundância.
- **Versões rascunho/intermediárias (`v01` quando existe `v02`/`v04`, arquivos `sem trilha.mp4`, `mix audio.mp4`, `.prproj`, `.aep`, `.rar`):** Preservados no backup original, excluídos do site por serem arquivos de trabalho ou versões anteriores.
- **Peças estáticas impressas (`.pdf`, `.png` de política/shows em `vídeos port/port/`):** Preservadas no backup; não incluídas na galeria audiovisual para manter foco em vídeo e motion design.

---

## 4. Implementação da Animação Bouncing Ball
- **Fidelidade:** Reproduzida em `SITE/src/index.css` (`@keyframes horizontalDampedBounce` + `.hero-horizontal-bouncing-ball`) e `SITE/src/components/HeroSection.tsx`.
- **Comportamento preservado:** Ciclo de **5 segundos** (`cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite`), 4 quiques amortecidos (`34px → 24px → 12px → 4px → rolagem`), *squash & stretch* físico e salto sobre o obstáculo losangular em `left-[38%]`, adaptado à paleta laranja `#FF6500` e com respeito automático a `prefers-reduced-motion`.

---

## 5. Categorias e Seções Estruturadas
- **Destaque Estratégico:** `DIRECT RESPONSE & PERFORMANCE CREATIVES` (VSLs, criativos, Hotmart/Kiwify, motion comercial — com nota explícita de atuação estritamente audiovisual).
- **10 Categorias Profissionais no Portfólio:** Publicidade e Comerciais · Gastronomia · Redes Sociais · YouTube · Vídeos Institucionais · VSLs · Cursos e Educação · Motion Design · Inteligência Artificial · Projetos Autorais.
- **AI Video Production:** Comparativo real Antes/Depois + fluxo visual em 7 etapas + pilares profissionais (sem nomes fictícios de ferramentas de IA).
- **Creative Leadership, Advanced Editing & High-Volume:** Posicionamento nas 3 dimensões (`CREATIVE · TECHNICAL · LEADERSHIP`), competências de coordenação/supervisão, softwares categorizados com níveis reais e trajetória profissional.

---

## 6. Funcionalidades Bilíngues (`PT | EN`)
- Sistema centralizado em `SITE/src/i18n/translations.ts` e `SITE/src/i18n/LanguageContext.tsx`.
- Seletor **`PT | EN`** fixo no cabeçalho (desktop e mobile), tradução integral sem mistura de idiomas, persistência em `localStorage` e atualização de URL (`/pt` e `/en`).

---

## 7. Testes Realizados e Pendências
- **Build de Produção:** `tsc -b && vite build` executado sem erros (`0` erros de TypeScript/Vite).
- **Verificação Visual em Navegador:** Inspeção em desktop (`1440×900`) e mobile (`375×812`) do servidor local `http://localhost:5173/`.
- **Pendências para Confirmação de Henrique:**
  1. Confirmar referência exata de anos de experiência exibida nos cartões sinalizados com `*` (`7 Anos` Motion / `6 Anos` Edição vs. datas do currículo).
  2. Caso deseje adicionar links reais de LinkedIn, Behance ou Instagram no rodapé, fornecer as URLs oficiais (removemos links genéricos para não apontar para páginas vazias).
