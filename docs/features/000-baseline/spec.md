---
feature: 000-baseline
status: verified
created: 2026-12-11
updated: 2026-12-27
---

# Spec Baseline: Portfólio Pessoal (`DEYVID ALVES // AKIRA`)

> **Propósito:** Registrar formalmente os requisitos funcionais e não-funcionais já atendidos pelo sistema em sua versão `2.1.0`, servindo de referência de regressão para futuras evoluções em `docs/features/`.

---

## 1. Requisitos Funcionais já Implementados

- **RF-01 — Navegação Editorial Bilíngue (`EN / PT`, inglês padrão):** o visitante navega entre Home, About, Projects, Contact e Recruiter Mode em inglês na raiz (`/`, `/sobre`, `/projetos`, `/contato`, `/resumo`) e em português sob `/pt/` (`/pt`, `/pt/sobre`, `/pt/projetos`, `/pt/contato`, `/pt/resumo`) via `EN / PT`, com `"Deyvid Alves"` em texto puro (60% opacidade) apenas na Home, ícone GitHub (`18px`, sem borda) em todas as páginas e menu mobile sem seta no botão `Recruiter mode`.
- **RF-02 — Hero Home Atmosférico & Atalho para Recrutadores:** a página inicial exibe fluido WebGL (`homeFluidWebgl.ts`, `max 640px`, `30fps`, `highp`, hash polinomial, `any-pointer: fine`, boot inline frame 0 + loop em `120ms` com fallback CSS em iPads/mobile), manifesto editorial em `Plus Jakarta Sans` com animação óptica por letra, filamento editorial `S1` (`#homeSpectrumFilament`) reativo ao áudio, ação `Explore projects` / `Explorar projetos` (`bg-background/35`) e atalho `Recruiter mode` / `Modo recrutador`.
- **RF-03 — Player de Música Contínuo Entre Páginas:** o visitante inicia a reprodução manualmente (fila de 15 faixas com capas circulares abrindo com `1. DOOMSDAY`, `2. GONE WITH THE SADNESS` e `3. SHOW ME HOW`), alterna faixas, controla seek/mute e mantém música + vinil (`RAF`) + popover contínuos entre rotas, com mini player compacto e sem cápsula/borda em todos os viewports.
- **RF-04 — Página Sobre & Linha do Tempo (*Bastidores*):** exibe apresentação em `Plus Jakarta Sans`, ficha lateral de 4 itens (`Pará, Brasil`), 13 ferramentas agrupadas com ícones (`ToolIcon`) e **Bastidores** (`CareerTimeline` com 6 marcos em `JetBrains Mono`: `NOV / 2022`, `FEV / 2024`, `FEV / 2025`, `NOV / 2025`, `NOV / 2026` e `ATUAL`, incluindo **Periphelion** e **Maré Alerta** em seções separadas, e 10 fotos WebP com lightbox `×`).
- **RF-05 — Catálogo & Filtro de Projetos (Obsidiana Pura + L2):** exibe os 6 projetos da Content Collection ordenados por `order` (com `Periphelion` renomeado), filtro compacto em linha única (`flex-wrap: nowrap`, `ALL`/`TODOS`..`AI / ML`/`IA / ML`), lista editorial `28% | 72%` e malha magnética Canvas 2D (`#projectsDotsCanvas`, mouse no desktop + órbita suave no mobile) com *idle sleep* e batching.
- **RF-06 — Hub de Contato Direto (WhatsApp + Gmail Web):** sob fundo **U3 · Câmara Escura 35mm** (`#0c0c0d`, névoa platina + vinheta), exibe título em `Syne`, e-mail em `Plus Jakarta Sans` com botão de copiar apenas por ícone (sem subtítulo de oportunidades), links sociais (`X` `@Akir4_nzr`, `LINKEDIN`, `INSTAGRAM`) e formulário minimalista com linhas inferiores (`Nome`, `Assunto / Empresa`, `Mensagem`) enviando para WhatsApp (`wa.me/5591993649983`) ou abrindo o **Gmail Web** já preenchido.
- **RF-07 — Modo Recrutador & Download do Currículo:** reúne resumo conversacional (com residência no Pará), stack, os 6 projetos com cards translúcidos de holofote suave, *Bastidores* e contato (`/resumo` e `/pt/resumo`), com ações limpas para voltar ao portfólio e baixar diretamente `deyvid-alves-curriculo.pdf`.

---

## 2. Requisitos Não-Funcionais já Garantidos

- **RNF-01 — Build 100% Estático (`GitHub Pages`):** as 10 páginas são compiladas estaticamente via `npm run build` (`astro build`) com `39.3 KB` de JS total, zero dependência de servidor Node/SSR e suporte a `BASE_URL` via `withBase()`.
- **RNF-02 — Áudio Sob Demanda (`Zero Bandwidth Waste`):** `<audio>` usa `preload="none"`, evitando download antecipado dos MP3s, e `sw.js` (`portfolio-cache-v6`) ignora byte-ranges (`206`) e `/audio/`.
- **RNF-03 — Estabilidade de Carregamento (`Zero FOIT / WebGL Estável`):** as 3 fontes `.woff2` em uso (`syne`, `plus-jakarta-sans`, `jetbrains-mono`) são servidas localmente com `font-display: swap` e estilos inline em produção (`inlineStylesheets: 'always'`), com `pagehide` cleanup evitando queda para CSS mobile em `F5` repetidos.
- **RNF-04 — Responsividade & Acessibilidade:** zero overflow horizontal de `320px` a `1440px+`, foco visível por teclado, `Escape` fecha o popover/drawer/lightbox e animações JS/CSS respeitam `prefers-reduced-motion`.
