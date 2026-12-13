---
project: DEYVID ALVES // AKIRA Portfolio
captured: 2026-12-13
status: verified-v2
---

# Estado Atual & Arquitetura do Projeto

## 1. Visão Geral & Stack
- **Objetivo do Sistema:** Portfólio bilíngue (`PT / EN`) de **Deyvid Alves (`AKIRA`)**, Engenheiro de Software, combinando estética editorial escura em 4 estágios visuais atmosféricos (sem imagens pesadas de fundo), player nativo de áudio contínuo entre páginas, trilha cronológica (*Bastidores*), catálogo filtrável de projetos e *Modo Rápido* com download do currículo em PDF.
- **Stack Principal:** Astro `^7.4.7` (SSG + `<ClientRouter />`), TypeScript (`strict`), Tailwind CSS v4 (`@tailwindcss/vite` `^4.0.9`), Content Collections com Zod, `astro-icon` (`devicon` + `simple-icons`), Web Audio API + HTML5 `<audio>`, Canvas 2D (`starfieldCanvas` & `projectsDotsCanvas`), `sharp` e `html-minifier-terser`.
- **Comandos Atuais:**
  - Dev: `npm run dev` (`astro dev`)
  - Build: `npm run build` (`astro build`) — `10` páginas estáticas, `26.1 KB` de JS total em `dist/_astro/`, `110.7 KB` de fontes `.woff2` e `1121.8 KB` em `dist/images/`.
  - Preview: `npm run preview`

---

## 2. Arquitetura & Organização de Pastas (FSD Lite)
```mermaid
flowchart TD
    Pages["src/pages/ & src/pages/en/ (10 rotas finas de 5 linhas)"] --> Views["src/views/ (HomeView, SobreView, ProjetosView, ContatoView, ResumoView)"]
    Views --> Layout["src/layouts/SiteLayout.astro + layoutRuntime.ts"]
    Layout --> NavUI["src/shared/ui/ (LangSwitch, MobileNavDrawer)"]
    Layout --> Backdrop["src/shared/effects/CorporateBackdrop.astro + starfieldCanvas.ts + projectsDotsCanvas.ts"]
    Layout --> Player["src/features/player/ (MusicPlayer, Popover, MiniBar, Controller, Visualizer, Prefs)"]
    Views --> UI["src/shared/ui/ (CareerTimeline, ToolIcon)"]
    Views --> Content["src/content/projects/*.md (6 projetos com schema Zod)"]
    Views --> Config["src/shared/config/ (profile.ts, careerTrack.ts, playlist.ts) & src/shared/i18n/ui.ts"]
    Public["public/ (sw.js, _headers, audio/*, cv/*, images/bastidores/*)"] --> Player
    Public --> Views
```

- `astro.config.mjs` — Configura SSG, `i18n` nativo (`pt` padrão sem prefixo, `en` em `/en`), `inlineStylesheets: 'always'`, compressão HTML (`astroHtmlCompressIntegration`) e plugin de cache (`voidCacheHeadersPlugin`).
- `src/layouts/SiteLayout.astro` (`165L`) + `src/shared/effects/layoutRuntime.ts` (`111L`) — Shell global com `<ClientRouter />`, preload de fontes `.woff2`, navegação desktop centralizada, `<LangSwitch />`, `<MobileNavDrawer />`, rodapé minimalista em `Cinzel` (`ENGENHEIRO DE SOFTWARE`) e instância persistente de `<MusicPlayer />`.
- `src/views/` — Telas completas reutilizadas pelas rotas PT e EN:
  - `HomeView.astro` (`186L`), `SobreView.astro` (`85L`), `ProjetosView.astro` (`223L`), `ContatoView.astro` (`213L`), `ResumoView.astro` (`253L`).
