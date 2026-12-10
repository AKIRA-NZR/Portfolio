# Plano & Pipeline de Evolução — Portfólio (V3)

> **Regra Inegociável (Design System Congelado):**
> Nenhuma etapa deste plano altera a paleta **OKLCH por stage** (`video`, `902085`, `1396090`, `607758`), os tokens `--theme-*` em `@theme inline`, as fontes (`Cinzel`, `Plus Jakarta Sans`, `JetBrains Mono`), os filetes técnicos ou a estética editorial já validada em `src/styles/global.css`. Toda nova interface deve consumir exclusivamente os tokens semânticos existentes.
>
> **Modo de Execução:** **1 etapa por vez.** Cada módulo só entra em implementação após analisarmos as opções, escolhermos a abordagem adequada e alinharmos os detalhes práticos.

---

## Diagnóstico do Estado Atual (Mapeado por Subagentes)

Baseado na leitura direta de `package.json`, `astro.config.mjs`, `public/sw.js`, `src/layouts/SiteLayout.astro`, `src/styles/global.css`, `src/shared/config/profile.ts`, `src/content.config.ts` e `src/pages/*.astro`:

1. **Navegação MPA sem persistência de mídia (`SiteLayout.astro`):** cliques entre `/`, `/sobre`, `/projetos` e `/contato` fazem full-page reload, reiniciando qualquer `<audio>` em reprodução.
2. **Cache / Service Worker (`public/sw.js` — `akira-portfolio-v3`):** só intercepta `/images/front/`, `/videos/`, `/_astro/` e extensões de imagem/vídeo/fonte com `status === 200`. Áudio (`.mp3`, `.ogg`, `.m4a`) exige tratamento seguro para requisições `Range` (`206 Partial Content`), especialmente no Safari/iOS.
3. **Redes sociais repetidas em 3 lugares:** `profile.socials` é renderizado no drawer mobile (`SiteLayout.astro`), no `<footer>` de todas as páginas (`SiteLayout.astro`) e repetido no corpo de `src/pages/contato.astro` (junto com e-mail hardcoded fora de `profile.ts`).
4. **Identidade e Recrutadores:** o site expõe apenas o apelido `AKIRA` (nome real `Deyvid Alves` hoje aparece só no `README.md`), a home (`index.astro`) não possui CTA para CV/resumo nem stack imediata, e os campos `metrics`, `cliCommand`, `cliOutput` e corpo Markdown de `src/content/projects/*.md` não são renderizados em `projetos.astro`.
5. **Seção "Sobre Mim" incompleta (`src/pages/sobre.astro`):** possui 2 frases curtas repetindo a bio da home, foco majoritário em ferramentas (`profile.tools`) e um bloco esquerdo com placeholder `"ESPAÇO RESERVADO"`, ignorando `previewImage`, `codeFileName` e `codeLines` já preenchidos em `profile.corePrinciples`.
6. **Código morto legado (`src/features/**`):** os arquivos em `src/features/` não possuem imports ativos no projeto atual e referenciam classes/campos que não existem mais na arquitetura corrente.

---

## Pipeline de Desenvolvimento (Ordem das Etapas)

```text
[Etapa 1: Player de Música] ──▶ [Etapa 2: Identidade & UX Recrutadores] ──▶ [Etapa 3: Sobre Mim & Limpeza de Redes] ──▶ [Etapa 4: Experiência Livro / Mangá / Carrossel]
```

> **Nota de dependência arquitetural:** A decisão da **Etapa 1** sobre adotar ou não `<ClientRouter />` (`astro:transitions`) prepara diretamente a base para o áudio contínuo e para as transições de capítulos da **Etapa 4**.

---

## ETAPA 1 (FOCO ATUAL) — Player de Música Nativo Contínuo

