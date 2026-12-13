---
project: DEYVID ALVES // AKIRA Portfolio
updated: 2026-12-13
version: 2.0.0
---

# Constitution do Projeto

## 1. Visão & Propósito
Portfólio pessoal de engenharia de software de **Deyvid Alves (`AKIRA`)**, projetado para combinar identidade visual editorial escura em 4 estágios cromáticos distintos, áudio contínuo entre páginas e navegação bilíngue (`PT / EN`) com visão executiva rápida e download de currículo para recrutadores, publicado estaticamente no GitHub Pages.

---

## 2. Stack & Fronteiras Tecnológicas
- **Runtime / Linguagem:** TypeScript (`astro/tsconfigs/strict`, `@/*` → `src/*`), Node `22` (CI GitHub Actions).
- **Framework Principal:** Astro `^7.4.7` (`output: 'static'`, `i18n` nativo com `defaultLocale: 'pt'`, `locales: ['pt', 'en']`, `prefixDefaultLocale: false`, `<ClientRouter />`).
- **Estilização:** Tailwind CSS v4 (`@tailwindcss/vite` `^4.0.9`) + Tokens CSS semânticos (`@theme inline` em `src/styles/global.css`) + paletas por estágio em `src/styles/themes.css` + LightningCSS + `inlineStylesheets: 'always'`.
- **Animações & Mídia:**
  - `astro-icon` (`^1.2.0` com `@iconify-json/devicon` e `@iconify-json/simple-icons`).
  - Áudio nativo HTML5 (`<audio preload="none">`) + Web Audio API (`AnalyserNode`) + `MediaSession` + `public/sw.js` (`portfolio-cache-v5`).
  - Canvas 2D leve na Home (`#cosmicStarfieldCanvas`) e em Projetos (`#projectsDotsCanvas`), além de atmosferas CSS puras em Sobre (`.about-ambient-stage`) e Contato (`.contact-ambient-stage`).
  - `sharp` para otimização local de imagens sob demanda (`public/images/bastidores/*.webp`).
- **Conteúdo & Dados:** Astro Content Collections (`src/content/projects/*.md` validado via Zod em `src/content.config.ts`) e módulos tipados em `src/shared/config/` (`profile.ts`, `careerTrack.ts`, `playlist.ts`) + `src/shared/i18n/ui.ts`.
- **Build & Pós-processamento:** `astroHtmlCompressIntegration()` com `html-minifier-terser` (`collapseWhitespace`, `minifyCSS`, `minifyJS`) e `voidCacheHeadersPlugin()`.
- **Proibições Explícitas:**
  - Não introduzir frameworks SPA pesados (React/Vue/Redux) para UI que já funciona com Astro estático + TypeScript vanilla leve.
  - Não alterar as paletas dos estágios internos (`video` `#0e0e10`, `902085` carmesim-obsidiana, `1396090` V2 Neo-Noir Sangue `#0b0b0e`, `607758` ciano/âmbar) nem quebrar a tipografia configurada (`Cinzel`, `Plus Jakarta Sans`, `JetBrains Mono`, `Shippori Mincho`).
  - Não usar fontes externas via CDN (Google Fonts CDN em runtime) no app de produção — manter as 4 fontes self-hosted em `src/assets/fonts/`.
  - Não expor dados pessoais sensíveis além dos canais públicos autorizados nem depender de backend próprio em produção.

---

## 3. Princípios Arquiteturais & Técnicas Protegidas
1. **Base-Path Agnóstico:** todo caminho de ativo em `public/` (`audio/*`, `cv/*`, `images/bastidores/*`) ou rota interna DEVE passar por `withBase()` (`src/shared/routing/paths.ts`) ou `getLocalizedRoute()` (`src/shared/i18n/ui.ts`) para funcionar tanto na raiz quanto sob `--base` no GitHub Pages.
2. **Persistência de Áudio & SW Seguro:**
   - `<MusicPlayer />` deve permanecer montado fora de `<main>` com `transition:persist="site-audio-player"`.
   - `public/sw.js` nunca deve cachear requisições com header `range`, caminhos `/audio/` ou arquivos `\.(mp3|ogg|m4a|opus|wav)$/i` (evita erro de Cache API com `HTTP 206` e quebra de streaming no Safari).
   - Listeners globais e scripts de página devem usar `astro:page-load` com guarda `dataset.bound` / `dataset.playerInitialized`.
3. **Estabilidade Visual & Compositor:**
   - Fontes locais (`cinzel-latin.woff2`, `plus-jakarta-sans-latin.woff2`, `jetbrains-mono-latin.woff2`, `shippori-mincho-700.woff2`) devem permanecer pré-carregadas quando críticas com `font-display: block` para evitar FOUT/CLS.
   - Em Tailwind CSS v4, **nunca** colocar camadas `position: absolute; inset: 0` diretamente dentro de um container pai com `space-y-*`.
   - Não aplicar `backdrop-filter` em elementos `fixed` ocultos (`visibility: hidden`), evitando escurecimento intermitente de compositor no Chromium, e evitar `backdrop-filter` sobre canvas animado em tela cheia (`/projetos` e `/resumo`).
   - Rotação contínua do vinil deve ser guiada por `--vinyl-angle` via `requestAnimationFrame` (evitar `@keyframes` CSS puros no elemento persistido).
4. **Acessibilidade & Movimento Reduzido:** animações JS/CSS (`homeRibbonScroll`, espectro `1.5px`, rotação do vinil, canvas estrelado e grade magnética) devem respeitar `prefers-reduced-motion: reduce` e encerrar listeners/RAF ao sair da rota.
5. **Centralização dos Dados & Internacionalização:** textos de interface em `src/shared/i18n/ui.ts` e dados do perfil/trilha/contatos em `src/shared/config/` (`profile.ts`, `careerTrack.ts`, `playlist.ts`) — sem duplicação de `socials` no rodapé ou menu mobile.
6. **Arquitetura FSD Lite:** organização enxuta em 4 camadas principais (`src/pages/` → `src/views/` → `src/features/` apenas para widgets autônomos como `player/` → `src/shared/`), sem `entities/`, `widgets/` ou barrel files burocráticos.

---

## 4. Padrões de Qualidade & Comandos de Verificação
- **Comandos Oficiais (raiz do projeto):**
  - Desenvolvimento: `npm run dev` (`astro dev` em `http://localhost:4321`)
  - Build de Produção (obrigatório antes de concluir alterações): `npm run build` (`astro build` + minificação HTML + bundling estático)
  - Preview local de Produção: `npm run preview`
- **Critério Visual Mínimo:** zero erros de console, zero falhas HTTP (`4xx`/`5xx`), zero overflow horizontal entre `320px` (mobile) e `1440px+` (desktop).

---

## 5. Segurança, Privacidade & Deploy
- **Formulário Sem Backend:** `/contato` utiliza envio client-side via URL `https://wa.me/5591993649983?text=...` e composição direta no Gmail Web (`https://mail.google.com/mail/?view=cm&fs=1...`).
- **Localização Pública:** textos pessoais do portfólio indicam apenas `Pará` (sem cidade específica nas seções pessoais).
- **Deploy:** GitHub Actions (`.github/workflows/deploy.yml`) compilando na branch `main` com `--site` e `--base` automáticos do GitHub Pages.
- **Direitos Autorais:** artes visuais, capas e faixas musicais possuem caráter estritamente demonstrativo e não comercial (aviso em `README.md`).
