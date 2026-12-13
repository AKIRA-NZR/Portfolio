import type { Locale } from '../i18n/ui';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface SocialLink {
  label: string;
  url: string;
  username: string;
  purpose: LocalizedText;
}

export interface DevTool {
  name: string;
  category: LocalizedText;
  icon: string;
}

export const profile = {
  fullName: 'DEYVID ALVES',
  handle: 'AKIRA',
  /** Kanji japonês "亮" (Akira: nítido, lúcido, transparente) */
  kanjiMark: '亮',
  email: 'dkaua0955@gmail.com',
  /** Substitua pelos dígitos reais com DDI + DDD (ex.: 5591999999999) */
  whatsappNumber: '5591993649983',
  role: {
    pt: 'ENGENHEIRO DE SOFTWARE',
    en: 'SOFTWARE ENGINEER',
  } satisfies LocalizedText,
  availability: {
    pt: 'PARÁ · BRASIL · REMOTO',
    en: 'PARÁ · BRAZIL · REMOTE',
  } satisfies LocalizedText,
  intro: {
    welcome: {
      pt: 'DEYVID ALVES',
      en: 'DEYVID ALVES',
    } satisfies LocalizedText,
    bio: {
      pt: 'ENGENHEIRO DE SOFTWARE · ESTUDANDO ENGENHARIA DE IA.',
      en: 'SOFTWARE ENGINEER · STUDYING AI ENGINEERING.',
    } satisfies LocalizedText,
    quickBio: {
      pt: 'Olá, me chamo Deyvid Kauã e moro no Pará. Meus amigos próximos me chamam de Akira, esse apelido surgiu na faculdade e acabou virando uma marca do que represento, então pode me chamar do jeito que preferir haha. Sou engenheiro de software e estudante de Análise e Desenvolvimento de Sistemas na UNAMA. Durante a graduação me apeguei bastante a Java e, no grupo de estudos VoidCube, criei meus primeiros projetos em Spring Boot, bancos de dados, contêineres e um sistema multi-tenant. Também já ensinei programação para alunos da rede pública e atualmente venho estudando Front-end e Engenharia de IA para acelerar e dar mais flexibilidade ao desenvolvimento.',
      en: 'Hi, my name is Deyvid Kauã and I live in Pará, Brazil. Close friends call me Akira, that nickname started in college and became a mark of who I am, so feel free to call me whichever you prefer haha. I am a software engineer and a Systems Analysis and Development student at UNAMA. During college I grew fond of Java and, in the VoidCube study group, built my first projects with Spring Boot, databases, containers, and a multi-tenant system. I have also taught programming to public high school students and I am currently studying Front-end and AI Engineering to accelerate and bring more flexibility to development.',
    } satisfies LocalizedText,
    opportunity: {
      pt: 'ABERTO A NOVAS OPORTUNIDADES EM ENGENHARIA DE SOFTWARE & BACK-END.',
      en: 'OPEN TO NEW OPPORTUNITIES IN SOFTWARE & BACK-END ENGINEERING.',
    } satisfies LocalizedText,
  },
  about: {
    title: {
      pt: 'SOBRE MIM.',
      en: 'ABOUT ME.',
    } satisfies LocalizedText,
    description: {
      pt: 'Olá, me chamo Deyvid Kauã e moro no Pará. Meus amigos próximos me chamam de Akira, esse apelido surgiu na faculdade e acabou virando uma marca do que represento, então pode me chamar do jeito que preferir haha.\n\nSou engenheiro de software e estudante de Análise e Desenvolvimento de Sistemas na Universidade da Amazônia (UNAMA). Durante a graduação me apeguei bastante a Java e fiz parte de um grupo de estudos na faculdade chamado VoidCube, onde criei meus primeiros projetos e me aprofundei em Spring Boot (anotações, Spring Security, Spring Data JPA, Hibernate, etc.), bancos de dados, contêineres, ferramentas de gestão e um sistema multi-tenant, produto que planejávamos licenciar no futuro.\n\nNa faculdade, também já ensinei alunos do ensino médio da rede pública, preparando materiais didáticos para apresentar os fundamentos da programação de forma acessível. Atualmente estou adentrando no Front-end e na Engenharia de IA, aprendendo há algumas semanas a utilizar melhor a inteligência artificial para acelerar e dar mais flexibilidade aos meus estudos e ao desenvolvimento.',
      en: 'Hi, my name is Deyvid Kauã and I live in Pará, Brazil. Close friends call me Akira, that nickname started in college and ended up becoming a mark of who I am, so feel free to call me whichever you prefer haha.\n\nI am a software engineer and a Systems Analysis and Development student at Universidade da Amazônia (UNAMA). During college I grew fond of Java and joined a study group called VoidCube, where I built my first projects and dove deeper into Spring Boot (annotations, Spring Security, Spring Data JPA, Hibernate, etc.), databases, containers, management tools, and a multi-tenant system, a product we planned to license in the future.\n\nIn college, I also taught public high school students, preparing learning materials to introduce programming fundamentals in an approachable way. Currently I am stepping into Front-end and AI Engineering, learning over the past few weeks how to better use artificial intelligence to accelerate and bring more flexibility to my studies and development.',
    } satisfies LocalizedText,
    facts: [
      { label: { pt: 'REGIÃO', en: 'REGION' }, value: { pt: 'Pará, Brasil', en: 'Pará, Brazil' } },
      { label: { pt: 'GRADUAÇÃO', en: 'DEGREE' }, value: { pt: 'Análise e Desenvolvimento de Sistemas', en: 'Systems Analysis & Development' } },
      { label: { pt: 'UNIVERSIDADE', en: 'UNIVERSITY' }, value: { pt: 'UNAMA', en: 'UNAMA' } },
      { label: { pt: 'FOCO ATUAL', en: 'CURRENT FOCUS' }, value: { pt: 'Back-end, Front-end & Engenharia de IA', en: 'Back-end, Front-end & AI Engineering' } },
    ],
  },
  socials: [
    {
      label: 'GITHUB',
      url: 'https://github.com/AKIRA-NZR',
      username: '@AKIRA-NZR',
      purpose: { pt: 'CÓDIGO & REPOSITÓRIOS', en: 'CODE & REPOSITORIES' },
    },
    {
      label: 'LINKEDIN',
      url: 'https://www.linkedin.com/in/deyvid-alves-774a94246/',
      username: 'DEYVID ALVES',
      purpose: { pt: 'REDE PROFISSIONAL', en: 'PROFESSIONAL NETWORK' },
    },
    {
      label: 'INSTAGRAM',
      url: 'https://instagram.com/akir4_nzr',
      username: '@AKIR4_NZR',
      purpose: { pt: 'BASTIDORES & CULTURA', en: 'BEHIND THE SCENES' },
    },
  ] satisfies SocialLink[],
  tools: [
    { name: 'JAVA', category: { pt: 'LINGUAGEM', en: 'LANGUAGE' }, icon: 'java' },
    { name: 'SPRING BOOT', category: { pt: 'FRAMEWORK', en: 'FRAMEWORK' }, icon: 'springboot' },
    { name: 'TYPESCRIPT', category: { pt: 'LINGUAGEM', en: 'LANGUAGE' }, icon: 'typescript' },
    { name: 'REACT', category: { pt: 'FRONTEND', en: 'FRONTEND' }, icon: 'react' },
    { name: 'PYTHON', category: { pt: 'LINGUAGEM & IA', en: 'LANGUAGE & AI' }, icon: 'python' },
    { name: 'POSTGRESQL', category: { pt: 'BANCO DE DADOS', en: 'DATABASE' }, icon: 'postgresql' },
    { name: 'DOCKER', category: { pt: 'CONTAINERS', en: 'CONTAINERS' }, icon: 'docker' },
    { name: 'GRADLE', category: { pt: 'BUILD TOOL', en: 'BUILD TOOL' }, icon: 'gradle' },
    { name: 'GIT', category: { pt: 'VERSIONAMENTO', en: 'VERSION CONTROL' }, icon: 'git' },
    { name: 'ASTRO', category: { pt: 'FRONTEND', en: 'FRONTEND' }, icon: 'astro' },
    { name: 'NOTION', category: { pt: 'PRODUTIVIDADE', en: 'PRODUCTIVITY' }, icon: 'notion' },
    { name: 'OBSIDIAN', category: { pt: 'NOTAS & PKM', en: 'NOTES & PKM' }, icon: 'obsidian' },
    { name: 'SLACK', category: { pt: 'COMUNICAÇÃO', en: 'COMMUNICATION' }, icon: 'slack' },
  ] satisfies DevTool[],
};

export function pickText(text: LocalizedText, lang: Locale): string {
  return text[lang] ?? text.pt;
}
