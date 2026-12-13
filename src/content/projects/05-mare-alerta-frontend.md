---
title:
  pt: "Maré Alerta, Previsão de Marés e Enchentes"
  en: "Maré Alerta, Tide & Flood Forecasting"
type: "fullstack"
status:
  pt: "Em evolução contínua"
  en: "Ongoing evolution"
summary:
  pt: "Sistema inteligente de prevenção de alagamentos para Belém que cruza o nível das marés e a previsão do tempo para emitir alertas antecipados no WhatsApp e checklists práticos para comércios e moradores."
  en: "Intelligent flood prevention system for Belém that combines tide levels and weather forecasts to send early WhatsApp alerts and practical checklists to local businesses and residents."
featured: true
order: 5
technologies:
  - name: "JAVA"
    icon: "java"
  - name: "SPRING BOOT"
    icon: "springboot"
  - name: "ASTRO"
    icon: "astro"
  - name: "REACT"
    icon: "react"
  - name: "PYTHON"
    icon: "python"
  - name: "POSTGRESQL"
    icon: "postgresql"
  - name: "DOCKER"
    icon: "docker"
  - name: "TAILWIND CSS"
    icon: "tailwindcss"
githubUrl: "https://github.com/MonkeyCodeUnama/mare-alerta-frontend"
---

# Maré Alerta, Sistema Inteligente de Prevenção de Alagamentos

> **Status do Projeto:** MVP funcional em evolução contínua (novos dados de maré, ajustes no modelo preditivo e preparação para infraestrutura própria).

## 1. Contexto & Desafio

Na Região Metropolitana de Belém (PA), inundações urbanas acontecem pela soma crítica de marés altas na Baía do Guajará (acima de 3,5m), chuvas equatoriais intensas em janelas curtas e pontos de drenagem sensíveis (Campina, Cidade Velha, Jurunas, Batista Campos e Reduto). O **Maré Alerta** transforma dados brutos de maré e clima em avisos simples e acionáveis antes da cheia.

---

## 2. Arquitetura da Solução

O ecossistema conecta serviços independentes em rede Docker:

```
[ Usuários / PWA Offline ]  <--->  [ Nginx Proxy / Web App ]
                                              | (REST / JWT)
                                              v
[ Comércios & Moradores ]   <--->  [ API Backend ]
                                      |          |          |
                   +------------------+          |          +------------------+
                   |                             |                             |
                   v                             v                             v
        [ Motor Preditivo IA ]         [ PostgreSQL ]               [ Mensageria WA ]
         (Random Forest + Clima)          (Flyway)                  (Alertas por Bairro)
```

### Componentes Principais

1. **Painel Web & PWA:**
   - Painéis interativos de telemetria por bairro, nível da maré, probabilidade de chuva e checklist operacional para proteger o estabelecimento antes da água subir.
   - Cache offline via Service Worker para áreas com sinal instável.

2. **API & Regras de Risco:**
   - Autenticação JWT (Access + Refresh tokens), proteção contra abuso por rate limiting (Bucket4j) e vereditos ponderados por bairro e histórico de chuvas.

3. **Previsão com Aprendizado de Máquina:**
   - Modelo Random Forest treinado para estimar risco de alagamento combinando vento, precipitação horária (Open-Meteo) e altura da maré.

4. **Alertas Ativos via WhatsApp:**
   - Disparo geolocalizado de avisos preventivos por bairro em cenários de risco iminente, orquestrado com Docker Compose.