**Responsável:** *Audio Player Specialist*
**Objetivo:** Permitir que o visitante reproduza músicas escolhidas por você sem cortar ao navegar entre páginas, respeitando políticas de autoplay dos navegadores, acessibilidade, Deploy em sub-caminho (`withBase()`) e temas claro/escuro OKLCH (especialmente `/projetos` em `color-scheme: light` e as rotas escuras).

### Opção 1A — `<ClientRouter />` (`transition:persist`) + HTML5 `<audio>` Nativo + Vanilla TS + Media Session API *(Recomendada)*
- **Ferramentas:** Astro 7 `<ClientRouter />` (`astro:transitions`), `transition:persist="akira-audio-player"`, `HTMLAudioElement`, `localStorage`, `navigator.mediaSession`.
- **Como funciona:**
  - `SiteLayout.astro` passa a usar `<ClientRouter />`. Ao trocar de rota, o Astro substitui `<main>`, `data-theme-stage` e metadados mantendo o componente `MusicPlayer.astro` vivo no DOM sem corte de áudio.
  - Playlist centralizada em `src/shared/config/playlist.ts` usando `withBase('/audio/...')` e `preload="none"` antes do primeiro play (zero impacto no LCP e na banda inicial).
  - Controlador singleton em Vanilla TS (`audioController.ts`) com Play/Pause, Anterior/Próxima, barra de progresso/seek, Mute/Volume e controles nativos na tela de bloqueio do SO/celular via `MediaSession`.
  - Inicia **sempre pausado** (opt-in para não frustrar recrutadores); salva em `localStorage` apenas preferências de faixa e volume.
  - Visual com `.refined-card`, `bg-surface-container/80`, `backdrop-blur-md`, `border-outline-variant/60` e `font-mono` (adapta-se automaticamente aos 4 stages OKLCH).
- **Vantagens:**
  - **0 kB** de dependências externas (`package.json` intacto).
  - Áudio 100% contínuo entre rotas e streaming nativo pelo navegador.
  - Integração nativa com teclas multimídia e lockscreen mobile.
- **Trade-offs:**
  - Exige envolver inicializações de scripts atuais (`SiteLayout.astro` e `projetos.astro`) em `astro:page-load` e evitar listeners duplicados no `window`.
  - No iOS Safari, `audio.volume` é read-only via JS (funciona apenas `muted` no navegador; volume pelos botões físicos).
  - `public/sw.js` precisa ser atualizado (`akira-portfolio-v4`) para **não interceptar/quebrar requisições `Range` (`206 Partial Content`)** de arquivos de áudio.

### Opção 1B — `<ClientRouter />` (`transition:persist`) + Web Audio API (`AudioContext` + `GainNode` + `AnalyserNode`)
- **Ferramentas:** Astro `<ClientRouter />`, Web Audio API (`AudioContext`, `MediaElementAudioSourceNode`, `GainNode`, `AnalyserNode`), `<audio>`, `MediaSession`.
- **Como funciona:**
  - Mesma base de persistência da Opção 1A, porém o sinal do `<audio>` passa por um grafo Web Audio (`GainNode` -> `AnalyserNode` -> `destination`).
  - Permite **fade-in/fade-out exponencial (~250ms)** ao dar play/pause/trocar faixa, controle de ganho/volume por software inclusive no iOS e um micro-visualizador real de 5–8 filetes `1.5px` em `--color-accent-stage` via `requestAnimationFrame` (ativo apenas quando tocando e aba visível).
- **Vantagens:**
  - Controle real de volume no iOS via `GainNode` e transições sonoras suaves sem estalos.
  - Espectrograma/barrinhas reativas reais à frequência da música com zero pacote externo.
- **Trade-offs:**
  - Maior complexidade no Safari/iOS: `AudioContext` exige `.resume()` síncrono dentro do evento de clique e tratamento de estado `interrupted` ao bloquear o celular (precisa fallback para `<audio>` direto).
  - Restrição CORS caso as músicas venham de domínio externo sem `Access-Control-Allow-Origin: *`.
  - Consumo leve extra de CPU caso o loop visual não seja estritamente pausado em `visibilitychange`.

