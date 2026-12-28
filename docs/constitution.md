---
project: DEYVID ALVES // AKIRA Portfolio
updated: 2026-12-27
version: 2.1.0
---

# Constitution do Projeto

## 1. Visão & Propósito
Portfólio pessoal de engenharia de software de **Deyvid Alves (`AKIRA`)**, projetado para combinar identidade visual editorial escura em 4 estágios cromáticos distintos, áudio contínuo entre páginas e navegação bilíngue (`PT / EN`) com visão executiva rápida e download de currículo para recrutadores, publicado estaticamente no GitHub Pages.

---

## 2. Stack & Fronteiras Tecnológicas
- **Runtime / Linguagem:** TypeScript (`astro/tsconfigs/strict`, `@/*` → `src/*`), Node `22` (CI GitHub Actions).
- **Framework Principal:** Astro `^7.4.7` (`output: 'static'`, `i18n` nativo com `defaultLocale: 'en'`, `locales: ['en', 'pt']`, `prefixDefaultLocale: false`, `<ClientRouter />`).
- **Estilização:** Tailwind CSS v4 (`@tailwindcss/vite` `^4.0.9`) + Tokens CSS semânticos (`@theme inline` em `src/styles/global.css`) + paletas por estágio em `src/styles/themes.css` + LightningCSS + `inlineStylesheets: 'always'`.
- **Animações & Mídia:**
  - `astro-icon` (`^1.2.0` com `@iconify-json/devicon` e `@iconify-json/simple-icons`).
  - Áudio nativo HTML5 (`<audio preload="none">`) + Web Audio API (`AnalyserNode`) + `MediaSession` + `public/sw.js` (`portfolio-cache-v6`).
  - Fluido WebGL (`homeFluidWebgl.ts`, `max 640px`, `30fps`, `highp float`, hash polinomial sem `sin()`, apenas `min-width: 768px` + `any-pointer: fine`, boot síncrono inline no frame 0 + loop após `120ms`) compartilhado em Home e Modo Recrutador (`/resumo`) com fallback P3 CSS em iPads/tablets touch puros e celulares, aurora vertical WebGL (`aboutAuroraWebgl.ts`, `max 640px`, `30fps`, `highp float`, `any-pointer: fine`, paleta U5) em Sobre, grade magnética Canvas 2D otimizada em Projetos (`projectsDotsCanvas.ts`) e atmosfera CSS pura leve em Contato (`.contact-ambient-stage`, paleta U3).
  - `sharp` para otimização local de imagens sob demanda (`public/images/bastidores/*.webp`).
- **Conteúdo & Dados:** Astro Content Collections (`src/content/projects/*.md` validado via Zod em `src/content.config.ts`) e módulos tipados em `src/shared/config/` (`profile.ts`, `careerTrack.ts`, `playlist.ts`) + `src/shared/i18n/ui.ts`.
- **Build & Pós-processamento:** `astroHtmlCompressIntegration()` com `html-minifier-terser` (`collapseWhitespace`, `minifyCSS`, `minifyJS`) e `voidCacheHeadersPlugin()`.
- **Proibições Explícitas:**
  - Não introduzir frameworks SPA pesados (React/Vue/Redux) para UI que já funciona com Astro estático + TypeScript vanilla leve.
  - Não alterar as paletas dos estágios internos (`video` `#0e0e10`, `902085` W1 Aurora monocromática U5 `#0e0e10`, `1396090` Obsidiana Pura `#0e0e10`, `607758` U3 Câmara Escura 35mm `#0c0c0d`) nem quebrar a tipografia configurada (`Plus Jakarta Sans`, `Syne`, `JetBrains Mono`).
  - Não usar fontes externas via CDN (Google Fonts CDN em runtime) no app de produção — manter as 3 fontes self-hosted em `src/assets/fonts/`.
  - Não expor dados pessoais sensíveis além dos canais públicos autorizados nem depender de backend próprio em produção.

---

