---
project: DEYVID ALVES // AKIRA Portfolio
captured: 2026-12-11
status: baseline
---

# Estado Atual & Arquitetura do Projeto

## 1. Visão Geral & Stack
- **Objetivo do Sistema:** Portfólio bilíngue (`PT / EN`) de **Deyvid Alves (`AKIRA`)**, Engenheiro de Software, combinando estética editorial escura em estágios visuais distintos, player nativo de áudio contínuo entre páginas, trilha cronológica (*Bastidores*) e visão compacta de recrutamento (*Modo Rápido*).
- **Stack Principal:** Astro `^7.4.7` (SSG + `<ClientRouter />`), TypeScript (`strict`), Tailwind CSS v4 (`@tailwindcss/vite` `^4.0.9`), Content Collections com Zod, `astro-icon` (`devicon` + `simple-icons`), Motion (`^14.10.1`), Web Audio API + HTML5 `<audio>`, Canvas 2D e `html-minifier-terser`.
- **Comandos Atuais:**
  - Dev: `npm run dev`
  - Sync de Mídia: `npm run sync:images`
  - Build: `npm run build`
  - Preview: `npm run preview`

---

## 2. Arquitetura & Organização de Pastas (FSD Lite)
```mermaid
flowchart TD
    Pages["src/pages/ & src/pages/en/ (10 rotas finas)"] --> Views["src/views/ (HomeView, SobreView, ProjetosView, ContatoView, ResumoView)"]
    Views --> Layout["src/layouts/SiteLayout.astro + layoutRuntime.ts"]
    Layout --> NavUI["src/shared/ui/ (LangSwitch, MobileNavDrawer)"]
    Layout --> Backdrop["src/shared/effects/CorporateBackdrop.astro + starfieldCanvas.ts"]
    Layout --> Player["src/features/player/ (MusicPlayer, Popover, MiniBar, Controller, Visualizer, Prefs)"]
    Views --> UI["src/shared/ui/ (CareerTimeline, ToolIcon)"]
    Views --> Content["src/content/projects/*.md (Content Collection Zod)"]
    Views --> Config["src/shared/config/ (profile.ts, careerTrack.ts, playlist.ts) & src/shared/i18n/ui.ts"]
    Public["public/ (sw.js, _headers, audio/*, images/bastidores/*, images/front/*)"] --> Player
    Public --> Backdrop
```

- `astro.config.mjs` — Configura SSG, `i18n` nativo (`pt` padrão sem prefixo, `en` em `/en`), `inlineStylesheets: 'always'`, compressão HTML (`astroHtmlCompressIntegration`) e plugin de cache (`voidCacheHeadersPlugin`).
- `src/layouts/SiteLayout.astro` + `src/shared/effects/layoutRuntime.ts` — Shell global com `<ClientRouter />`, preload de fontes `.woff2`, navegação desktop centralizada, `<LangSwitch />`, `<MobileNavDrawer />`, rodapé minimalista (`ENGENHEIRO DE SOFTWARE`) e instância persistente de `<MusicPlayer />`.
- `src/views/` — Telas completas reutilizadas pelas rotas PT e EN (`HomeView.astro`, `SobreView.astro`, `ProjetosView.astro`, `ContatoView.astro`, `ResumoView.astro`).
- `src/pages/` e `src/pages/en/` — Wrappers finos de 5 linhas que apenas injetam `lang="pt"` ou `lang="en"` nas views.
- `src/features/player/` — Widget modular do player contínuo: `MusicPlayer.astro` (casca persistida), `PlayerPopover.astro`, `PlayerMiniBar.astro`, `musicPlayer.css`, `audioController.ts`, `audioVisualizer.ts` e `playerPrefs.ts`.
- `src/shared/` — Dados centralizados (`profile.ts`, `careerTrack.ts`, `playlist.ts`), traduções (`i18n/ui.ts`), roteamento (`paths.ts`), mídias (`frontImages.ts`), fundo (`CorporateBackdrop.astro`, `starfieldCanvas.ts`) e UI (`CareerTimeline.astro`, `ToolIcon.astro`, `LangSwitch.astro`, `MobileNavDrawer.astro`).
- `src/styles/` — `global.css` importando `fonts.css` (`@font-face`) e `themes.css` (`[data-theme-stage]`).
- `src/content/` — `content.config.ts` e 5 projetos Markdown (`01` a `05`).
- `public/` — `sw.js` (`akira-portfolio-v4`), `_headers`, 8 faixas MP3 (`128 kbps`) + 8 capas JPG (`360×360`), 9 WebPs de `bastidores/` e imagens responsivas de `front/`.
- `scripts/` — Pipelines utilitários (`sync-front-images.mjs`, `optimize-video.mjs`).

---