- `src/pages/` e `src/pages/en/` — Wrappers finos de `5` linhas que apenas injetam `lang="pt"` ou `lang="en"` nas views.
- `src/features/player/` — Widget modular do player contínuo: `MusicPlayer.astro` (`37L`), `PlayerPopover.astro` (`159L`), `PlayerMiniBar.astro` (`102L`), `musicPlayer.css` (`274L`), `audioController.ts` (`418L`), `audioVisualizer.ts` (`182L`) e `playerPrefs.ts` (`85L`).
- `src/shared/` — Configurações (`profile.ts`, `careerTrack.ts`, `playlist.ts`), traduções (`i18n/ui.ts`), roteamento (`routing/paths.ts`), efeitos (`CorporateBackdrop.astro`, `starfieldCanvas.ts`, `projectsDotsCanvas.ts`, `layoutRuntime.ts`) e UI (`CareerTimeline.astro`, `ToolIcon.astro`, `LangSwitch.astro`, `MobileNavDrawer.astro`).
- `src/styles/` — `fonts.css` (`46L`), `themes.css` (`92L`) e `global.css` (`221L`), carregando exclusivamente as 4 fontes usadas em `src/assets/fonts/` (`cinzel`, `plus-jakarta-sans`, `jetbrains-mono`, `shippori-mincho`).
- `src/content/` — `content.config.ts` (`29L`) e `6` projetos Markdown (`01` a `06`).
- `public/` — `sw.js` (`portfolio-cache-v5`), `_headers`, `12` faixas MP3 (`128 kbps`) + `12` capas JPG (`360×360`), `cv/deyvid-alves-curriculo.pdf` e `9` fotos WebP em `images/bastidores/`.

---

## 3. Páginas & Rotas Detalhadas
| Rota (PT / EN) | Arquivo Principal | O que faz hoje | Estado |
| :--- | :--- | :--- | :--- |
| `/` e `/en` | [HomeView.astro](../src/views/HomeView.astro) | Paleta **Obsidiana Fosca** (`#0e0e10`), campo estrelado Canvas 2D (`#cosmicStarfieldCanvas`), marquee monumental (`DEYVID ALVES · 亮 · ENGENHEIRO DE SOFTWARE`) com 32 filetes `1.5px` R4 reativos em 60fps, legenda em `Shippori Mincho`, botão `EXPLORAR PROJETOS` e atalho sublinhado `SEM TEMPO? MODO RÁPIDO`. | **Pronto** |
| `/sobre` e `/en/sobre` | [SobreView.astro](../src/views/SobreView.astro) | Estágio carmesim-obsidiana (`902085`) em CSS atmosférico, título `SOBRE MIM.` (`Plus Jakarta Sans` `normal-case` e ficha lateral com região `Pará, Brasil`), 13 ferramentas com ícones coloridos (`ToolIcon`) e **Bastidores** (`CareerTimeline`, 5 marcos `2022`–`2026` e 9 WebPs + lightbox `×`). | **Pronto** |
| `/projetos` e `/en/projetos` | [ProjetosView.astro](../src/views/ProjetosView.astro) | Paleta **V2 Neo-Noir Sangue & Titânio** (`#0b0b0e` + rubi `#e11d48`), grade magnética Canvas 2D (`#projectsDotsCanvas` com halo rubi e supressão suave no filtro/player), filtro compacto **L2** em `Cinzel` (`TODOS`, `BACKEND`, `FRONTEND`, `FULLSTACK`, `IA / ML`), `6` projetos com cards ultra-transparentes, status em `Plus Jakarta Sans` e chips sem borda com versões removidas. | **Pronto** |
| `/contato` e `/en/contato` | [ContatoView.astro](../src/views/ContatoView.astro) | Paleta híbrida ciano-âmbar (`607758`) em CSS atmosférico sem imagem, e-mail limpo sem caixa com cópia apenas por ícone, canais (`GITHUB`, `LINKEDIN`, `INSTAGRAM`) sem sub-descrições e formulário minimalista com inputs sublinhados enviando para WhatsApp (`5591993649983`) ou **Gmail Web**. | **Pronto** |
| `/resumo` e `/en/resumo` | [ResumoView.astro](../src/views/ResumoView.astro) | **Modo Rápido** sem barra/navbar ao redor (apenas `VOLTAR AO PORTFÓLIO` e download direto de `CURRÍCULO (PDF)`), nome limpo, bio conversacional localizada no Pará, stack unificada, `6` cards `.quick-card` transparentes com holofote cinza suave, *Bastidores* e contato com e-mail selecionável em `Cinzel`. | **Pronto** |

---

