---
title:
  pt: "VOID Business"
  en: "VOID Business"
type: "frontend"
summary:
  pt: "Portal institucional focado em gestão empresarial e financeira em nuvem, pensado para oferecer navegação instantânea, visual editorial limpo e carregamentos ultraleves mesmo em conexões móveis."
  en: "Corporate website focused on cloud business and financial management, designed to deliver instant navigation, a clean editorial look, and lightweight loading even on mobile networks."
featured: true
order: 2
technologies:
  - name: "ASTRO"
    icon: "astro"
  - name: "REACT 19"
    icon: "react"
  - name: "TYPESCRIPT"
    icon: "typescript"
  - name: "TAILWIND CSS"
    icon: "tailwindcss"
githubUrl: "https://github.com/VoidCube-Tech/VOID-Business-Site-Template"
liveUrl: "https://voidcube-tech.github.io/VOID-Business-Site-Template/"
---

# VOID Business — Portal Corporativo & ERP em Nuvem

## 1. Contexto & Conceito

Criado como modelo canônico de front-end corporativo (conceito **Periphelion**) para apresentar soluções de gestão multifilial, conciliação Open Finance em tempo real, motor fiscal adaptado (IBS/CBS) e controladoria estratégica — fugindo completamente da aparência genérica de templates prontos.

---

## 2. Arquitetura & Direção Técnica

```
[ Páginas Estáticas (Astro) ]  --->  [ Ilhas Interativas (React 19) ]
         |                                      |
         v                                      v
[ Pipeline de Mídia (AVIF/WebP) ]      [ Design System OKLCH + HCT ]
         |
         v
[ Descoberta para Agentes (llms.txt + /.well-known/ard.json) ]
```

1. **Identidade Editorial & Contraste:**
   - Paleta perceptual em OKLCH (fundo escuro frio, branco quente e acento laranja controlado), seções com lentes fotográficas *Half-Blur* e matriz comparativa.

2. **Performance e Mídia Responsiva:**
   - Pipeline automatizado com `sharp` convertendo fotografias para formatos modernos (**AVIF** e **WebP**), com forte economia de banda em redes móveis.

3. **Arquitetura & SEO para Agentes:**
   - Estrutura organizada em camadas unidirecionais (FSD) e suporte nativo à leitura estruturada por agentes de IA via `llms.txt` e manifesto `ard.json`.
