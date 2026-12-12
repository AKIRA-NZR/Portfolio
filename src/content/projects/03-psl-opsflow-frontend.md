---
title:
  pt: "OpsFlow — Central de Service Desk B2B"
  en: "OpsFlow — B2B Service Desk Control Center"
type: "frontend"
status:
  pt: "Em desenvolvimento"
  en: "In progress"
summary:
  pt: "Painel corporativo para equipes de suporte B2B acompanharem chamados, prazos de atendimento (SLA) em tempo real, níveis de acesso da equipe e histórico de atividades em um só lugar."
  en: "Corporate dashboard for B2B support teams to track tickets, real-time SLA deadlines, team permissions, and activity history in a single workspace."
featured: true
order: 3
technologies:
  - name: "REACT 19"
    icon: "react"
  - name: "TYPESCRIPT"
    icon: "typescript"
  - name: "TAILWIND V4"
    icon: "tailwindcss"
  - name: "VITE"
    icon: "vite"
githubUrl: "https://github.com/AKIRA-NZR/PSL_opsflow_frontend"
---

# OpsFlow — Gestão de Operações & SLA B2B

> **Status do Projeto:** Em desenvolvimento contínuo (evolução modular de interface, regras de domínio e integração com a API back-end).

## 1. Contexto & Objetivo

O **OpsFlow** resolve o controle diário de operações B2B e atendimento técnico, permitindo que times de suporte acompanhem a fila de chamados, priorizem atendimentos antes do estouro de SLA e auditem ações da equipe por empresa.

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