### Opção 1C — Estado Desacoplado (`nanostores` + `howler.js`) + `<ClientRouter />` (`transition:persist`)
- **Ferramentas:** `nanostores`, `@nanostores/persistent` (~1 kB), `howler` (~10 kB gzip com `html5: true`), `<ClientRouter />`.
- **Como funciona:**
  - O estado global da trilha (`$currentTrackIndex`, `$isPlaying`, `$volume`, `$isMuted`) fica em stores reativas acessíveis por qualquer componente da página (dock no canto + controles extras dentro do drawer mobile ou botões em projetos específicos).
  - O motor `Howl` gerencia fallback de codecs (`['ogg', 'mp3']`), fade nativo (`howl.fade()`) e eventos unificados.
- **Vantagens:**
  - UI e motor de áudio completamente desacoplados; fácil espelhar controles em múltiplos lugares da interface (ex.: dock desktop + barra no drawer mobile) sem duplicar lógica.
  - Tratamento maduro de codecs e eventos cross-browser.
- **Trade-offs:**
  - Adiciona ~11–13 kB gzip de JS e novas dependências ao projeto hoje 100% vanilla.
  - Exige obrigatoriamente `html5: true` no Howler (sem isso, ele baixa e decodifica o MP3 inteiro em RAM antes de tocar, prejudicando 4G/mobile); com `html5: true`, herda as mesmas limitações de autoplay/`Range` do Safari da Opção 1A.

### Opção 1D (Contraponto Comparativo) — MPA Puro (Sem `<ClientRouter />`) + Resume via `sessionStorage`
- **Ferramentas:** HTML5 `<audio>` nativo, `pagehide` salvando `{ trackIndex, currentTime, wasPlaying }` em `sessionStorage`.
- **Como funciona:** Não altera a navegação tradicional de `SiteLayout.astro`; ao trocar de página, recarrega o HTML e tenta retomar a música no segundo salvo.
- **Vantagens:** Zero mudança nos scripts de `SiteLayout.astro` e `projetos.astro`.
- **Trade-offs (Críticos):** Corta o áudio com silêncio perceptível a cada troca de página e **esbarra no bloqueio de autoplay (`NotAllowedError`) no Safari/iOS e Chrome**, porque o reload perde o gesto do usuário — forçando o visitante a clicar Play novamente em toda página. *Não recomendada para player contínuo.*

### Decisões Consolidadas da Etapa 1 (Player de Música — Pronto para Virar Skill após Finalização)
- **Motor & Persistência:** Escolhida a **Opção 1A** (`<ClientRouter />` + `transition:persist="akira-audio-player"` + HTML5 `<audio>` com `preload="none"` + `MediaSession` + `localStorage` sem autoplay) e `sw.js` atualizado (`akira-portfolio-v4`) com pass-through para `Range` (`206`) e áudio.
- **Layout & Posicionamento:** Cápsula flutuante fixa no canto inferior direito (`fixed bottom-3 right-3 sm:bottom-5 sm:right-5`, movendo-se junto com o scroll sem ficar presa dentro do `<footer>`). Para não interferir com os demais elementos da página:
  - `<footer>` mantém marca e redes sociais à esquerda com área livre na direita (`sm:pr-64`) e `pb-16 sm:pb-8` no mobile;
  - `<main>` usa `pb-24` nas páginas roláveis (`/sobre` e `/projetos`) e `max-w-5xl` em ambas para respiro lateral no desktop.