## 3. Páginas & Rotas Detalhadas
| Rota (PT / EN) | Arquivo Principal | O que faz hoje | Estado |
| :--- | :--- | :--- | :--- |
| `/` e `/en` | [HomeView.astro](../src/views/HomeView.astro) | Paleta **Obsidiana Fosca** (`#0e0e10`), campo estrelado Canvas 2D (`#cosmicStarfieldCanvas`), marquee monumental (`DEYVID ALVES · 亮 · ENGENHEIRO DE SOFTWARE`) com 32 filetes `1.5px` R4 reativos em 60fps, legenda em `Shippori Mincho` (`ENGENHEIRO DE SOFTWARE` / `ESTUDANDO ENGENHARIA DE IA.`), botão `EXPLORAR PROJETOS` e atalho sublinhado `SEM TEMPO? MODO RÁPIDO`. | **Pronto** |
| `/sobre` e `/en/sobre` | [SobreView.astro](../src/views/SobreView.astro) | Estágio carmesim (`902085`) em CSS atmosférico, título `SOBRE MIM.` (`Plus Jakarta Sans` `normal-case` com hierarquia de parágrafos e ficha lateral de 4 itens), 13 ferramentas com ícones coloridos (`ToolIcon`), e **Bastidores** (`CareerTimeline` com `careerTrack.ts`, 9 imagens reais otimizadas + lightbox `×`). | **Pronto** |
| `/projetos` e `/en/projetos` | [ProjetosView.astro](../src/views/ProjetosView.astro) | Estágio claro prata/Kaneda (`1396090`), filtro client-side (`TODOS`, `BACKEND`, `FRONTEND`, `FULLSTACK`) compatível com `astro:page-load` e 5 cards da Content Collection com badges de stack e links sublinhados (`DEMO` / `GITHUB`, sem setas). | **Parcial** *(MD 01–04 vazios e resumos só em PT)* |
| `/contato` e `/en/contato` | [ContatoView.astro](../src/views/ContatoView.astro) | Estágio Moebius ciano/âmbar (`607758`), coluna esquerda com disponibilidade (`BELÉM/PA · BRASIL · REMOTO`), e-mail copiável em 1 clique e canais sociais (`GITHUB`, `LINKEDIN`, `INSTAGRAM`), e coluna direita com formulário de 3 campos abrindo WhatsApp (`wa.me`) + fallback `mailto:`. | **Parcial** *(`whatsappNumber` com placeholder)* |
| `/resumo` e `/en/resumo` | [ResumoView.astro](../src/views/ResumoView.astro) | **Modo Rápido** em 1 tela centralizada (`max-w-4xl`), barra de âncoras (`SOBRE`, `PROJETOS`, `BASTIDORES`, `CONTATO`) + botão `IMPRIMIR / PDF` (`@media print` claro), bio real, projetos, Bastidores e contato com e-mail grande sublinhado. | **Pronto** |

---