## 3. Princípios Arquiteturais & Técnicas Protegidas
1. **Base-Path Agnóstico:** todo caminho de ativo em `public/` (`audio/*`, `cv/*`, `images/bastidores/*`) ou rota interna DEVE passar por `withBase()` (`src/shared/routing/paths.ts`) ou `getLocalizedRoute()` (`src/shared/i18n/ui.ts`) para funcionar tanto na raiz quanto sob `--base` no GitHub Pages.
2. **Persistência de Áudio & SW Seguro:**
   - `<MusicPlayer />` deve permanecer montado fora de `<main>` com `transition:persist="site-audio-player"`.
   - `public/sw.js` nunca deve cachear requisições com header `range`, caminhos `/audio/` ou arquivos `\.(mp3|ogg|m4a|opus|wav)$/i` (evita erro de Cache API com `HTTP 206` e quebra de streaming no Safari).
   - Listeners globais e scripts de página devem usar `astro:page-load` com guarda `dataset.bound` / `dataset.playerInitialized`.
3. **Estabilidade Visual & Compositor:**
   - Fontes locais (`syne-latin.woff2`, `plus-jakarta-sans-latin.woff2`, `jetbrains-mono-latin.woff2`) devem permanecer pré-carregadas com `font-display: swap` (evita texto oculto/FOIT em reloads `F5`).
   - Contextos WebGL (`homeFluidWebgl.ts`, `aboutAuroraWebgl.ts`) devem ser liberados tanto em `astro:after-swap` quanto em `pagehide` (evita esgotamento de contextos em reloads rápidos).
   - Em Tailwind CSS v4, **nunca** colocar camadas `position: absolute; inset: 0` diretamente dentro de um container pai com `space-y-*`.
   - Não aplicar `backdrop-filter` em elementos `fixed` ocultos (`visibility: hidden`), evitando escurecimento intermitente de compositor no Chromium, e evitar `backdrop-filter` sobre canvas animado em tela cheia (`/projetos` e `/resumo`).
   - Rotação contínua do vinil deve ser guiada por `--vinyl-angle` via `requestAnimationFrame` (evitar `@keyframes` CSS puros no elemento persistido).
4. **Acessibilidade & Movimento Reduzido:** animações JS/CSS (`siteOpticalIn`, `.opt-char`, filamento editorial `#homeSpectrumFilament`, rotação do vinil, WebGL e grade magnética) devem respeitar `prefers-reduced-motion: reduce`, usar `fill-mode: backwards` para não criar containing blocks residuais em elementos com filhos `fixed`, e encerrar listeners/RAF ao sair da rota.
5. **Centralização dos Dados & Internacionalização:** textos de interface em `src/shared/i18n/ui.ts` e dados do perfil/trilha/contatos em `src/shared/config/` (`profile.ts`, `careerTrack.ts`, `playlist.ts`) — sem duplicação de `socials` no rodapé ou menu mobile.
6. **Arquitetura FSD Lite:** organização enxuta em 4 camadas principais (`src/pages/` → `src/views/` → `src/features/` apenas para widgets autônomos como `player/` → `src/shared/`), sem `entities/`, `widgets/` ou barrel files burocráticos.

---

## 4. Padrões de Qualidade & Comandos de Verificação
- **Comandos Oficiais (raiz do projeto):**
  - Desenvolvimento: `npm run dev` (`astro dev` em `http://localhost:4321`)
  - Build de Produção (obrigatório antes de concluir alterações): `npm run build` (`astro build` + minificação HTML + bundling estático)
  - Preview local de Produção: `npm run preview`
  - Testes Independentes de Contrato (build + SW + fontes + WCAG + arquitetura): `npm test` (`node --test tests/*.test.mjs`)
- **Critério Visual Mínimo:** zero erros de console, zero falhas HTTP (`4xx`/`5xx`), zero overflow horizontal entre `320px` (mobile) e `1440px+` (desktop).

---

## 5. Segurança, Privacidade & Deploy
- **Formulário Sem Backend:** `/contato` utiliza envio client-side via URL `https://wa.me/5591993649983?text=...` e composição direta no Gmail Web (`https://mail.google.com/mail/?view=cm&fs=1...`).
- **Localização Pública:** textos pessoais do portfólio indicam apenas `Pará` (sem cidade específica nas seções pessoais).
- **Deploy:** GitHub Actions (`.github/workflows/deploy.yml`) compilando na branch `main` com `--site` e `--base` automáticos do GitHub Pages.
- **Direitos Autorais:** artes visuais, capas e faixas musicais possuem caráter estritamente demonstrativo e não comercial (aviso em `README.md`).