- **Design Estilo Player de Celular (Limpo e Opaco):**
  - **Cápsula colapsada:** apenas capa reservada do álbum + nome da música + botão circular de Play/Pause (sem sublegenda, sem setinha `▲`/`▾`, sem numerações e sem rótulo `"TOCANDO"`/`"PAUSADO"`).
  - **Popover expandido:** capa maior do álbum, título + sublegenda/artista (visível apenas aqui dentro), botão único de mudo/som com volume equilibrado travado em **70%** (`0.7`), barra de progresso com tempos e controles centralizados (`Anterior`, `Play/Pause`, `Próxima`).
  - **Fila de reprodução:** sem título `"FAIXAS DISPONÍVEIS"` e sem prefixos numéricos (`01.`); exibe altura fixa para **2 faixas visíveis** (`max-h-[6rem]`), com rolagem suave para 3+ faixas.
  - **Superfícies & Cores por Stage:** fundo com `96%` de opacidade e ícones internos sólidos. Em `/projetos` (`stage="1396090"`), evita branco estourado usando pedra fosca neutra (`--player-bg`); em `/contato` (`stage="607758"`), suaviza a saturação ciano mantendo alto contraste.
- **Preparação para Músicas & Capas Reais:** diretórios `public/audio/` e `public/audio/covers/` prontos para receber as faixas e capas definitivas (com conversão/normalização via `@ffmpeg-installer/ffmpeg` assim que os nomes/fontes das músicas forem informados).
- **Próximo passo pós-aprovação da Etapa 1:** extrair esse padrão completo do player contínuo para uma **nova skill reutilizável**.

---

## ETAPA 2 — Identidade (Nome Real vs. Apelido + Título) & Experiência para Recrutadores

**Responsável:** *Recruiter UX & Identity Architect*
**Objetivo:** Dar clareza imediata para Tech Recruiters e Tech Leads nos primeiros 5–10 segundos (nome real `Deyvid Alves`, papel técnico, stack, currículo e evidências de arquitetura), preservando a personalidade `AKIRA` e o Design System atual.

### Variações de Nome & Título (Para Escolha)
1. **Nome Real Protagonista + `AKIRA` como Selo/Handle *(Recomendada)*:** `DEYVID ALVES` assume `<title>`, `<meta author>`, `<h1>` da Home e assinatura; `AKIRA` permanece na `.brand-signature` do header (ou como selo `// AKIRA`) e nos handles (`@AKIRA-NZR`). Subtítulo objetivo: `DESENVOLVEDOR BACK-END · JAVA & ARQUITETURA DE SOFTWARE` (removendo o termo "entusiasta").
2. **Assinatura Dual Editorial (`DEYVID ALVES // AKIRA`) Sem Cargo Fixo:** Home exibe `DEYVID ALVES` + `// AKIRA`, substituindo título de cargo por uma linha factual de especialidades: `JAVA 21 · SPRING BOOT · POSTGRESQL · DOCKER · SISTEMAS DISTRIBUÍDOS`.
3. **Identidade Nominal Corporativa Total:** `DEYVID ALVES` em toda a interface e `<title>`; `AKIRA` aparece apenas como handle do GitHub e nota de origem no `/sobre`.

### Abordagens Arquiteturais/UX para Recrutadores

#### Opção 2A — Triagem Rápida na Home + Case Studies em `/projetos/[slug]` + Snippets Reais em `/sobre` *(Recomendada)*
- **Como funciona:**
  - `profile.ts` recebe `fullName`, `availability` (ex.: `REMOTO · BRASIL · DISPONÍVEL`), e `resumeUrl` (PDF em `public/`).
  - `index.astro` mantém o minimalismo, adicionando apenas micro-tag de disponibilidade, 1 linha de stack principal e botão secundário discreto ao lado de `EXPLORAR PROJETOS` (`BAIXAR CV ↗` ou `CONTATO`).
  - Criação de rota dinâmica `src/pages/projetos/[slug].astro` usando `render(project)` para exibir o Markdown completo (problema, diagrama de arquitetura, decisões técnicas, `cliCommand`), aplicando `normal-case` pontual apenas nos blocos longos de leitura técnica.
  - `sobre.astro` troca o placeholder `"ESPAÇO RESERVADO"` pelos blocos `codeFileName` e `codeLines` já existentes em `profile.corePrinciples`.
