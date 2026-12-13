<div align="center">

  <h1>AKIRA // PORTFÓLIO PESSOAL</h1>
  <p><b>Engenharia de Software · Back-end, Front-end &amp; IA</b></p>

  <p>
    <a href="https://github.com/AKIRA-NZR"><img src="https://img.shields.io/badge/GitHub-AKIRA--NZR-0A0A0F?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
    <a href="https://www.linkedin.com/in/deyvid-alves-774a94246/"><img src="https://img.shields.io/badge/LinkedIn-Deyvid_Alves-0A0A0F?style=for-the-badge&logo=linkedin&logoColor=0077B5" alt="LinkedIn" /></a>
    <a href="https://instagram.com/akir4_nzr"><img src="https://img.shields.io/badge/Instagram-%40akir4__nzr-0A0A0F?style=for-the-badge&logo=instagram&logoColor=E4405F" alt="Instagram" /></a>
    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=dkaua0955@gmail.com"><img src="https://img.shields.io/badge/Gmail-dkaua0955%40gmail.com-0A0A0F?style=for-the-badge&logo=gmail&logoColor=EA4335" alt="Gmail" /></a>
  </p>

</div>

---

## ⚡ Visão Geral

Portfólio bilíngue (`PT / EN`) de **Deyvid Alves (`AKIRA`)**, construído com **Astro (Static Site Generation)**, arquitetura **FSD Lite**, CSS em **OKLCH**, fundos atmosféricos em Canvas 2D (zero imagens pesadas de fundo) e player nativo contínuo entre páginas.

- **Ultraleve em produção:** 10 páginas HTML estáticas (`PT` e `/en/`), CSS inline e apenas **`26.1 KB` de JavaScript total** no build.
- **Player contínuo com Web Audio:** 12 faixas MP3 sob demanda (`<audio preload="none">`), rotação contínua do vinil por `RAF`, espectro de 32 filetes reativo às batidas na Home e Service Worker seguro para `HTTP 206 / Range`.
- **Experiência completa para recrutadores:** catálogo filtrável por categoria (`TODOS`, `BACKEND`, `FRONTEND`, `FULLSTACK`, `IA / ML`), linha do tempo visual (*Bastidores* com lightbox), **Modo Rápido** com download direto do currículo em PDF e contato integrado com **WhatsApp** e **Gmail Web**.

---

## 🛠️ Stack & Arquitetura

- **Framework:** [Astro](https://astro.build/) (`output: 'static'`, `i18n` nativo `PT / EN`, `<ClientRouter />`)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/) (`strict`)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/) + Tokens Semânticos (`OKLCH`) + LightningCSS
- **Gráficos & Ícones:** Canvas 2D nativo (`#cosmicStarfieldCanvas`, `#projectsDotsCanvas`) + `astro-icon` (`Simple Icons` & `Devicon`)
- **Conteúdo:** Astro Content Collections com schema Zod (`src/content/projects/*.md`) + configuração centralizada em `src/shared/config/`
- **Documentação Técnica (SDD):** detalhada em [docs/README.md](./docs/README.md)

---

## 🚀 Como Executar Localmente

```bash
# 1. Instalar dependências
npm install

# 2. Rodar servidor de desenvolvimento (http://localhost:4321)
npm run dev

# 3. Gerar build estático otimizado de produção (pasta dist/)
npm run build

# 4. Visualizar build de produção localmente
npm run preview
```

---

## 🎨 Direitos Autorais & Aviso Legal / Disclaimer

> [!NOTE]
> **Uso Sem Fins Lucrativos / Non-Commercial Use:**
> Todas as faixas musicais, capas e fotografias ilustrativas utilizadas neste portfólio são de uso estritamente demonstrativo, pessoal e **sem quaisquer fins lucrativos**.
>
> As obras musicais e capas **não são de minha autoria**. Todos os direitos autorais, créditos e propriedade intelectual pertencem exclusivamente aos seus respectivos artistas e criadores originais. Caso você seja o autor de alguma das obras e deseje atribuição nominal ou remoção, por favor entre em contato.
>
> *All music tracks, covers, and showcase media featured in this portfolio are used strictly for personal, non-commercial, and showcase purposes. They are not authored by me; all rights, copyrights, and intellectual property remain with their respective original creators and artists.*
