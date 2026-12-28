---
project: DEYVID ALVES // AKIRA Portfolio
captured: 2026-12-27
status: verified-v2.1
---

# Estado Atual & Arquitetura do Projeto

## 1. Visão Geral & Stack
- **Objetivo do Sistema:** Portfólio bilíngue (`PT / EN`) de **Deyvid Alves (`AKIRA`)**, Engenheiro de Software, combinando estética editorial escura em 4 estágios visuais atmosféricos (sem imagens pesadas de fundo), player nativo de áudio contínuo entre páginas, trilha cronológica (*Bastidores*), catálogo filtrável de projetos e *Modo Rápido* com download do currículo em PDF.
- **Stack Principal:** Astro `^7.4.7` (SSG + `<ClientRouter />`), TypeScript (`strict`), Tailwind CSS v4 (`@tailwindcss/vite` `^4.0.9`), Content Collections com Zod, `astro-icon` (`devicon` + `simple-icons`), Web Audio API + HTML5 `<audio>`, WebGL GLSL (`homeFluidWebgl.ts`, `aboutAuroraWebgl.ts`), Canvas 2D (`projectsDotsCanvas.ts`), `sharp` e `html-minifier-terser`.
- **Comandos Atuais:**
  - Dev: `npm run dev` (`astro dev`)
  - Build: `npm run build` (`astro build`) — `10` páginas estáticas, `39.3 KB` de JS total em `dist/_astro/`, `91.2 KB` de fontes `.woff2` (`3` arquivos) e `741.9 KB` em `dist/images/bastidores/` (`10` WebPs); Home HTML `104.7 KB` raw (`20.3 KB` gzip com CSS e boot WebGL inline).
  - Preview: `npm run preview`
  - Testes: `npm test` (`node --test tests/*.test.mjs`, sem dependências externas)

---

## 2. Arquitetura & Organização de Pastas (FSD Lite)
```mermaid
flowchart TD
    Pages["src/pages/ & src/pages/pt/ (10 rotas finas de 5 linhas)"] --> Views["src/views/ (HomeView, SobreView, ProjetosView, ContatoView, ResumoView)"]
    Views --> Layout["src/layouts/SiteLayout.astro + layoutRuntime.ts"]
    Layout --> NavUI["src/shared/ui/ (LangSwitch, MobileNavDrawer)"]
    Layout --> Backdrop["src/shared/effects/CorporateBackdrop.astro + homeFluidWebgl.ts + aboutAuroraWebgl.ts + projectsDotsCanvas.ts"]
    Layout --> Player["src/features/player/ (MusicPlayer, Popover, MiniBar, Controller, Visualizer, Prefs)"]
    Views --> UI["src/shared/ui/ (CareerTimeline, ToolIcon)"]
    Views --> Content["src/content/projects/*.md (6 projetos com schema Zod)"]
    Views --> Config["src/shared/config/ (profile.ts, careerTrack.ts, playlist.ts) & src/shared/i18n/ui.ts"]
    Public["public/ (sw.js, _headers, audio/*, cv/*, images/bastidores/*)"] --> Player
    Public --> Views
```

- `astro.config.mjs` — Configura SSG, `i18n` nativo (`en` padrão sem prefixo, `pt` em `/pt`), `inlineStylesheets: 'always'`, compressão HTML (`astroHtmlCompressIntegration`) e plugin de cache (`voidCacheHeadersPlugin`).
- `src/layouts/SiteLayout.astro` + `src/shared/effects/layoutRuntime.ts` — Shell global com `<ClientRouter />`, preload de fontes `.woff2`, `"Deyvid Alves"` em texto puro (`60%` opacidade, apenas na Home), navegação desktop centralizada (`12.5px`), `<LangSwitch />` (`10px`), ícone GitHub minimalista (`18px`, sem borda) em todas as páginas, `<MobileNavDrawer />` e instância persistente de `<MusicPlayer />` (sem rodapé `2026`).
- `src/views/` — Telas completas reutilizadas pelas rotas PT e EN:
  - `HomeView.astro` (`186L`), `SobreView.astro` (`85L`), `ProjetosView.astro` (`223L`), `ContatoView.astro` (`213L`), `ResumoView.astro` (`253L`).