- **Vantagens:** Atende o recrutador em 10s na Home e aprofunda arquitetura para o Tech Lead via URL compartilhável (`/projetos/05-mare-alerta`); Zero-JS extra.
- **Trade-offs:** Exige escrever o corpo Markdown dos projetos `01` a `04` (hoje só `05-mare-alerta.md` tem conteúdo completo), auditar nomes/métricas para não exibir dados ilustrativos como produção e manter o PDF externo atualizado.

#### Opção 2B — Visão Dual: "Modo Editorial" + Rota Executiva `/cv` (`@media print`)
- **Como funciona:** Mantém as 4 páginas atuais intactas e adiciona uma rota `/cv` no header com ficha completa em filetes `1px` gerada 100% a partir de `profile.ts` + `projects`, com botão `IMPRIMIR / SALVAR PDF` via CSS `@media print`.
- **Vantagens:** Preserva 100% da Home cinematográfica sem nenhuma informação adicional e elimina a necessidade de manter um PDF manual separado.
- **Trade-offs:** Exige manter CSS específico de `@media print` (alto contraste claro para impressão a partir de temas escuros) e pode passar despercebido se não estiver bem sinalizado na Home.

#### Opção 2C — Cards Auditados com Gaveta `<dialog>` Nativo + Schema Enriquecido
- **Como funciona:** Evolui `src/content.config.ts` com `role`, `organization` (ex.: `MONKEYCODE`, `VOIDCUBE-TECH`, `AUTORAL`) e `highlights` verificáveis (auditando `metrics` para evitar números sem benchmark documentado). Em `/projetos`, adiciona botão `DETALHES TÉCNICOS` abrindo um `<dialog>` nativo em vidro fumê com Markdown + CLI sem sair da página.
- **Vantagens:** Foco em credibilidade técnica e trabalho em equipe real; inspeção rápida sem abrir múltiplas abas.
- **Trade-offs:** `<dialog>` não gera URL direta compartilhável por projeto (a menos que sincronizado com `?projeto=`) e exige cuidado de densidade nos cards em telas de `320px`.

---

## ETAPA 3 — Seção "Sobre Mim" & Desduplicação das Redes Sociais

**Responsável:** *Content & About Section Architect*
**Objetivo:** Eliminar a repetição de `profile.socials` (hoje em 3 lugares), limpar hardcodes/código morto (`src/features/**`) e transformar `/sobre` em um espaço genuinamente autoral ("falar só sobre mim").

### Parte A — Desduplicação das Redes & Contato (3 Opções)
1. **Opção 3A-1 — Separação de Papéis:** Footer mostra apenas assinatura + link direto para `/contato`; Drawer mobile remove o bloco de redes; `/contato` vira o hub exclusivo de canais (com e-mail copiável da fonte única `profile.ts` + redes enriquecidas com `@handle` e propósito, sem repetir `EMAIL` duas vezes na tela).
   - *Vantagem:* Zera 100% da repetição e dá propósito real à página `/contato`.
   - *Trade-off:* Abrir GitHub/LinkedIn exige 1 clique até `/contato`.
2. **Opção 3A-2 — Ponte Rápida vs. Hub:** Footer exibe apenas os **2 links-chave profissionais** (`GITHUB ↗` e `LINKEDIN ↗` via flag `showInFooter`); Drawer remove o grid de 4 redes; `/contato` reúne disponibilidade, e-mail e todas as redes contextualizadas.
   - *Vantagem:* Recrutadores acessam GitHub/LinkedIn de qualquer página em 1 clique sem poluir mobile.
   - *Trade-off:* Leve sobreposição de GitHub/LinkedIn entre footer e `/contato`.
3. **Opção 3A-3 — Footer como Único Dono das Redes:** Footer mantém os canais sociais globais; Drawer remove a duplicata; `/contato` remove a lista de redes e foca 100% em ação direta (copiar e-mail, abrir `mailto:`, fuso/horário, modalidade de contratação).
   - *Vantagem:* `profile.socials` renderizado em exatamente 1 lugar do site.
   - *Trade-off:* Quem entra em `/contato` procurando o LinkedIn precisa olhar para o footer logo abaixo.

