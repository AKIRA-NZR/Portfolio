---
title: "MARÉ ALERTA // DEFESA CIVIL & HIDROMETEOROLOGIA"
type: "fullstack"
summary: "PLATAFORMA DISTRIBUÍDA PARA PREVISÃO DE MARÉS E ENCHENTES EM BELÉM COM JAVA 21, ASTRO, IA EM PYTHON E ALERTAS VIA WHATSAPP."
featured: true
order: 5
technologies:
  - name: "JAVA 21"
    icon: "java"
  - name: "SPRING BOOT"
    icon: "springboot"
  - name: "ASTRO"
    icon: "astro"
  - name: "REACT 19"
    icon: "react"
  - name: "PYTHON"
    icon: "python"
  - name: "POSTGRESQL 16"
    icon: "postgresql"
  - name: "DOCKER"
    icon: "docker"
  - name: "TAILWIND CSS"
    icon: "tailwindcss"
metrics:
  throughput: "1.2k req/s"
  latency_p99: "< 45ms"
  uptime: "99.9%"
githubUrl: "https://github.com/MonkeyCodeUnama/mare-alerta-frontend"
liveUrl: "https://marealerta.andr3dav1d.dev"
cliCommand: "docker compose up -d --build"
cliOutput: "Containers: web (4321), app (8080), db (5432), ia (8000), wa (8081) [HEALTHY]"
---

# Maré Alerta — Sistema Inteligente de Prevenção de Alagamentos

> **Ambiente de Produção (Demo Online):** [marealerta.andr3dav1d.dev](https://marealerta.andr3dav1d.dev)

## 1. Contexto & Desafio de Engenharia

Na Região Metropolitana de Belém (PA), as inundações urbanas resultam da combinação crítica entre:
1. **Marés astronômicas de sizígia** na Baía do Guajará (preamar frequentemente superior a 3.5m);
2. **Precipitações torrenciais equatoriais** concentradas em curtos intervalos de tempo;
3. **Topografia baixa e deficiências históricas de macrodrenagem** em distritos comerciais e residenciais vitais (Campina, Cidade Velha, Jurunas e Reduto).

O **Maré Alerta** foi projetado como uma plataforma distribuída de alta disponibilidade e baixa latência para alertar antecipadamente a Defesa Civil, comerciantes e cidadãos, transformando telemetria hidrometeorológica bruta em ações preventivas concretas.

---

## 2. Arquitetura da Solução

O ecossistema é composto por quatro microsserviços interconectados via rede interna Docker:

```
[ Usuários / PWA Offline ]  <--->  [ Nginx Proxy / Astro Web (4321) ]
                                              | (REST / JWT)
                                              v
[ Moradores / WhatsApp ]    <--->  [ Spring Boot Backend (8080) ]
                                      |          |          |
                   +------------------+          |          +------------------+
                   |                             |                             |
                   v                             v                             v
        [ IA FastAPI (8000) ]         [ PostgreSQL 16 ]            [ Evolution API (8081) ]
         (Random Forest + Met)          (Flyway V26)               (Disparo de Alertas WA)
```

### Componentes Principais

1. **Frontend Editorial & PWA (Astro 7 + React 19 + Tailwind CSS v4):**
   - Arquitetura de ilhas reativas (React Islands) isoladas para os painéis dinâmicos de maré e telemetria em tempo real.
   - Design System editorial baseado em espaços de cor OKLCH de alto contraste e legibilidade sob luz solar intensa.
   - Detecção automática de preferências do sistema operacional (`prefers-color-scheme: dark / light`).
   - Service Worker com estratégia de cache offline para resiliência de acesso em zonas com conectividade instável.

2. **Core Backend (Java 21 + Spring Boot 3):**
   - API RESTful protegida por autenticação stateless com tokens JWT (Access + Refresh tokens).
   - Rate limiting em dois níveis via Bucket4j com headers `X-RateLimit-*` para proteção contra abusos e DoS.
   - Migrações automáticas de banco de dados estruturadas via Flyway (`V1` até `V26`).
   - Sistema de vereditos hidrometeorológicos com cálculo de risco ponderado por distrito e histórico de chuvas.

3. **Módulo de Inteligência Artificial (Python 3.13 + FastAPI):**
   - Algoritmo de classificação supervisionada (Random Forest / Scikit-Learn) treinado para estimar probabilidade de alagamento a partir de variáveis de vento, precipitação horária e nível da maré.
   - Consumo contínuo de telemetria climática em tempo real via Open-Meteo API.

4. **Motor de Mensageria e Alertas (Evolution API):**
   - Integração direta com a API do WhatsApp para notificações ativas e disparos em massa geolocalizados por bairro em situações de perigo iminente.

5. **Infraestrutura e Prontidão para Produção (Docker & Coolify):**
   - Docker Compose multi-container com healthchecks estruturados e políticas de restart.
   - Nginx otimizado com headers de segurança (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`) e mascaramento de versão de servidor (`server_tokens off`).
   - Preparado para orquestração e deploy contínuo em instâncias gerenciadas via Coolify.