- `src/pages/` e `src/pages/pt/` — Wrappers finos de `5` linhas que apenas injetam `lang="en"` (raiz) ou `lang="pt"` (`/pt/...`) nas views.
- `src/features/player/` — Widget modular do player contínuo: `MusicPlayer.astro` (`37L`), `PlayerPopover.astro` (`159L`), `PlayerMiniBar.astro` (`102L`), `musicPlayer.css` (`274L`), `audioController.ts` (`418L`), `audioVisualizer.ts` (`182L`) e `playerPrefs.ts` (`85L`).
- `src/shared/` — Configurações (`profile.ts`, `careerTrack.ts`, `playlist.ts`), traduções (`i18n/ui.ts`), roteamento (`routing/paths.ts`), efeitos (`CorporateBackdrop.astro`, `homeFluidWebgl.ts`, `aboutAuroraWebgl.ts`, `projectsDotsCanvas.ts`, `layoutRuntime.ts`) e UI (`CareerTimeline.astro`, `ToolIcon.astro`, `LangSwitch.astro`, `MobileNavDrawer.astro`, `OpticalText.astro`).
- `src/styles/` — `fonts.css`, `themes.css` e `global.css`, carregando exclusivamente as 3 fontes usadas em `src/assets/fonts/` (`syne`, `plus-jakarta-sans`, `jetbrains-mono`) e sem classes legadas mortas (`Cinzel` removida).
- `src/content/` — `content.config.ts` (`29L`) e `6` projetos Markdown (`01` a `06`).
- `public/` — `sw.js` (`portfolio-cache-v6`), `_headers`, `15` faixas MP3 (`128 kbps`) + `15` capas JPG (`360×360`), `cv/deyvid-alves-curriculo.pdf` e `10` fotos WebP em `images/bastidores/` (incluindo `2026-periphelion.webp`).

---

## 3. Páginas & Rotas Detalhadas
| Rota (PT / EN) | Arquivo Principal | O que faz hoje | Estado |
| :--- | :--- | :--- | :--- |
| `/` e `/pt` | [HomeView.astro](../src/views/HomeView.astro) | Paleta **Obsidiana Fosca** (`#0e0e10`), fundo **híbrido** (`homeFluidWebgl.ts`: P1 WebGL GLSL `0.5x` com init imediato no desktop e cleanup em `astro:after-swap` ↔ P3 Nebulosa CSS em `radial-gradient` puro no mobile/fallback), manifesto editorial em `Plus Jakarta Sans`, filamento editorial **`S1`** (`#homeSpectrumFilament`, `14rem × 1px`) sincronizado com a música, ação `Explore projects` / `Explorar projetos` translúcida (`bg-background/35`) ampliada à direita e atalho `Recruiter mode` / `Modo recrutador`. | **Pronto** |
| `/sobre` e `/pt/sobre` | [SobreView.astro](../src/views/SobreView.astro) | Fundo **WebGL `W1` Aurora Vertical monocromática U5 (obsidiana/grafite/prata sobre `#0e0e10`)** (`aboutAuroraWebgl.ts`, `max 640px`, `30fps`, cleanup `WEBGL_lose_context` em `astro:after-swap` e fallback CSS no mobile/tablet), estrutura preservada, `<h1>`, subtítulos `TOOLS`/`BASTIDORES` e rótulos dos 4 grupos de stack padronizados em **`Syne`**, cascata `.opt-fade` por parágrafo/ficha/grupo (zero `filter: blur`) e **Bastidores** (`CareerTimeline`, datas em `JetBrains Mono`: `NOV / 2022`..`NOV / 2026`, `PRESENT`/`ATUAL`, 10 WebPs + lightbox `×`). | **Pronto** |
| `/projetos` e `/pt/projetos` | [ProjetosView.astro](../src/views/ProjetosView.astro) | **Lista em 2 colunas estruturadas** (`28%` meta/links · `72%` título, resumo e chips discretos) em **Obsidiana Pura** (`#0e0e10`, `#ededed`), `<h1>`, categorias e **nomes dos repositórios (`<h2>`)** padronizados em **`Syne`**, sprite oculto de ícones fora dos cards (garante `devicon:python` em `AI / ML` / `IA / ML`), timing inicial com teto (`Math.min(pIdx, 3) * 45ms`) e reinício em `0ms` ao filtrar, **malha magnética `C1`** em Canvas 2D (`#projectsDotsCanvas` com linhas `0.65px`, resposta rápida, *idle sleep* + batching e cleanup em `astro:after-swap`), filtro compacto **L2** em linha única (`flex-wrap: nowrap`) e `6` projetos. | **Pronto** |
| `/contato` e `/pt/contato` | [ContatoView.astro](../src/views/ContatoView.astro) | Paleta **U3 · Câmara Escura 35mm** (`607758` sobre `#0c0c0d`, névoa platina no topo + toque suave inferior + vinheta e `.stage-nebula` leve), estrutura 5/7 preservada (sem subtítulo de oportunidades), `<h1>` e subtítulo `DIRECT CHANNELS` / `CANAIS DIRETOS` padronizados em **`Syne`**, e-mail sem caixa em `Plus Jakarta Sans 400` (`-0.03em`) com cópia por ícone, canais limpos (`X`, `LINKEDIN`, `INSTAGRAM` + `↗`, sem `@`/nome) e formulário minimalista enviando para WhatsApp ou Gmail Web. | **Pronto** |
| `/resumo` e `/pt/resumo` | [ResumoView.astro](../src/views/ResumoView.astro) | **Modo Recrutador** translúcido sobre o mesmo fundo WebGL da Home (`stage="video"`), sem barra/navbar ao redor, bio conversacional localizada no Pará, stack unificada, `6` cards `.quick-card` translúcidos com holofote suave, *Bastidores* e contato com e-mail em `Plus Jakarta Sans 400`. | **Pronto** |