### Parte B — Arquitetura da Seção "Sobre Mim" (3 Opções)
1. **Opção 3B-1 — Dossiê Editorial em 2 Camadas (Pessoa Primeiro, Engenharia Depois):** Topo `7/12 + 5/12` com história pessoal em `Plus Jakarta Sans` (opt-out pontual do `uppercase` global para leitura fluida) ao lado de uma **Ficha Pessoal** em filetes `1px` (origem, base/fuso, interesses fora do código: música, mangá, PKM); abaixo, substitui `"ESPAÇO RESERVADO"` pelos `codeLines` reais ou ferramentas.
   - *Vantagem:* Protagonismo humano imediato sem esconder o lado técnico; zero alteração no Design System.
   - *Trade-off:* Página um pouco mais longa no mobile; depende de você fornecer seu texto pessoal.
2. **Opção 3B-2 — Formato Entrevista de Revista (Q&A em 1ª Pessoa) + Retrato/Arte Integrado:** Substitui `"ESPAÇO RESERVADO"` por foto pessoal tratada em P&B/halftone (ou arte curada via `ResponsivePicture.astro`) com legenda editorial (`FIG. 01`), acompanhada de 4 respostas curtas estilo entrevista em filetes `1px` (`01 // COMO COMECEI`, `02 // POR QUE BACK-END`, `03 // FORA DO TERMINAL`, `04 // PRÓXIMOS PASSOS`).
   - *Vantagem:* Autêntico, humano e com cara de revista editorial; reutiliza os componentes atuais.
   - *Trade-off:* Deixa `corePrinciples` técnicos secundários (migram para `/projetos`).
3. **Opção 3B-3 — Abas Editoriais na Página Sobre (`[01 // PESSOA]` vs. `[02 // OFÍCIO & STACK]`):** Aba padrão dedicada 100% à sua história, referências culturais (origem do nome Akira, música) e rotina; segunda aba exibe ferramentas + pilares técnicos + `codeLines`.
   - *Vantagem:* Separação literal — fala **só sobre você** na abertura sem competir com ícones técnicos.
   - *Trade-off:* Conteúdo da 2ª aba exige clique para aparecer (requer `aria-selected`/`role="tablist"` bem implementado).

---

## ETAPA 4 — Navegação & Leitura em Páginas de Livro / Mangá / Carrossel

**Responsável:** *Book & Manga Page-Turn Architect*
**Objetivo:** Evoluir a apresentação das seções/projetos para uma experiência tátil de livro/mangá ou carrossel editorial (aproveitando inclusive as fontes japonesas/editoriais já presentes em `src/assets/fonts/` como `shippori-mincho-700.woff2` e `zen-kaku-gothic` sem quebrar as cores OKLCH, SEO, acessibilidade, recrutadores ou o áudio contínuo).

### Opção 4A — Livro/Mangá Físico Interativo (`page-flip` / `StPageFlip`)
- **Stack adicionada:** `page-flip` (~15–20 kB gzip vanilla TS, ou ~70 kB com React wrapper).
- **Como funciona:** Desktop exibe páginas duplas (*spread* com capa dura, sombra de lombada e dobra física arrastável pelo canto); mobile alterna para página única com swipe. Cada virada atualiza `data-theme-stage` para transicionar os tokens OKLCH.
- **Vantagens:** Literalidade máxima com a metáfora de livro/mangá; impacto visual memorável.
- **Trade-offs:** Altura fixa dificulta textos variáveis e filtros em `/projetos`; eventos de drag podem atrapalhar seleção de texto e cliques em links se não calibrados; exige barra de índice rápido + rotas paralelas para não frustrar recrutadores apressados nem prejudicar SEO.

