---
title:
  pt: "OpsFlow, Central de Service Desk B2B"
  en: "OpsFlow, B2B Service Desk Control Center"
type: "fullstack"
status:
  pt: "Em desenvolvimento"
  en: "In progress"
summary:
  pt: "Plataforma B2B para gestão de chamados de suporte, manutenção de ativos e prazos de atendimento (SLA), integrando API back-end e painel web em tempo real."
  en: "B2B platform for managing support tickets, asset maintenance, and SLA deadlines, integrating a back-end API with a real-time web dashboard."
featured: true
order: 3
technologies:
  - name: "JAVA"
    icon: "java"
  - name: "SPRING BOOT"
    icon: "springboot"
  - name: "POSTGRESQL"
    icon: "postgresql"
  - name: "REACT"
    icon: "react"
  - name: "TYPESCRIPT"
    icon: "typescript"
  - name: "TAILWIND CSS"
    icon: "tailwindcss"
githubUrl: "https://github.com/AKIRA-NZR/PSL_opsflow_frontend"
---

# OpsFlow, Gestão de Operações & SLA B2B

> **Status do Projeto:** Em desenvolvimento contínuo (arquitetura fullstack em evolução, integrando a API back-end em Spring Boot + PostgreSQL com o painel web em React).

## 1. Contexto & Objetivo

O **OpsFlow** resolve o controle diário de operações B2B e atendimento técnico, conectando chamados de suporte, manutenção preventiva e corretiva de ativos, prazos de SLA e auditoria de ações da equipe por empresa em uma única plataforma multiempresa.

---

## 2. Arquitetura Modular (Monorepo + FSD)

```
opsflow-web/
├── packages/domain    --> Regras puras de negócio, estados e cálculo de SLA
├── packages/ui        --> Design System próprio (Atelier Monolith)
└── src/               --> Aplicação Host em Feature-Sliced Design (FSD)
    ├── pages/         --> Dashboard, Lista/Detalhe de Chamados, Categorias, Equipe, Logs
    ├── widgets/       --> App Shell, Tabela de Tickets, Painel de Ação e Conversa
    └── shared/        --> Cliente HTTP com Single-Flight JWT e SEO dinâmico
```

### Principais Módulos
1. **Gestão de Chamados & SLA:** criação, triagem, resolução e avaliação automática de janelas de SLA por ticket.
2. **Perfil & Segurança:** autenticação JWT, medidor de força de senha no padrão NIST e registro de atividades da equipe.
3. **Design System & Temas:** sistema de tokens em 3 camadas com troca dinâmica de temas e suíte automatizada de testes de integração e performance.