## 4. Técnicas & Soluções Especiais Implementadas (Proteger!)
| Técnica / Recurso | Onde mora (arquivos) | Como funciona (resumo) | Cuidados ao alterar |
| :--- | :--- | :--- | :--- |
| **Player de Áudio Contínuo** | [MusicPlayer.astro](../src/features/player/MusicPlayer.astro), [audioController.ts](../src/features/player/audioController.ts), [SiteLayout.astro](../src/layouts/SiteLayout.astro) | `<ClientRouter />` + `transition:persist="akira-audio-player"` mantêm `<audio preload="none">` tocando sem cortes entre páginas e idiomas. Auto-play no 1º clique em memória (sem `sessionStorage`, reinicia no `F5` e nunca despausa após pausa). Popover permanece aberto entre links de navegação mudando de tema por estágio. | Não mover `<MusicPlayer />` para dentro de `<main>`; manter `dataset.playerInitialized`; não usar `backdrop-filter` em fixed oculto nem `space-y-*` junto de `absolute inset-0`. |
| **Rotação Contínua do Vinil (`RAF`)** | [audioController.ts](../src/features/player/audioController.ts), [MusicPlayer.astro](../src/features/player/MusicPlayer.astro) | Controla `--vinyl-angle` por `requestAnimationFrame` em vez de `@keyframes` CSS, evitando que o disco resete para `0deg` quando o `<ClientRouter />` move o elemento no DOM. | Nunca substituir por `animation: ... infinite` CSS puro no elemento persistido. |
| **Espectro Musical R4 & Decaimento (`Web Audio`)** | [audioController.ts](../src/features/player/audioController.ts), [HomeView.astro](../src/views/HomeView.astro) | `AudioContext` + `MediaElementAudioSourceNode` + `AnalyserNode` (`fftSize = 64`) atualiza `--music-beat` (com suavização ataque/release) e `--bar-scale` de 32 filetes `1.5px` simétricos a 60fps; ao pausar, `stepPulseDecay` assenta em ~400ms via `RAF`. | Conectar sempre `source -> analyser -> destination`; manter `try/catch`, `prefers-reduced-motion` e `attachCoverRetry` nas capas. |
| **Service Worker Seguro (`Range/206`)** | [public/sw.js](../public/sw.js) | Cache-First para `/_astro/`, fontes e imagens/vídeos; Network-First para HTML; **bypass obrigatório** para headers `range`, `/audio/` e arquivos de áudio (`.mp3`/`.m4a`/etc.). | Nunca cachear respostas `206`; incrementar `CACHE_NAME` ao alterar estratégia. |
| **Campo Estrelado Canvas 2D** | [CorporateBackdrop.astro](../src/shared/effects/CorporateBackdrop.astro) | Renderiza estrelas cintilantes (`#ededed`, `#cfcfcf`, `#9a9a9a`) lendo `--theme-background` no estágio `video`, persistido na Home via `transition:persist="akira-starfield"`. | Manter limpeza do `requestAnimationFrame` e listener de `resize` quando sai do DOM da Home. |
| **Paletas & Atmosfera por Estágio** | [global.css](../src/styles/global.css), [CorporateBackdrop.astro](../src/shared/effects/CorporateBackdrop.astro) | `html[data-theme-stage]` alterna entre `video` (Home `#0e0e10`), `902085` (Sobre `.about-ambient-stage` carmesim-obsidiana em CSS), `1396090` (Projetos claro prata/Kaneda OKLCH) e `607758` (Contato Moebius ciano/âmbar OKLCH). | Preservar tokens OKLCH das páginas internas; garantir contraste em claro (`1396090`) e escuro. |
| **Estabilidade Tipográfica (Zero FOUT)** | [SiteLayout.astro](../src/layouts/SiteLayout.astro), [global.css](../src/styles/global.css) | Preload de fontes locais `.woff2` (`cinzel`, `plus-jakarta-sans`, `jetbrains-mono`) + `Shippori Mincho` com `font-display: block` para zerar saltos de layout no `F5`. | Manter `crossorigin` nos `<link rel="preload" as="font">`. |
| **i18n Estático `/en/...` + Troca T1** | [astro.config.mjs](../astro.config.mjs), [ui.ts](../src/shared/i18n/ui.ts), [SiteLayout.astro](../src/layouts/SiteLayout.astro) | Rotas estáticas geradas em build com `hreflang`, idioma ativo não-clicável (`<span>`), marquee/starfield persistidos na Home e `html.is-lang-switching` suprimindo fade global entre `PT ↔ EN`. | Toda nova página deve ser criada nas duas árvores (`src/pages/` e `src/pages/en/`). |

---

## 5. Regras de Negócio & Contratos Já Existentes
- **Identidade:** sem marca de topo lateral; navegação centralizada no desktop (`SiteLayout.astro`), título `DEYVID ALVES // AKIRA`, rodapé minimalista exibindo apenas o cargo (`ENGENHEIRO DE SOFTWARE` / `SOFTWARE ENGINEER`).
- **Centralização dos Canais:** links de redes sociais (`GITHUB`, `LINKEDIN`, `INSTAGRAM`) residem exclusivamente em `/contato` (`ContatoView.astro`) e `/resumo` (`ResumoView.astro`), sem repetição no rodapé ou menu mobile.
- **Estilo Editorial:** zero setas (`↗` / `→`) nos botões/links, utilizando sublinhados limpos (`underline underline-offset-4`); texto global em caixa alta, com `normal-case` (`Plus Jakarta Sans`) nos textos longos e fichas de leitura em `/sobre` (`SobreView.astro`, `CareerTimeline.astro`) e nos campos editáveis de `/contato`.
- **Volume & Preferências do Player:** volume fixado em `0.7` (`BALANCED_VOLUME`) com controle simples de Mute, persistência de faixa e mudo em `localStorage` (`akira-audio-prefs-v2`).

---

## 6. Dívidas Técnicas & Pontos Frágeis
1. **Número de WhatsApp Placeholder:** `profile.whatsappNumber` em [profile.ts](../src/shared/config/profile.ts) está com `'5500000000000'`, impedindo envio real pelo formulário de `/contato` até preenchimento do número definitivo.
2. **Localização Incompleta em Projetos (`EN`):** os arquivos em `src/content/projects/*.md` (títulos, `summary`, `type`) e labels dos filtros (`BACKEND`, `FRONTEND`, `FULLSTACK`) ainda são exibidos em português mesmo em `/en/projetos` e `/en/resumo`.
3. **Case Studies Vazios:** os arquivos `01-distributed-event-bus.md` a `04-infra-observability-dashboard.md` têm apenas frontmatter (corpo Markdown vazio) e não há rota de detalhe `/projetos/[slug]` (apenas `05-mare-alerta.md` possui case study escrito).
4. **Assets não utilizados em scripts/fontes:** `scripts/optimize-video.mjs` (legado de vídeo removido) e fontes extras em `src/assets/fonts/` (`syne-700.woff2`, `zen-kaku-gothic-*.woff2`) não são importados atualmente.
5. **Plano Anterior Fora de `docs/`:** `plan.md` na raiz do projeto documenta o roadmap original pré-SDD e pode ser arquivado ou substituído por specs em `docs/features/`.
