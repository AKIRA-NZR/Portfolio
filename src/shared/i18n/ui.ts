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
  if (lang === 'en') {
    return withBase(segment === '/' ? '/en' : `/en${segment}`);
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
    'nav.quickMode': 'MODO RÁPIDO',
    'nav.menu': 'MENU',
    'nav.close': 'FECHAR',
    'nav.navigation': 'NAVEGAÇÃO',
    'nav.openMenu': 'ABRIR MENU DE NAVEGAÇÃO',
    'nav.closeMenu': 'FECHAR MENU DE NAVEGAÇÃO',
    'nav.backHome': 'VOLTAR PARA INÍCIO',
    'nav.switchLang': 'ALTERAR IDIOMA',

    'home.ctaProjects': 'EXPLORAR PROJETOS',
    'home.quickPrompt': 'SEM TEMPO?',
    'home.quickLink': 'MODO RÁPIDO',

    'about.pageTitle': 'DEYVID ALVES // SOBRE',
    'about.toolsHeading': 'FERRAMENTAS & AMBIENTE DE TRABALHO',
    'about.trackHeading': 'BASTIDORES',
    'about.trackSubtitle': 'O CAMINHO ATÉ AQUI — EVENTOS, ESTUDOS E PROJETOS.',
    'about.reservedImage': 'ESPAÇO RESERVADO',
    'about.pillarsHeading': 'PILARES DE ENGENHARIA',
    'about.architectureTag': 'ARQUITETURA',

    'projects.pageTitle': 'DEYVID ALVES // PROJETOS',
    'projects.heading': 'PROJETOS.',
    'projects.filterLabel': 'FILTRAR PROJETOS',
    'projects.filterAll': 'TODOS',
    'projects.demo': 'DEMO',
    'projects.github': 'GITHUB',

    'contact.pageTitle': 'DEYVID ALVES // CONTATO',
    'contact.heading': 'CONTATO.',
    'contact.channelsLabel': 'CANAIS DIRETOS',
    'contact.copy': 'COPIAR',
    'contact.copied': 'COPIADO ✓',
    'contact.formHeading': 'MENSAGEM DIRETA',
    'contact.formSubtitle': 'ENVIE DIRETO PARA O MEU WHATSAPP OU ABRA NO SEU CLIENTE DE E-MAIL.',
    'contact.fieldName': 'NOME',
    'contact.fieldNamePlaceholder': 'SEU NOME',
    'contact.fieldSubject': 'ASSUNTO / EMPRESA',
    'contact.fieldSubjectPlaceholder': 'EX.: VAGA BACK-END · EMPRESA X',
    'contact.fieldMessage': 'MENSAGEM',
    'contact.fieldMessagePlaceholder': 'CONTE SOBRE A OPORTUNIDADE OU PROJETO...',
    'contact.sendWhatsapp': 'ENVIAR NO WHATSAPP',
    'contact.sendEmailFallback': 'OU ENVIAR POR E-MAIL',
    'contact.whatsappGreeting': 'Olá Deyvid! Meu nome é',
    'contact.whatsappSubjectPrefix': 'Assunto:',

    'quick.pageTitle': 'DEYVID ALVES // MODO RÁPIDO',
    'quick.printPdf': 'IMPRIMIR / PDF',
    'quick.backEditorial': 'VOLTAR',
    'quick.anchorAbout': 'SOBRE',
    'quick.anchorProjects': 'PROJETOS',
    'quick.anchorTrack': 'BASTIDORES',
    'quick.anchorContact': 'CONTATO',
    'quick.formLink': 'FORMULÁRIO',
  },
  en: {
    'meta.description': 'DEYVID ALVES // SOFTWARE ENGINEER',
    'nav.home': 'HOME',
    'nav.about': 'ABOUT',
    'nav.projects': 'PROJECTS',
    'nav.contact': 'CONTACT',
    'nav.quickMode': 'QUICK MODE',
    'nav.menu': 'MENU',
    'nav.close': 'CLOSE',
    'nav.navigation': 'NAVIGATION',
    'nav.openMenu': 'OPEN NAVIGATION MENU',
    'nav.closeMenu': 'CLOSE NAVIGATION MENU',
    'nav.backHome': 'BACK TO HOME',
    'nav.switchLang': 'SWITCH LANGUAGE',

    'home.ctaProjects': 'EXPLORE PROJECTS',
    'home.quickPrompt': 'IN A HURRY?',
    'home.quickLink': 'QUICK MODE',

    'about.pageTitle': 'DEYVID ALVES // ABOUT',
    'about.toolsHeading': 'TOOLS & WORKSPACE',
    'about.trackHeading': 'BEHIND THE SCENES',
    'about.trackSubtitle': 'THE PATH SO FAR — EVENTS, STUDIES & PROJECTS.',
    'about.reservedImage': 'RESERVED SPACE',
    'about.pillarsHeading': 'ENGINEERING PILLARS',
    'about.architectureTag': 'ARCHITECTURE',

    'projects.pageTitle': 'DEYVID ALVES // PROJECTS',
    'projects.heading': 'PROJECTS.',
    'projects.filterLabel': 'FILTER PROJECTS',
    'projects.filterAll': 'ALL',
    'projects.demo': 'LIVE DEMO',
    'projects.github': 'GITHUB',

    'contact.pageTitle': 'DEYVID ALVES // CONTACT',
    'contact.heading': 'CONTACT.',
    'contact.channelsLabel': 'DIRECT CHANNELS',
    'contact.copy': 'COPY',
    'contact.copied': 'COPIED ✓',
    'contact.formHeading': 'DIRECT MESSAGE',
    'contact.formSubtitle': 'SEND DIRECTLY TO MY WHATSAPP OR OPEN IN YOUR EMAIL CLIENT.',
    'contact.fieldName': 'NAME',
    'contact.fieldNamePlaceholder': 'YOUR NAME',
    'contact.fieldSubject': 'SUBJECT / COMPANY',
    'contact.fieldSubjectPlaceholder': 'E.G. BACK-END ROLE · COMPANY X',
    'contact.fieldMessage': 'MESSAGE',
    'contact.fieldMessagePlaceholder': 'TELL ME ABOUT THE ROLE OR PROJECT...',
    'contact.sendWhatsapp': 'SEND ON WHATSAPP',
    'contact.sendEmailFallback': 'OR SEND VIA EMAIL',
    'contact.whatsappGreeting': 'Hi Deyvid! My name is',
    'contact.whatsappSubjectPrefix': 'Subject:',

    'quick.pageTitle': 'DEYVID ALVES // QUICK MODE',
    'quick.printPdf': 'PRINT / PDF',
    'quick.backEditorial': 'BACK',
    'quick.anchorAbout': 'ABOUT',
    'quick.anchorProjects': 'PROJECTS',
    'quick.anchorTrack': 'TIMELINE',
    'quick.anchorContact': 'CONTACT',
    'quick.formLink': 'FORM',
  },
} as const;

export type UiKey = keyof (typeof ui)['pt'];

export function useTranslations(lang: Locale) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui.pt[key];
  };
}