---

## 4. Técnicas & Soluções Especiais Implementadas (Proteger!)
| Técnica / Recurso | Onde mora (arquivos) | Como funciona (resumo) | Cuidados ao alterar |
| :--- | :--- | :--- | :--- |
| **Player de Áudio Contínuo (15 faixas)** | [MusicPlayer.astro](../src/features/player/MusicPlayer.astro), [audioController.ts](../src/features/player/audioController.ts), [playlist.ts](../src/shared/config/playlist.ts) | `<ClientRouter />` + `transition:persist="site-audio-player"` mantêm `<audio preload="none">` tocando sem cortes entre rotas e idiomas, abrindo com `1. DOOMSDAY` (`MF DOOM`), `2. GONE WITH THE SADNESS` (`ANRI`) e `3. SHOW ME HOW` (`MEN I TRUST`). Mini player compacto e sem cápsula/borda em todos os viewports; vinil gira via `--vinyl-angle` por `RAF`. | Não mover `<MusicPlayer />` para dentro de `<main>`; manter `dataset.playerInitialized`. |
| **Filamento S1 & Decaimento (`Web Audio`)** | [audioVisualizer.ts](../src/features/player/audioVisualizer.ts), [HomeView.astro](../src/views/HomeView.astro) | `AnalyserNode` (`fftSize = 128`, `smoothingTimeConstant = 0.62`) conduz o filamento horizontal de `1px` (`#homeSpectrumFilament`, `14rem`) com ataque ágil (`380ms`), núcleo iluminado na batida e decaimento exponencial ao pausar. | Conectar `source -> analyser -> destination`; respeitar `prefers-reduced-motion`. |
| **Fundos WebGL & Canvas 2D com Cleanup** | [homeFluidWebgl.ts](../src/shared/effects/homeFluidWebgl.ts), [aboutAuroraWebgl.ts](../src/shared/effects/aboutAuroraWebgl.ts), [projectsDotsCanvas.ts](../src/shared/effects/projectsDotsCanvas.ts), [CorporateBackdrop.astro](../src/shared/effects/CorporateBackdrop.astro) | Fluido WebGL (`max 640px`, `30fps`, `highp`, hash polinomial, `any-pointer: fine`, boot inline frame 0 + loop em `120ms`) em Home e `/resumo` (`stage="video"`), Aurora Vertical `W1` WebGL (`max 640px`, `30fps`, `highp`, `any-pointer: fine`, paleta U5) em `/sobre` (`stage="902085"`), ambos com `WEBGL_lose_context` em `astro:after-swap` e `pagehide` + fallback CSS em iPads/mobile; malha magnética `C1` em `/projetos` com *idle sleep* e batching; atmosfera CSS U3 em Contato. | Evitar `transition:persist` nos fundos; manter apenas 1 contexto WebGL ativo por rota. |
| **Service Worker Seguro (`Range/206`)** | [public/sw.js](../public/sw.js) | Cache `portfolio-cache-v6` (Cache-First para `/images/bastidores/`, `/_astro/` e `.woff2`; Stale-While-Revalidate para HTML) com bypass obrigatório para `range`, `/audio/` e extensões de áudio. | Nunca cachear `206 Partial Content`; incrementar `CACHE_NAME` ao mudar regras. |
| **i18n Estático EN (padrão) / `/pt/...`** | [astro.config.mjs](../astro.config.mjs), [ui.ts](../src/shared/i18n/ui.ts), [SiteLayout.astro](../src/layouts/SiteLayout.astro) | Rotas estáticas `EN` na raiz e `PT` em `/pt/` com `hreflang` (`en`, `pt-BR`, `x-default`), seletor `EN / PT` com idioma ativo em `<span>` não-clicável e `html.is-lang-switching` suprimindo fade global na troca de idioma. | Toda nova página precisa existir em `src/pages/` e `src/pages/pt/`. |
| **Ícones Adaptativos (`ToolIcon`)** | [ToolIcon.astro](../src/shared/ui/ToolIcon.astro) | Mapeia tecnologias para `simple-icons` e `devicon` (`java`, `python`, `scikitlearn`, `jupyter`), com cores oficiais e variáveis CSS `--tool-icon-dark`. | Verificar contraste caso alguma página volte a usar superfície clara. |

