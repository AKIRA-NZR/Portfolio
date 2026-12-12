---
project: DEYVID ALVES // AKIRA Portfolio
updated: 2026-12-12
version: 2.0.0
---

# Constitution do Projeto

## 1. Visão & Propósito
Portfólio pessoal de engenharia de software de **Deyvid Alves (`AKIRA`)**, projetado para combinar identidade visual editorial escura, áudio contínuo entre páginas e navegação bilíngue (`PT / EN`) com visão executiva rápida para recrutadores e líderes técnicos, publicado estaticamente no GitHub Pages.

---

## 2. Stack & Fronteiras Tecnológicas
- **Runtime / Linguagem:** TypeScript (`astro/tsconfigs/strict`, `@/*` → `src/*`), Node `22` (CI GitHub Actions).
- **Framework Principal:** Astro `^7.4.7` (`output: 'static'`, `i18n` nativo com `defaultLocale: 'pt'`, `locales: ['pt', 'en']`, `prefixDefaultLocale: false`, `<ClientRouter />`).
- **Estilização:** Tailwind CSS v4 (`@tailwindcss/vite` `^4.0.9`) + Tokens CSS semânticos (`@theme inline` em `src/styles/global.css`) + LightningCSS + `inlineStylesheets: 'always'`.
- **Animações & Mídia:**
  - `motion` (`^14.10.1`), `astro-icon` (`^1.2.0` com `@iconify-json/devicon` e `@iconify-json/simple-icons`).
  - Áudio nativo HTML5 (`<audio preload="none">`) + Web Audio API (`AnalyserNode`) + `MediaSession` + `public/sw.js`.
  - Canvas 2D (`#cosmicStarfieldCanvas`) na Home e imagens otimizadas em `AVIF` / `WebP` / `JPG` (`scripts/sync-front-images.mjs`).
  - `@ffmpeg-installer/ffmpeg` (`^1.1.0`) para preparação local de áudio/vídeo e capas.
- **Conteúdo & Dados:** Astro Content Collections (`src/content/projects/*.md` validado via Zod em `src/content.config.ts`) e módulos tipados em `src/shared/config/` (`profile.ts`, `careerTrack.ts`, `playlist.ts`) + `src/shared/i18n/ui.ts`.
- **Build & Pós-processamento:** `astroHtmlCompressIntegration()` com `html-minifier-terser` (`collapseWhitespace`, `minifyCSS`, `minifyJS`) e `voidCacheHeadersPlugin()`.
- **Proibições Explícitas:**
  - Não introduzir frameworks SPA pesados (React/Vue/Redux) para UI que já funciona com Astro estático + TypeScript vanilla leve.
  - Não alterar as paletas OKLCH das páginas internas (`902085`, `1396090`, `607758`) nem quebrar a tipografia configurada (`Cinzel`, `Plus Jakarta Sans`, `JetBrains Mono`, `Shippori Mincho`).
  - Não usar fontes externas via CDN (Google Fonts CDN em runtime) no app de produção — manter fontes self-hosted em `src/assets/fonts/`.
  - Não expor dados sensíveis nem depender de backend próprio em produção (deploy 100% estático no GitHub Pages).

---

## 3. Princípios Arquiteturais & Técnicas Protegidas
1. **Base-Path Agnóstico:** todo caminho de ativo em `public/` ou rota interna DEVE passar por `withBase()` (`src/shared/routing/paths.ts`) ou `getLocalizedRoute()` (`src/shared/i18n/ui.ts`) para funcionar tanto na raiz quanto sob `--base` no GitHub Pages.
2. **Persistência de Áudio & SW Seguro:**
   - `<MusicPlayer />` deve permanecer montado fora de `<main>` com `transition:persist="akira-audio-player"`.
   - `public/sw.js` nunca deve cachear requisições com header `range`, caminhos `/audio/` ou arquivos `\.(mp3|ogg|m4a|opus|wav)$/i` (evita erro de Cache API com `HTTP 206` e quebra de streaming no Safari).
   - Listeners globais e scripts de página devem usar `astro:page-load` com guarda `dataset.bound` / `dataset.playerInitialized`.
3. **Estabilidade Visual & Compositor:**
   - Fontes críticas (`cinzel-latin.woff2`, `plus-jakarta-sans-latin.woff2`, `jetbrains-mono-latin.woff2`) devem permanecer pré-carregadas (`<link rel="preload" as="font" crossorigin>`) com `font-display: block` para evitar FOUT/CLS no reload.
   - Em Tailwind CSS v4, **nunca** colocar camadas `position: absolute; inset: 0` diretamente dentro de um container pai com `space-y-*` (`space-y-*` adiciona `margin-bottom` e desloca a camada de fundo).
   - Não aplicar `backdrop-filter` em elementos `fixed` ocultos (`visibility: hidden`), pois causa escurecimento intermitente do compositor no Chromium (especialmente sobre temas claros como `/projetos`).
   - Rotação contínua do vinil deve ser guiada por `--vinyl-angle` via `requestAnimationFrame` (evitar `@keyframes` CSS puros no elemento persistido, que resetam para `0deg` no swap do `<ClientRouter />`).
4. **Acessibilidade & Movimento Reduzido:** animações JS/CSS (`homeRibbonScroll`, espectro `1.5px`, rotação do vinil, canvas estrelado) devem respeitar `prefers-reduced-motion: reduce`.
5. **Centralização dos Dados & Internacionalização:** textos de interface em `src/shared/i18n/ui.ts` e dados do perfil/trilha/contatos em `src/shared/config/` (`profile.ts`, `careerTrack.ts`, `playlist.ts`) — sem duplicação de `socials` no rodapé ou menu mobile.
6. **Arquitetura FSD Lite:** organização enxuta em 4 camadas principais (`src/pages/` → `src/views/` → `src/features/` apenas para widgets autônomos como `player/` → `src/shared/`), sem `entities/`, `widgets/` ou barrel files burocráticos. Arquivos de código devem ser mantidos coesos (preferencialmente abaixo de ~250–300 linhas, extraindo subcomponentes quando crescerem).

---

## 4. Padrões de Qualidade & Comandos de Verificação
- **Comandos Oficiais (raiz do projeto):**
  - Desenvolvimento: `npm run dev` (sincroniza imagens e sobe `astro dev` em `http://localhost:4321`)
  - Build de Produção (obrigatório antes de concluir alterações): `npm run build` (`sync:images` + typecheck/build estático Astro + minificação HTML)
  - Preview local de Produção: `npm run preview`
  - Verificação AST/Tipos Astro: `npx astro check` (se instalado) / validação em build pelo Vite + Rollup + Zod Content Schema.
- **Critério Visual Mínimo:** zero erros de console, zero falhas HTTP (`4xx`/`5xx`), zero overflow horizontal entre `320px` (mobile) e `1440px+` (desktop).

---

## 5. Segurança, Privacidade & Deploy
- **Formulário Sem Backend:** `/contato` utiliza envio client-side via URL `https://wa.me/<numero>?text=...` e fallback `mailto:` sem armazenamento ou transmissão para servidores de terceiros.
- **Deploy:** GitHub Actions (`.github/workflows/deploy.yml`) compilando na branch configurada com `--site` e `--base` automáticos do GitHub Pages.
- **Direitos Autorais:** artes visuais e faixas musicais possuem caráter estritamente demonstrativo e não comercial (aviso em `README.md`).
