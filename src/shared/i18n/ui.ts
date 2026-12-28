import { withBase } from '../routing/paths';

export type Locale = 'pt' | 'en';
export type PageKey = 'inicio' | 'sobre' | 'projetos' | 'contato' | 'resumo';

const ROUTE_SEGMENTS: Record<PageKey, string> = {
  inicio: '/',
  sobre: '/sobre',
  projetos: '/projetos',
  contato: '/contato',
  resumo: '/resumo',
};

export function getLocalizedRoute(page: PageKey, lang: Locale): string {
  const segment = ROUTE_SEGMENTS[page];
  if (lang === 'pt') {
    return withBase(segment === '/' ? '/pt' : `/pt${segment}`);
  }
  return withBase(segment);
}

export const ui = {
  pt: {
    'meta.description': 'DEYVID ALVES // ENGENHEIRO DE SOFTWARE',
    'nav.home': 'INÍCIO',
    'nav.about': 'SOBRE',
    'nav.projects': 'PROJETOS',
    'nav.contact': 'CONTATO',
    'nav.quickMode': 'MODO RECRUTADOR',
    'nav.navigation': 'NAVEGAÇÃO',
    'nav.openMenu': 'ABRIR MENU DE NAVEGAÇÃO',
    'nav.closeMenu': 'FECHAR MENU DE NAVEGAÇÃO',
    'nav.switchLang': 'ALTERAR IDIOMA',

    'home.ctaProjects': 'EXPLORAR PROJETOS',
    'home.quickPrompt': 'SEM TEMPO?',
    'home.quickLink': 'MODO RECRUTADOR',
    'home.statementPrimary': 'Engenheiro de Software.',
    'home.statementSecondary': 'Estudando Engenharia de IA, construindo sistemas back-end e aplicações web.',

    'about.pageTitle': 'Deyvid Alves - Portfolio',
    'about.toolsHeading': 'FERRAMENTAS & AMBIENTE DE TRABALHO',
    'about.trackHeading': 'BASTIDORES',

    'projects.pageTitle': 'Deyvid Alves - Portfolio',
    'projects.heading': 'PROJETOS.',
    'projects.filterLabel': 'FILTRAR PROJETOS',
    'projects.filterAll': 'TODOS',
    'projects.filterAi': 'IA / ML',
    'projects.demo': 'DEMO',
    'projects.github': 'GITHUB',

    'contact.pageTitle': 'Deyvid Alves - Portfolio',
    'contact.heading': 'CONTATO.',
    'contact.channelsLabel': 'CANAIS DIRETOS',
    'contact.copy': 'COPIAR',
    'contact.fieldName': 'Nome',
    'contact.fieldNamePlaceholder': 'Seu nome',
    'contact.fieldSubject': 'Assunto / Empresa',
    'contact.fieldSubjectPlaceholder': 'Vaga, projeto ou empresa...',
    'contact.fieldMessage': 'Mensagem',
    'contact.fieldMessagePlaceholder': 'Resumo do cenário ou objetivo...',
    'contact.sendWhatsapp': 'Enviar no WhatsApp',
    'contact.sendEmailFallback': 'Enviar por e-mail',
    'contact.whatsappGreeting': 'Olá Deyvid! Meu nome é',
    'contact.whatsappSubjectPrefix': 'Assunto:',

    'quick.pageTitle': 'Deyvid Alves - Portfolio',
    'quick.printPdf': 'CURRÍCULO (PDF)',
    'quick.backEditorial': 'VOLTAR AO PORTFÓLIO',
    'quick.formLink': 'FALAR COMIGO',
  },
  en: {
    'meta.description': 'DEYVID ALVES // SOFTWARE ENGINEER',
    'nav.home': 'HOME',
    'nav.about': 'ABOUT',
    'nav.projects': 'PROJECTS',
    'nav.contact': 'CONTACT',
    'nav.quickMode': 'RECRUITER MODE',
    'nav.navigation': 'NAVIGATION',
    'nav.openMenu': 'OPEN NAVIGATION MENU',
    'nav.closeMenu': 'CLOSE NAVIGATION MENU',
    'nav.switchLang': 'SWITCH LANGUAGE',

    'home.ctaProjects': 'EXPLORE PROJECTS',
    'home.quickPrompt': 'IN A HURRY?',
    'home.quickLink': 'RECRUITER MODE',
    'home.statementPrimary': 'Software Engineer.',
    'home.statementSecondary': 'Studying AI Engineering, building back-end systems and web applications.',

    'about.pageTitle': 'Deyvid Alves - Portfolio',
    'about.toolsHeading': 'TOOLS & WORKSPACE',
    'about.trackHeading': 'BEHIND THE SCENES',

    'projects.pageTitle': 'Deyvid Alves - Portfolio',
    'projects.heading': 'PROJECTS.',
    'projects.filterLabel': 'FILTER PROJECTS',
    'projects.filterAll': 'ALL',
    'projects.filterAi': 'AI / ML',
    'projects.demo': 'LIVE DEMO',
    'projects.github': 'GITHUB',

    'contact.pageTitle': 'Deyvid Alves - Portfolio',
    'contact.heading': 'CONTACT.',
    'contact.channelsLabel': 'DIRECT CHANNELS',
    'contact.copy': 'COPY',
    'contact.fieldName': 'Name',
    'contact.fieldNamePlaceholder': 'Your name',
    'contact.fieldSubject': 'Subject / Company',
    'contact.fieldSubjectPlaceholder': 'Role, project, or company...',
    'contact.fieldMessage': 'Message',
    'contact.fieldMessagePlaceholder': 'Brief overview or goal...',
    'contact.sendWhatsapp': 'Send on WhatsApp',
    'contact.sendEmailFallback': 'Send via email',
    'contact.whatsappGreeting': 'Hi Deyvid! My name is',
    'contact.whatsappSubjectPrefix': 'Subject:',

    'quick.pageTitle': 'Deyvid Alves - Portfolio',
    'quick.printPdf': 'RÉSUMÉ (PDF)',
    'quick.backEditorial': 'BACK TO PORTFOLIO',
    'quick.formLink': 'GET IN TOUCH',
  },
} as const;

export type UiKey = keyof (typeof ui)['pt'];

export function useTranslations(lang: Locale) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui.en[key];
  };
}
