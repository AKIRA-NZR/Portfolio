import type { LocalizedText } from './profile';

export interface CareerMilestonePhoto {
  src: string;
  alt: LocalizedText;
  /** Suaviza brilho/contraste em imagens muito claras (ex.: certificados em fundo branco) */
  softenLight?: boolean;
}

export interface CareerMilestone {
  date: LocalizedText;
  text: LocalizedText;
  /** Fotos reais exibidas na faixa horizontal de Bastidores */
  photos?: CareerMilestonePhoto[];
  /** Quantidade de quadros reservados quando ainda não há fotos */
  photoSlots?: number;
}

export const careerTrack: CareerMilestone[] = [
  {
    date: { pt: '2022', en: '2022' },
    text: {
      pt: 'Primeiro contato com tecnologia (TI) através de um curso realizado em 2022, vendo conceitos básicos e introdutórios.',
      en: 'First contact with technology (IT) through a course in 2022, learning basic and introductory concepts.',
    },
    photos: [
      {
        src: '/images/bastidores/2022-bradesco-projetos-ti.webp',
        alt: {
          pt: 'Certificado Fundação Bradesco — Projetos de Sistemas de TI (Novembro de 2022)',
          en: 'Fundação Bradesco Certificate — IT Systems Projects (November 2022)',
        },
        softenLight: true,
      },
    ],
  },
  {
    date: { pt: '2024', en: '2024' },
    text: {
      pt: 'Comecei a estudar por conta própria; minha primeira linguagem foi Python, inclusive aprendi muita coisa com o Guanabara.',
      en: 'Started studying on my own; my first programming language was Python, learning a lot with Gustavo Guanabara.',
    },
    photos: [
      {
        src: '/images/bastidores/2024-guanabara-python.webp',
        alt: {
          pt: 'Desafio 001 de Python com Gustavo Guanabara — Olá, Mundo!',
          en: 'Python Challenge 001 with Gustavo Guanabara — Hello, World!',
        },
      },
      {
        src: '/images/bastidores/2024-bradesco-fundamentos.webp',
        alt: {
          pt: 'Certificado Fundação Bradesco — Fundamentos de TI: Hardware e Software (Fevereiro de 2024)',
          en: 'Fundação Bradesco Certificate — IT Fundamentals: Hardware & Software (February 2024)',
        },
        softenLight: true,
      },
    ],
  },
  {
    date: { pt: '2025', en: '2025' },
    text: {
      pt: 'Bolsista na Universidade da Amazônia (UNAMA) — ingressei em uma das maiores faculdades privadas do Norte.',
      en: 'Scholarship student at Universidade da Amazônia (UNAMA) — joined one of the largest private universities in Northern Brazil.',
    },
    photos: [
      {
        src: '/images/bastidores/2025-unama-campus.webp',
        alt: {
          pt: 'Fachada do Campus UNAMA em Belém/PA',
          en: 'UNAMA Campus facade in Belém/PA, Brazil',
        },
        softenLight: true,
      },
    ],
  },
  {
    date: { pt: 'NOV / 2025', en: 'NOV / 2025' },
    text: {
      pt: 'Na faculdade, preparei materiais, ensinei e apoiei alunos da rede pública, levando inclusão digital e os primeiros passos na programação.',
      en: 'In college, I prepared learning materials, taught and supported public high school students, bringing digital inclusion and their first steps into programming.',
    },
    photos: [
      {
        src: '/images/bastidores/2025-extensao-01.webp',
        alt: {
          pt: 'Laboratório de informática durante o projeto de extensão em 2025',
          en: 'Computer lab during the 2025 university outreach project',
        },
      },
      {
        src: '/images/bastidores/2025-extensao-02.webp',
        alt: {
          pt: 'Alunos do ensino médio praticando no laboratório durante a oficina',
          en: 'High school students practicing in the lab during the workshop',
        },
        softenLight: true,
      },
      {
        src: '/images/bastidores/2025-extensao-03.webp',
        alt: {
          pt: 'Apresentação sobre tipos de variáveis na escola pública',
          en: 'Presentation on variable types at the public high school',
        },
        softenLight: true,
      },
    ],
  },
  {
    date: { pt: '2026 — ATUAL', en: '2026 — PRESENT' },
    text: {
      pt: 'Atualmente venho desenvolvendo sistemas distribuídos e projetos desse nível — como o Maré Alerta, um sistema inteligente de prevenção de alagamentos para Belém/PA que transforma telemetria hidrometeorológica em ações preventivas para comerciantes, cidadãos e Defesa Civil, integrando Java 21, Spring Boot, Astro, React, IA em Python e alertas via WhatsApp.',
      en: 'Currently developing distributed systems and projects at this level — such as Maré Alerta, an intelligent flood prevention system for Belém/PA that turns hydrometeorological telemetry into preventive actions for businesses, citizens, and Civil Defense, combining Java 21, Spring Boot, Astro, React, Python AI, and WhatsApp alerts.',
    },
    photos: [
      {
        src: '/images/bastidores/2026-mare-alerta-hero.webp',
        alt: {
          pt: 'Maré Alerta — Tela inicial com monitoramento da Baía do Guajará',
          en: 'Maré Alerta — Landing page for Guajará Bay monitoring',
        },
      },
      {
        src: '/images/bastidores/2026-mare-alerta-visao.webp',
        alt: {
          pt: 'Maré Alerta — Movido pela natureza, guiado pela previsão (Ver-o-Peso, Belém/PA)',
          en: 'Maré Alerta — Driven by nature, guided by forecast (Ver-o-Peso, Belém/PA)',
        },
      },
    ],
  },
];