## 4. Técnicas & Soluções Especiais Implementadas (Proteger!)
| Técnica / Recurso | Onde mora (arquivos) | Como funciona (resumo) | Cuidados ao alterar |
| :--- | :--- | :--- | :--- |
| **Player de Áudio Contínuo (12 faixas)** | [MusicPlayer.astro](../src/features/player/MusicPlayer.astro), [audioController.ts](../src/features/player/audioController.ts), [playlist.ts](../src/shared/config/playlist.ts) | `<ClientRouter />` + `transition:persist="site-audio-player"` mantêm `<audio preload="none">` tocando sem cortes entre rotas e idiomas, iniciando por `DANCIN`. Vinil gira via `--vinyl-angle` por `RAF`. | Não mover `<MusicPlayer />` para dentro de `<main>`; manter `dataset.playerInitialized`. |
| **Espectro R4 & Decaimento (`Web Audio`)** | [audioVisualizer.ts](../src/features/player/audioVisualizer.ts), [HomeView.astro](../src/views/HomeView.astro) | `AnalyserNode` (`fftSize = 64`) atualiza `--music-beat` (ataque/release + suavização para kanji) e `--bar-scale` dos 32 filetes `1.5px`; ao pausar, `stepPulseDecay` reduz suavemente via `RAF`. | Conectar `source -> analyser -> destination`; respeitar `prefers-reduced-motion`. |
| **Fundos Canvas 2D com Cleanup** | [starfieldCanvas.ts](../src/shared/effects/starfieldCanvas.ts), [projectsDotsCanvas.ts](../src/shared/effects/projectsDotsCanvas.ts), [CorporateBackdrop.astro](../src/shared/effects/CorporateBackdrop.astro) | Campo estrelado na Home (`transition:persist`) e pontos magnéticos rubi em `/projetos` com supressão suave sobre `.projects-filter-bar` e `#siteAudioPlayer`; encerram `RAF` e listeners quando saem do DOM. | Não adicionar `backdrop-filter: blur()` sobre os cards em cima do canvas animado; respeitar `DPR <= 2`. |
| **Service Worker Seguro (`Range/206`)** | [public/sw.js](../public/sw.js) | Cache `portfolio-cache-v5` (Cache-First para `/images/bastidores/`, `/_astro/` e `.woff2`; Network-First para HTML) com bypass obrigatório para `range`, `/audio/` e extensões de áudio. | Nunca cachear `206 Partial Content`; incrementar `CACHE_NAME` ao mudar regras. |
| **i18n Estático `/en/...` + Troca T1** | [astro.config.mjs](../astro.config.mjs), [ui.ts](../src/shared/i18n/ui.ts), [SiteLayout.astro](../src/layouts/SiteLayout.astro) | Rotas estáticas `PT` e `/en/` com `hreflang`, idioma ativo em `<span>` não-clicável e `html.is-lang-switching` suprimindo fade global na troca de idioma. | Toda nova página precisa existir em `src/pages/` e `src/pages/en/`. |
| **Ícones Adaptativos (`ToolIcon`)** | [ToolIcon.astro](../src/shared/ui/ToolIcon.astro) | Mapeia tecnologias para `simple-icons` e `devicon` (`java`, `python`, `scikitlearn`, `jupyter`), com cores oficiais e variáveis CSS `--tool-icon-dark`. | Verificar contraste caso alguma página volte a usar superfície clara. |

---

## 5. Regras de Negócio & Contratos Já Existentes
- **Identidade:** navegação centralizada no desktop (`SiteLayout.astro`), título `DEYVID ALVES // AKIRA`, rodapé minimalista exibindo apenas o cargo em `Cinzel` (`ENGENHEIRO DE SOFTWARE` / `SOFTWARE ENGINEER`), e menções pessoais à residência restritas a `Pará`.
- **Centralização dos Canais:** links sociais (`GITHUB`, `LINKEDIN`, `INSTAGRAM`) ficam em `/contato` e `/resumo`, sem repetição no rodapé ou menu mobile.
- **Estilo Editorial:** zero setas (`↗` / `→`) nos botões/links; uso de vírgulas no lugar de travessões (`—`) nos textos; `Cinzel` em títulos e categorias, `Plus Jakarta Sans` nos textos longos e formulário.

---

## 6. Oportunidades Futuras (Não Bloqueantes)
1. **Páginas de Estudo de Caso (`/projetos/[slug]`):** os 6 arquivos em `src/content/projects/*.md` já possuem documentação detalhada no corpo Markdown (contexto, diagrama ASCII e módulos), prontos caso queira abrir um modal ou página dedicada no futuro.
2. **Modularização do Controle de Fila (`audioController.ts`):** único arquivo em `src/` acima de `300` linhas (`418` linhas); pode ter o renderizador da fila extraído se novas features forem adicionadas ao player.
