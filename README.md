<div align="center">

  <h1>PORTFOLIO</h1>
  <p><b>Software Engineering · Back-end, Front-end &amp; AI Engineering</b></p>

  <p>
    <a href="https://github.com/AKIRA-NZR"><img src="https://img.shields.io/badge/GitHub-AKIRA--NZR-0A0A0F?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
    <a href="https://x.com/Akir4_nzr"><img src="https://img.shields.io/badge/X-%40Akir4__nzr-0A0A0F?style=for-the-badge&logo=x&logoColor=white" alt="X" /></a>
    <a href="https://www.linkedin.com/in/deyvid-alves-774a94246/"><img src="https://img.shields.io/badge/LinkedIn-Deyvid_Alves-0A0A0F?style=for-the-badge&logo=linkedin&logoColor=0077B5" alt="LinkedIn" /></a>
    <a href="https://instagram.com/akir4_nzr"><img src="https://img.shields.io/badge/Instagram-%40akir4__nzr-0A0A0F?style=for-the-badge&logo=instagram&logoColor=E4405F" alt="Instagram" /></a>
    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=dkaua0955@gmail.com"><img src="https://img.shields.io/badge/Gmail-dkaua0955%40gmail.com-0A0A0F?style=for-the-badge&logo=gmail&logoColor=EA4335" alt="Gmail" /></a>
  </p>

</div>

---

## ⚡ Visão Geral

Portfólio pessoal bilíngue (**Inglês** como idioma padrão em `/` e **Português** em `/pt/...`), pensado com uma direção visual escura, monocromática e editorial. A proposta foi manter o site limpo e direto, deixando a tipografia (`Syne`, `Plus Jakarta Sans` e `JetBrains Mono`) e os fundos atmosféricos darem identidade a cada tela, enquanto um player de música contínuo acompanha toda a navegação sem cortes.

### Páginas & Atmosfera Visual

- **Home (`/` e `/pt`):** apresenta a proposta profissional logo na abertura sobre um fundo fluido monocromático em WebGL, com revelação óptica suave no texto, um filamento horizontal minimalista que reage à música e acesso rápido tanto aos projetos quanto ao Modo Recrutador.
- **About / Sobre (`/sobre` e `/pt/sobre`):** traz minha apresentação pessoal, ficha rápida de formação/foco, ferramentas organizadas por área e a linha do tempo *Bastidores* com fotos e datas, sob uma aurora vertical suave em tons de grafite e prata (WebGL).
- **Projects / Projetos (`/projetos` e `/pt/projetos`):** organiza os projetos em uma lista limpa de duas colunas com filtro em linha única (`All`, `Backend`, `Frontend`, `Fullstack`, `AI / ML`), sobre fundo **Obsidiana Pura** com uma malha magnética de pontos interativa ao cursor.
- **Contact / Contato (`/contato` e `/pt/contato`):** reúne e-mail com cópia rápida, canais diretos (`X`, `LinkedIn`, `Instagram`) e formulário minimalista que envia direto para o WhatsApp ou Gmail Web, sob uma iluminação escura mais sutil inspirada em câmara escura 35mm.
- **Recruiter Mode / Modo Recrutador (`/resumo` e `/pt/resumo`):** uma visão enxuta e translúcida sobre o mesmo fundo da Home, pensada para quem tem pouco tempo — junta resumo, stack, projetos, *Bastidores* e download direto do currículo em PDF.

---

## 📸 Preview

### Home

![Home do portfólio](./docs/screenshots/home.png)

### About

![Página Sobre do portfólio](./docs/screenshots/sobre.png)

### Projects

![Página Projetos do portfólio](./docs/screenshots/projetos.png)

### Contact

![Página Contato do portfólio](./docs/screenshots/contato.png)

### Recruiter Mode

![Modo Recrutador do portfólio](./docs/screenshots/resumo.png)

---

## 🛠️ Stack

| Camada | Tecnologia |
| :--- | :--- |
| **Framework** | [Astro 7](https://astro.build/) |
| **Linguagem** | [TypeScript](https://www.typescriptlang.org/) |
| **Estilização** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Gráficos** | WebGL (GLSL) & Canvas 2D |
| **Áudio** | Web Audio API |
| **Conteúdo** | Astro Content Collections (Zod) |
| **Tipografia** | Syne, Plus Jakarta Sans & JetBrains Mono |
| **Testes** | Node Test Runner (`node --test`) |
| **Documentação** | [docs/README.md](./docs/README.md) |

---

## Como Executar Localmente

### Pré-requisitos

Certifique-se de ter instalado na sua máquina:

- [Node.js](https://nodejs.org/) (v22 LTS recomendada)
- `npm` (instalado junto com o Node.js)
- [Git](https://git-scm.com/)

### 1. Clonar o repositório

```bash
git clone https://github.com/AKIRA-NZR/Portfolio.git
cd Portfolio
```

### 2. Conferir a versão do Node e instalar as dependências

```bash
node -v
npm install
```

### 3. Iniciar em modo de desenvolvimento

```bash
npm run dev
```

Após iniciar, o site ficará disponível em `http://localhost:4321` (em inglês na raiz e em português em `http://localhost:4321/pt`).

### 4. Gerar build de produção e validar

```bash
# Gera os arquivos estáticos em dist/
npm run build

# Executa a suíte de testes do projeto
npm test

# Sobe localmente o build gerado em dist/ para conferência final
npm run preview
```

---

## ℹ️ Aviso de Direitos Autorais

As faixas musicais e capas de álbum presentes no player contínuo têm caráter **estritamente demonstrativo, pessoal e não comercial**.