---

## 5. Regras de Negócio & Contratos Já Existentes
- **Identidade:** `"Deyvid Alves"` em texto puro (`60%` opacidade) no canto superior esquerdo apenas na Home; ícone GitHub minimalista (`18px`, sem borda) no canto superior direito em todas as páginas; `EN / PT` compacto (`10px` desktop / `9.5px` mobile); sem rodapé `2026`; e menções pessoais à residência restritas a `Pará`.
- **Centralização dos Canais:** links sociais (`X`, `LINKEDIN`, `INSTAGRAM`) ficam em `/contato` e `/resumo` (`GITHUB` fica no ícone do header via `profile.githubUrl`), sem repetição no rodapé ou menu mobile.
- **Estilo Editorial:** zero setas (`↗` / `→`) nos botões/links (exceto indicador discreto dos canais externos); uso de vírgulas no lugar de travessões (`—`) nos textos; tríade tipográfica enxuta: `Plus Jakarta Sans` (leitura e declarações), `Syne` (títulos, seções, canais e cards) e `JetBrains Mono` (datas de Bastidores, stack e metadados técnicos). `Cinzel` removida do projeto.
- **Animação Óptica Global:** header e player nascem em `opacity: 1` no frame 0; `siteOpticalIn` (`0.28 → 1`, `220ms`) harmoniza seções sem tela preta no `F5`, enquanto `.opt-char` (`blur(3.5px)`, `300ms`) anima apenas os títulos `<h1>` curtos.

---

## 6. Oportunidades Futuras (Não Bloqueantes)
1. **Páginas de Estudo de Caso (`/projetos/[slug]`):** os 6 arquivos em `src/content/projects/*.md` já possuem documentação detalhada no corpo Markdown (contexto, diagrama ASCII e módulos), prontos caso queira abrir um modal ou página dedicada no futuro.
2. **Modularização do Controle de Fila (`audioController.ts`):** único arquivo em `src/` acima de `300` linhas (`418` linhas); pode ter o renderizador da fila extraído se novas features forem adicionadas ao player.
