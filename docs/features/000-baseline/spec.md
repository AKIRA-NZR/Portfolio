---
feature: 000-baseline
status: verified
created: 2026-12-11
updated: 2026-12-13
---

# Spec Baseline: Portfólio Pessoal (`DEYVID ALVES // AKIRA`)

> **Propósito:** Registrar formalmente os requisitos funcionais e não-funcionais já atendidos pelo sistema em sua versão `2.0.0`, servindo de referência de regressão para futuras evoluções em `docs/features/`.

---

## 1. Requisitos Funcionais já Implementados

- **RF-01 — Navegação Editorial Bilíngue (`PT / EN`):** o visitante navega entre Início, Sobre, Projetos, Contato e Modo Rápido tanto em português (`/`, `/sobre`, `/projetos`, `/contato`, `/resumo`) quanto em inglês (`/en/...`) via `PT / EN` (com troca suave T1 na Home e sem recarregamento ao clicar no idioma já ativo).
- **RF-02 — Hero Home Atmosférico & Atalho para Recrutadores:** a página inicial exibe campo estrelado Canvas 2D (`#cosmicStarfieldCanvas`), marquee monumental (`DEYVID ALVES · 亮 · ENGENHEIRO DE SOFTWARE`), 32 filetes `1.5px` R4 reativos ao áudio, legenda em `Shippori Mincho`, botão `EXPLORAR PROJETOS` e link `MODO RÁPIDO`.
- **RF-03 — Player de Música Contínuo Entre Páginas:** o visitante inicia a reprodução manualmente ou no 1º clique da visita (começando por `DANCIN` em uma fila de 12 faixas com capas circulares), alterna faixas, controla seek/mute e mantém música + vinil (`RAF`) + popover contínuos entre rotas.
- **RF-04 — Página Sobre & Linha do Tempo (*Bastidores*):** exibe apresentação em `Plus Jakarta Sans`, ficha lateral de 4 itens (`Pará, Brasil`), 13 ferramentas com ícones (`ToolIcon`) e **Bastidores** (`CareerTimeline` com 5 marcos de `2022` a `2026 · ATUAL` e 9 fotos WebP com lightbox `×`).
- **RF-05 — Catálogo & Filtro de Projetos (`V2 + L2 + A1-Pro`):** exibe os 6 projetos da Content Collection ordenados por `order`, com filtro compacto em `Cinzel` (`TODOS`, `BACKEND`, `FRONTEND`, `FULLSTACK`, `IA / ML`), cards translúcidos e fundo Canvas 2D de pontos magnéticos rubi (`#projectsDotsCanvas`) com supressão suave sobre o filtro e o player.
- **RF-06 — Hub de Contato Direto (WhatsApp + Gmail Web):** exibe e-mail com botão de copiar apenas por ícone, links sociais (`GITHUB`, `LINKEDIN`, `INSTAGRAM`) e formulário minimalista com linhas inferiores (`Nome`, `Assunto / Empresa`, `Mensagem`) enviando para WhatsApp (`wa.me/5591993649983`) ou abrindo o **Gmail Web** já preenchido.
- **RF-07 — Modo Rápido & Download do Currículo:** reúne resumo conversacional (com residência no Pará), stack, os 6 projetos com cards translúcidos de holofote suave, *Bastidores* e contato (`/resumo` e `/en/resumo`), com ações limpas para voltar ao portfólio e baixar diretamente `deyvid-alves-curriculo.pdf`.

---

## 2. Requisitos Não-Funcionais já Garantidos

- **RNF-01 — Build 100% Estático (`GitHub Pages`):** as 10 páginas são compiladas estaticamente via `npm run build` (`astro build`) com `26.1 KB` de JS total, zero dependência de servidor Node/SSR e suporte a `BASE_URL` via `withBase()`.
- **RNF-02 — Áudio Sob Demanda (`Zero Bandwidth Waste`):** `<audio>` usa `preload="none"`, evitando download antecipado dos MP3s, e `sw.js` (`portfolio-cache-v5`) ignora byte-ranges (`206`) e `/audio/`.
- **RNF-03 — Estabilidade de Carregamento (`Zero FOUT / CLS`):** as 4 fontes `.woff2` em uso são servidas localmente com `font-display: block` e estilos inline em produção (`inlineStylesheets: 'always'`).
- **RNF-04 — Responsividade & Acessibilidade:** zero overflow horizontal de `320px` a `1440px+`, foco visível por teclado, `Escape` fecha o popover/drawer/lightbox e animações JS/CSS respeitam `prefers-reduced-motion`.