### Opção 4B — Zine / Revista Digital de Capítulos (`ClientRouter` + `Motion` já instalado / `Lenis` + CSS 3D Spine)
- **Stack adicionada:** `<ClientRouter />` (nativo Astro) + `motion` (`^14.10.1` já no `package.json`) + `lenis` (~5 kB gzip) — ou `gsap` (~38 kB) caso queira scroll-jacking.
- **Como funciona:** Mantém as rotas reais (`/`, `/sobre`, `/projetos`, `/contato`), adicionando eixo central de **lombada editorial (`1px` + dobra sutil)** nos grids de desktop e transições cinematográficas de página (`perspective` + `rotateY` leve) ao trocar de capítulo ou projeto. Mobile colapsa em leitura vertical natural.
- **Vantagens:** Bundle mínimo (~5 kB), SEO e seleção de texto 100% nativos, acessibilidade alta, URLs diretas para recrutadores e integração natural com áudio contínuo via `transition:persist`.
- **Trade-offs:** A transição é cinematográfica em CSS 3D plano (não tem o canto da folha dobrando de forma orgânica como papel físico); requer adaptação de scripts para `astro:page-load`.

### Opção 4C — Carrossel Editorial "Volume de Mangá" (`Embla Carousel` + Rotas com `<ClientRouter />`) *(Excelente Custo-Benefício)*
- **Stack adicionada:** `embla-carousel` + `embla-carousel-wheel-gestures` (~7–9 kB gzip) + `<ClientRouter />`.
- **Como funciona:** Aplica o leitor de páginas exatamente onde há densidade de itens (`/projetos` e pilares de `/sobre`). No desktop, cada slide é um **spread duplo com lombada central** (arte/terminal/diagrama à esquerda + resumo/stack/links à direita), numeração editorial (`VOL. 01 — PÁG. 02/05`), filtro de categoria dinâmico e **botão de alternância `MODO LIVRO | VER GRADE`** para recrutadores com pressa. No mobile, swipe tátil firme 1-por-1.
- **Vantagens:** Une diretamente a ideia de carrossel com a estética de volume de mangá; bundle minúsculo (~9 kB); seleção de texto perfeita; toggle instantâneo para grade completa; URL `?p=` compartilhável.
- **Trade-offs:** Deslizamento editorial suave em vez de deformação física de folha dobrando pelo canto.

### Opção 4D — Híbrido WebGL Page-Curl Shader (`Three.js` / `@react-three/fiber`) + Painel HTML
- **Stack adicionada:** `three` (~120 kB gzip lazy via `client:idle`) ou `@astrojs/react` + `@react-three/fiber` (~210+ kB gzip).
- **Como funciona:** Shader GLSL com dobra cilíndrica/cônica real de folha **exclusivamente na moldura visual à esquerda** (folheando as artes de `frontImages.ts` no `/sobre` ou capa do projeto), enquanto textos, métricas e links permanecem em HTML/CSS vetorial nítido à direita. Mobile usa `frameloop="demand"` ou fallback automático para swipe CSS.
- **Vantagens:** Efeito 3D de vanguarda sem destruir nitidez tipográfica, SEO ou legibilidade de código.
- **Trade-offs:** Maior peso de bundle e complexidade de shader; exige `renderer.dispose()` em trocas de página com `<ClientRouter />` e cuidado térmico/GPU no mobile rodando junto com vídeo e blur.

---

## Próximo Passo Imediato: Conversar sobre a Etapa 1 (Player de Música)

Antes de escrever qualquer código, vamos decidir juntos sobre a **Etapa 1**:
1. Qual abordagem de motor prefere (**1A HTML5 Nativo**, **1B Web Audio + Fade/Visualizador** ou **1C Nanostores + Howler**)?
2. Como quer escolher e hospedar as músicas (arquivos locais em `public/audio/` ou links) e quantas faixas serão?
3. Prefere o player **colapsado discreto** no canto inferior direito que expande ao clicar, ou outra disposição na tela?
