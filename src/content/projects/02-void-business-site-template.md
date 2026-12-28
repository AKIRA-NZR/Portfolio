---
title:
  pt: "Periphelion"
  en: "Periphelion"
type: "frontend"
summary:
  pt: "Site institucional e comercial do Periphelion, plataforma em nuvem de gestão empresarial, controladoria, conciliação Open Finance e motor fiscal preparado para a Reforma Tributária (IBS/CBS)."
  en: "Corporate and commercial website for Periphelion, a cloud platform for business management, controllership, Open Finance reconciliation, and a tax engine built for Brazil's Tax Reform (IBS/CBS)."
featured: true
order: 2
technologies:
  - name: "ASTRO"
    icon: "astro"
  - name: "REACT"
    icon: "react"
  - name: "TYPESCRIPT"
    icon: "typescript"
  - name: "TAILWIND CSS"
    icon: "tailwindcss"
githubUrl: "https://github.com/VoidCube-Tech/VOID-Business-Site-Template"
liveUrl: "https://voidcube-tech.github.io/VOID-Business-Site-Template/"
---

# Periphelion, Gestão Empresarial, Finanças & ERP em Nuvem

## 1. Contexto & Conceito

O **Periphelion** é o site institucional e comercial de uma plataforma em nuvem voltada para gestão empresarial multifilial, controladoria, conciliação bancária via Open Finance em tempo real e motor fiscal preparado para a Reforma Tributária (IBS/CBS).

O projeto foi construído como uma aplicação web estática de alta performance, com navegação fluida entre páginas, modo claro/escuro com contraste validado (WCAG 2.2), catálogo interativo de módulos e um configurador de orçamento na página de contato, tudo apoiado por fotografia real e uma linguagem visual editorial.

---

## 2. Arquitetura & Direção Técnica

```
[ Páginas Estáticas (Astro) ]  --->  [ Ilhas Interativas (React) ]
         |                                      |
         v                                      v
[ Pipeline de Mídia (AVIF/WebP) ]      [ Tokens OKLCH + HCT (WCAG 2.2) ]
         |
         v
[ Descoberta para Agentes (llms.txt + /.well-known/ard.json) ]
```

1. **Identidade Editorial & Contraste:**
   - Paleta perceptual em OKLCH/HCT com contraste validado (WCAG 2.2), suporte a modo claro e escuro, seções fotográficas *Half-Blur* e matriz comparativa.

2. **Performance e Mídia Responsiva:**
   - Pipeline automatizado com `sharp` que converte fotografias para **AVIF**, **WebP** e JPG em versões desktop e mobile, reduzindo o consumo de dados em redes móveis.

3. **Arquitetura FSD & Descoberta Agêntica:**
   - Código organizado em camadas unidirecionais (Feature-Sliced Design), suíte de testes automatizados com o Node.js Test Runner e suporte nativo para agentes de IA via `llms.txt` e `/.well-known/ard.json`.
