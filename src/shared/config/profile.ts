import {
  PHOTO_AKIRA_BIKE_SET,
  PHOTO_CRIMSON_MOON_SET,
  PHOTO_CRIMSON_ONI_SET,
  PHOTO_MOEBIUS_TRUSS_SET,
  type ResponsiveImageSet,
} from '../media/frontImages';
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

export interface CorePrinciple {
  title: LocalizedText;
  subtitle: LocalizedText;
  previewImage: ResponsiveImageSet;
  previewCaption: LocalizedText;
  codeFileName: string;
  codeLines: string[];
}

export interface DevTool {
  name: string;
  category: LocalizedText;
  icon: string;
}

export interface CareerMilestone {
  date: LocalizedText;
  text: LocalizedText;
  /** Quantidade de quadros reservados na faixa horizontal de fotos (estilo Bastidores) */
  photoSlots: number;
}

export const profile = {
  fullName: 'DEYVID ALVES',
  handle: 'AKIRA',
  /** Kanji japonês "亮" (Akira: nítido, lúcido, transparente) */
  kanjiMark: '亮',
  email: 'dkaua0955@gmail.com',
  /** Substitua pelos dígitos reais com DDI + DDD (ex.: 5591999999999) */
  whatsappNumber: '5500000000000',
  role: {
    pt: 'ENGENHEIRO DE SOFTWARE',
    en: 'SOFTWARE ENGINEER',
  } satisfies LocalizedText,
  availability: {
    pt: 'BELÉM/PA · BRASIL · REMOTO',
    en: 'BELÉM/PA · BRAZIL · REMOTE',
  } satisfies LocalizedText,
  intro: {
    welcome: {
      pt: 'DEYVID ALVES',
      en: 'DEYVID ALVES',
    } satisfies LocalizedText,
    bio: {
      pt: 'ENGENHEIRO DE SOFTWARE · ESTUDANTE DE ENGENHARIA DE IA.',
      en: 'SOFTWARE ENGINEER · STUDYING AI ENGINEERING.',
    } satisfies LocalizedText,
    quickBio: {
      pt: 'TENHO 20 ANOS, MORO EM BELÉM/PA E ESTOU NO ÚLTIMO SEMESTRE DE ANÁLISE E DESENVOLVIMENTO DE SISTEMAS NA UNIVERSIDADE DA AMAZÔNIA (UNAMA). ATUO COM FOCO EM BACK-END USANDO JAVA, SPRING BOOT, POSTGRESQL E DOCKER, E VENHO ESTUDANDO ENGENHARIA DE IA, AGENTES AUTÔNOMOS E SYSTEM DESIGN.',
      en: '20 YEARS OLD, BASED IN BELÉM/PA (BRAZIL), IN MY FINAL SEMESTER OF SYSTEMS ANALYSIS AND DEVELOPMENT AT UNIVERSIDADE DA AMAZÔNIA (UNAMA). I FOCUS ON BACK-END ENGINEERING WITH JAVA, SPRING BOOT, POSTGRESQL, AND DOCKER, WHILE STUDYING AI ENGINEERING, AUTONOMOUS AGENTS, AND SYSTEM DESIGN.',
    } satisfies LocalizedText,
    opportunity: {
      pt: 'ABERTO A NOVAS OPORTUNIDADES EM ENGENHARIA DE SOFTWARE & BACK-END.',
      en: 'OPEN TO NEW OPPORTUNITIES IN SOFTWARE & BACK-END ENGINEERING.',
    } satisfies LocalizedText,
  },
  about: {
    title: {
      pt: 'SOBRE.',
      en: 'ABOUT.',
    } satisfies LocalizedText,
    description: {
      pt: 'DESENVOLVER PRA MIM FOI COMO CAIR DE PARAQUEDAS, MAS AO DECORRER DO TEMPO PUDE MOSTRAR DO QUE SOU CAPAZ. MORO EM BELÉM/PA, ESTOU NO ÚLTIMO SEMESTRE DE ADS NA UNAMA E FOCO EM ENGENHARIA BACK-END, ARQUITETURA E IA.',
      en: 'GETTING INTO SOFTWARE DEVELOPMENT FELT LIKE A LEAP OF FAITH, AND OVER TIME I PROVED WHAT I CAN BUILD. BASED IN BELÉM/PA, IN MY FINAL SEMESTER OF SYSTEMS ANALYSIS AT UNAMA, FOCUSING ON BACK-END ENGINEERING, ARCHITECTURE, AND AI.',
    } satisfies LocalizedText,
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
    { name: 'POSTGRESQL', category: { pt: 'BANCO DE DADOS', en: 'DATABASE' }, icon: 'postgresql' },
    { name: 'DOCKER', category: { pt: 'CONTAINERS', en: 'CONTAINERS' }, icon: 'docker' },
    { name: 'GRADLE', category: { pt: 'BUILD TOOL', en: 'BUILD TOOL' }, icon: 'gradle' },
    { name: 'GIT', category: { pt: 'VERSIONAMENTO', en: 'VERSION CONTROL' }, icon: 'git' },
    { name: 'ASTRO', category: { pt: 'FRONTEND', en: 'FRONTEND' }, icon: 'astro' },
    { name: 'NOTION', category: { pt: 'PRODUTIVIDADE', en: 'PRODUCTIVITY' }, icon: 'notion' },
    { name: 'OBSIDIAN', category: { pt: 'NOTAS & PKM', en: 'NOTES & PKM' }, icon: 'obsidian' },
    { name: 'SLACK', category: { pt: 'COMUNICAÇÃO', en: 'COMMUNICATION' }, icon: 'slack' },
  ] satisfies DevTool[],
  careerTrack: [
    {
      date: { pt: '2026', en: '2026' },
      text: {
        pt: 'ÚLTIMO SEMESTRE DE ANÁLISE E DESENVOLVIMENTO DE SISTEMAS NA UNAMA (BELÉM/PA). APROFUNDAMENTO EM ENGENHARIA DE IA, AGENTES AUTÔNOMOS, SYSTEM DESIGN E CONSTRUÇÃO DE PROJETOS REAIS DE ARQUITETURA.',
        en: 'FINAL SEMESTER OF SYSTEMS ANALYSIS AND DEVELOPMENT AT UNAMA (BELÉM/PA). DEEPENING AI ENGINEERING, AUTONOMOUS AGENTS, SYSTEM DESIGN, AND REAL-WORLD ARCHITECTURE PROJECTS.',
      },
      photoSlots: 2,
    },
    {
      date: { pt: '2025', en: '2025' },
      text: {
        pt: 'PARTICIPAÇÃO EM PROJETOS COLABORATIVOS, HACKATHONS E INICIATIVAS COMO VOIDCUBE-TECH E MONKEYCODE — ESTRUTURANDO APIS MULTI-TENANT, MODELAGEM RELACIONAL EM POSTGRESQL E AMBIENTES COM DOCKER.',
        en: 'COLLABORATIVE PROJECTS, HACKATHONS, AND INITIATIVES LIKE VOIDCUBE-TECH AND MONKEYCODE — BUILDING MULTI-TENANT APIS, RELATIONAL MODELING IN POSTGRESQL, AND DOCKER ENVIRONMENTS.',
      },
      photoSlots: 3,
    },
    {
      date: { pt: '2024', en: '2024' },
      text: {
        pt: 'CONSOLIDAÇÃO EM JAVA E SPRING BOOT, ESTUDOS DIÁRIOS DE ARQUITETURA BACK-END, TESTES AUTOMATIZADOS E FLUXOS DE DOCUMENTAÇÃO TÉCNICA.',
        en: 'CONSOLIDATING JAVA AND SPRING BOOT, DAILY BACK-END ARCHITECTURE STUDIES, AUTOMATED TESTING, AND TECHNICAL DOCUMENTATION WORKFLOWS.',
      },
      photoSlots: 2,
    },
    {
      date: { pt: '2023', en: '2023' },
      text: {
        pt: 'PRIMEIROS PASSOS NA GRADUAÇÃO E NO DESENVOLVIMENTO DE SOFTWARE — LÓGICA, ESTRUTURAS DE DADOS, GIT E OS PRIMEIROS PROJETOS PRÁTICOS.',
        en: 'FIRST STEPS IN UNIVERSITY AND SOFTWARE DEVELOPMENT — LOGIC, DATA STRUCTURES, GIT, AND EARLY HANDS-ON PROJECTS.',
      },
      photoSlots: 1,
    },
  ] satisfies CareerMilestone[],
  corePrinciples: [
    {
      title: { pt: 'ARQUITETURA DE BACK-END', en: 'BACK-END ARCHITECTURE' },
      subtitle: { pt: 'JAVA · SPRING BOOT · REST', en: 'JAVA · SPRING BOOT · REST' },
      previewImage: PHOTO_AKIRA_BIKE_SET,
      previewCaption: { pt: 'ESTRUTURAÇÃO DE MICROSSERVIÇOS', en: 'MICROSERVICES ARCHITECTURE' },
      codeFileName: 'TENANTCONTEXTFILTER.JAVA',
      codeLines: [
        '@COMPONENT',
        'PUBLIC CLASS TENANTFILTER EXTENDS ONCEPERREQUESTFILTER {',
        '  @OVERRIDE',
        '  PROTECTED VOID DOFILTERINTERNAL(HTTPREQUEST REQ, ...) {',
        '    STRING TENANTID = REQ.GETHEADER("X-TENANT-ID");',
        '    TENANTCONTEXT.SETCURRENTTENANT(TENANTID);',
        '    CHAIN.DOFILTER(REQ, RES);',
        '  }',
        '}',
      ],
    },
    {
      title: { pt: 'PERSISTÊNCIA & MODELAGEM', en: 'PERSISTENCE & DATA MODELING' },
      subtitle: { pt: 'POSTGRESQL · TRANSAÇÕES ACID', en: 'POSTGRESQL · ACID TRANSACTIONS' },
      previewImage: PHOTO_MOEBIUS_TRUSS_SET,
      previewCaption: { pt: 'MODELAGEM DE DADOS RELACIONAL', en: 'RELATIONAL DATA MODELING' },
      codeFileName: 'V1__INIT_MULTI_TENANT.SQL',
      codeLines: [
        'CREATE TABLE TENANT_PRODUCTS (',
        '  ID UUID PRIMARY KEY DEFAULT GEN_RANDOM_UUID(),',
        '  TENANT_ID UUID NOT NULL REFERENCES TENANTS(ID),',
        '  SKU VARCHAR(64) NOT NULL,',
        '  STOCK_QTY INT NOT NULL CHECK (STOCK_QTY >= 0),',
        '  UNIQUE (TENANT_ID, SKU)',
        ');',
        'CREATE INDEX IDX_TENANT_SKU ON TENANT_PRODUCTS(TENANT_ID);',
      ],
    },
    {
      title: { pt: 'CONTÊINERES & AUTOMAÇÃO', en: 'CONTAINERS & AUTOMATION' },
      subtitle: { pt: 'DOCKER · GRADLE · CI/CD', en: 'DOCKER · GRADLE · CI/CD' },
      previewImage: PHOTO_CRIMSON_MOON_SET,
      previewCaption: { pt: 'IMPLANTAÇÃO & AMBIENTES', en: 'DEPLOYMENT & ENVIRONMENTS' },
      codeFileName: 'COMPOSE.YAML',
      codeLines: [
        'SERVICES:',
        '  POSTGRES:',
        '    IMAGE: POSTGRES:16-ALPINE',
        '    PORTS: ["5433:5432"]',
        '    ENVIRONMENT:',
        '      POSTGRES_DB: VOIDCUBE_DEV',
        '    HEALTHCHECK:',
        '      TEST: ["CMD-SHELL", "PG_ISREADY -U POSTGRES"]',
      ],
    },
    {
      title: { pt: 'ORGANIZAÇÃO & FLUXO', en: 'ORGANIZATION & WORKFLOW' },
      subtitle: { pt: 'NOTION · OBSIDIAN · GIT', en: 'NOTION · OBSIDIAN · GIT' },
      previewImage: PHOTO_CRIMSON_ONI_SET,
      previewCaption: { pt: 'GESTÃO DE CONHECIMENTO', en: 'KNOWLEDGE MANAGEMENT' },
      codeFileName: 'WORKFLOW.SH',
      codeLines: [
        '❯ GIT CHECKOUT -B FEAT/MULTI-TENANT-ISOLATION',
        '❯ ./GRADLEW CLEAN TEST --INFO',
        '  BUILD SUCCESSFUL IN 4S (28 ACTIONABLE TASKS)',
        '❯ GIT COMMIT -M "FEAT(CORE): ISOLATE TENANT CONTEXT"',
        '❯ GIT PUSH ORIGIN FEAT/MULTI-TENANT-ISOLATION',
      ],
    },
  ] satisfies CorePrinciple[],
};

export function pickText(text: LocalizedText, lang: Locale): string {
  return text[lang] ?? text.pt;
}
