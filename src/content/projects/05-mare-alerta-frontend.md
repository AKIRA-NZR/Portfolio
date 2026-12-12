---
title:
  pt: "Maré Alerta — Previsão de Marés e Enchentes"
  en: "Maré Alerta — Tide & Flood Forecasting"
type: "fullstack"
summary:
  pt: "Sistema inteligente de prevenção de alagamentos para Belém/PA que combina tábuas de maré, telemetria climática e um modelo de aprendizado de máquina em Python para gerar checklists operacionais e alertas via WhatsApp."
  en: "Intelligent flood prevention system for Belém/PA combining tide tables, weather telemetry, and a Python machine learning model to trigger operational checklists and WhatsApp alerts."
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
---

# Maré Alerta — Sistema Inteligente de Prevenção de Alagamentos

## 1. Contexto & Desafio de Engenharia

Na Região Metropolitana de Belém (PA), as inundações urbanas resultam da combinação crítica entre:
1. **Marés astronômicas de sizígia** na Baía do Guajará (preamar frequentemente superior a 3.5m);
2. **Precipitações torrenciais equatoriais** concentradas em curtos intervalos de tempo;
3. **Topografia baixa e deficiências históricas de macrodrenagem** em distritos comerciais e residenciais vitais (Campina, Cidade Velha, Jurunas e Reduto).

O **Maré Alerta** foi projetado como uma plataforma distribuída de alta disponibilidade e baixa latência para alertar antecipadamente a Defesa Civil, comerciantes e cidadãos, transformando telemetria hidrometeorológica bruta em ações preventivas concretas.

---

## 2. Arquitetura da Solução

O ecossistema é composto por microsserviços interconectados via rede interna Docker:

```
[ Usuários / PWA Offline ]  <--->  [ Nginx Proxy / Astro Web ]
                                              | (REST / JWT)
                                              v
[ Moradores / WhatsApp ]    <--->  [ Spring Boot Backend ]
                                      |          |          |
                   +------------------+          |          +------------------+
                   |                             |                             |
                   v                             v                             v
        [ IA FastAPI (Python) ]       [ PostgreSQL 16 ]            [ Mensageria WA ]
         (Random Forest + Met)          (Flyway)                  (Disparo de Alertas)
```

### Componentes Principais

1. **Frontend Editorial & PWA (Astro + React + Tailwind CSS):**
   - Arquitetura de ilhas reativas (React Islands) para os painéis dinâmicos de maré e telemetria em tempo real.
   - Design System editorial com contraste elevado e adaptação de tema claro/escuro.
   - Service Worker com estratégia de cache offline para resiliência de acesso.

2. **Core Backend (Java 21 + Spring Boot 3):**
   - API RESTful protegida por autenticação stateless com tokens JWT (Access + Refresh tokens).
   - Rate limiting via Bucket4j com headers `X-RateLimit-*` e migrações automáticas via Flyway.
   - Sistema de vereditos hidrometeorológicos com cálculo de risco ponderado por bairro e histórico de chuvas.

3. **Módulo de Inteligência Artificial (Python + FastAPI):**
   - Modelo de classificação supervisionada (Random Forest / Scikit-Learn) treinado para estimar probabilidade de alagamento a partir de vento, precipitação horária e nível da maré.
   - Consumo contínuo de telemetria climática via Open-Meteo API.

4. **Mensageria & Infraestrutura (WhatsApp + Docker):**
   - Disparo automatizado de alertas e checklists por bairro em situações de risco iminente, orquestrado com Docker Compose e Nginx.
