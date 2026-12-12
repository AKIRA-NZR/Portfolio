---
feature: 000-baseline
status: verified
created: 2026-12-11
---

# Spec Baseline: Portfólio Pessoal (`DEYVID ALVES // AKIRA`)

> **Propósito:** Registrar formalmente os requisitos funcionais e não-funcionais já atendidos pelo sistema atual, servindo de referência de regressão para todas as próximas evoluções em `docs/features/`.

---

## 1. Requisitos Funcionais já Implementados

- **RF-01 — Navegação Editorial Bilíngue (`PT / EN`):** o visitante pode navegar entre Início, Sobre, Projetos, Contato e Modo Rápido tanto em português (`/`, `/sobre`, `/projetos`, `/contato`, `/resumo`) quanto em inglês (`/en/...`) pelo seletor `PT / EN` no cabeçalho desktop e no drawer mobile.
- **RF-02 — Hero Home Atmosférico & Atalho para Recrutadores:** a página inicial exibe campo estrelado animado (`#cosmicStarfieldCanvas`), marquee monumental (`DEYVID ALVES · 亮 · ENGENHEIRO DE SOFTWARE`), espectro sonoro R4, resumo de posicionamento, botão `EXPLORAR PROJETOS` e link `MODO RÁPIDO`.
- **RF-03 — Player de Música Contínuo Entre Páginas:** o visitante inicia a reprodução manualmente ou no 1º clique da visita em qualquer ponto da página (sem nunca despausar após pausa manual), alterna entre as 8 faixas com capas circulares, ajusta o tempo via barra de progresso, silencia/ativa som e mantém música + rotação do vinil + popover aberto (se expandido) contínuos ao trocar de rota ou idioma.
- **RF-04 — Página Sobre & Linha do Tempo (*Bastidores*):** exibe apresentação pessoal, grade de 10 ferramentas com ícones (`ToolIcon`), linha do tempo cronológica em 2 colunas (2026–2023) com faixa horizontal de quadros de foto (`snap-x`) e lista interativa de pilares de engenharia.
- **RF-05 — Catálogo & Filtro de Projetos:** exibe os projetos da Content Collection ordenados por `order`, permitindo filtrar instantaneamente no cliente por `TODOS`, `BACKEND`, `FRONTEND` e `FULLSTACK`.
- **RF-06 — Hub de Contato Híbrido (WhatsApp + E-mail):** concentra e-mail copiável em 1 clique, links externos (`GITHUB`, `LINKEDIN`, `INSTAGRAM`) sem setas e formulário de 3 campos (`Nome`, `Assunto / Empresa`, `Mensagem`) com envio direto para WhatsApp (`wa.me`) e ação secundária de e-mail (`mailto:`).
- **RF-07 — Modo Rápido Executável & Imprimível:** reúne Sobre (Belém/PA, 20 anos, UNAMA ADS), Projetos, Bastidores e Contato em uma única página linear (`/resumo` e `/en/resumo`) com navegação por âncoras e botão `IMPRIMIR / PDF` em alto contraste claro (`@media print`).

---

## 2. Requisitos Não-Funcionais já Garantidos

- **RNF-01 — Build 100% Estático (`GitHub Pages`):** todas as 10 páginas são compiladas estaticamente via `npm run build` sem dependência de servidor Node/SSR em runtime e com resolução de caminhos compatível com `BASE_URL`.
- **RNF-02 — Áudio Sob Demanda (`Zero Bandwidth Waste`):** o elemento `<audio>` utiliza `preload="none"`, não consumindo banda para MP3s antes da interação inicial do usuário, e o `sw.js` não intercepta byte-ranges (`206`).
- **RNF-03 — Estabilidade de Carregamento (`Zero FOUT / CLS`):** fontes locais `.woff2` são pré-carregadas no `<head>` e os estilos finais são embutidos no HTML de produção (`inlineStylesheets: 'always'`).
- **RNF-04 — Responsividade & Acessibilidade:** zero overflow horizontal de `320px` a `1440px+`, foco visível por teclado, `Escape` fecha o popover e drawer com atributos ARIA, e suporte integral a `prefers-reduced-motion`.
