---
title:
  pt: "API Multi-Tenant"
  en: "Multi-Tenant API"
type: "backend"
summary:
  pt: "Sistema que permite que várias lojas gerenciem produtos, promoções, estoque, vendas manuais e páginas de divulgação em uma única plataforma, mantendo os dados de cada empresa totalmente isolados e seguros."
  en: "Platform allowing multiple stores to manage products, promotions, inventory, manual sales, and landing pages on a single shared backend, keeping each company's data fully isolated and secure."
featured: true
order: 1
technologies:
  - name: "JAVA 21"
    icon: "java"
  - name: "SPRING BOOT"
    icon: "springboot"
  - name: "POSTGRESQL 16"
    icon: "postgresql"
  - name: "DOCKER"
    icon: "docker"
githubUrl: "https://github.com/VoidCube-Tech/VOID-MainBackend"
---

# API Multi-Tenant — Plataforma Back-End para Lojas

## 1. Contexto & Objetivo

Desenvolvida para centralizar a operação digital de múltiplas lojas e pequenos negócios dentro de uma única aplicação escalável, evitando a necessidade de subir um servidor e um banco de dados separados para cada novo cliente.

---

## 2. Arquitetura & Funcionalidades

```
[ Landing Pages / Lojas ]  --->  [ Spring Boot REST API ]  --->  [ PostgreSQL 16 (Flyway) ]
                                         |
                                         +---> Isolamento por Tenant (RBAC & Auditoria)
                                         +---> Estoque Transacional & Vendas Manuais
                                         +---> Redirecionamento WhatsApp + Analytics
```

1. **Multi-Tenancy e Segurança:**
   - Isolamento estrito de dados entre empresas/tenants em todas as consultas e exclusões seguras.
   - Autenticação e controle de acesso baseado em perfis (RBAC) + trilhas de auditoria.

2. **Operação Comercial:**
   - Cadastro e gestão de produtos, promoções e controle transacional de estoque com baixa segura em vendas manuais.
   - Gestão de landing pages personalizadas por loja.

3. **Conversão & Métricas:**
   - Links públicos de redirecionamento direto para o WhatsApp da loja com contagem e analytics de cliques.

4. **Infraestrutura:**
   - Versionamento automático de schema via Flyway e ambiente reproduzível com Docker Compose.
