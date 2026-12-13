---
title:
  pt: "Roteador Inteligente de LLMs"
  en: "Intelligent LLM Router"
type: "ai"
status:
  pt: "Em desenvolvimento"
  en: "In progress"
summary:
  pt: "Sistema de Machine Learning que analisa a complexidade de cada prompt e recomenda automaticamente o modelo de IA com o melhor equilíbrio entre qualidade, custo e velocidade, sem precisar retreinar quando novos modelos surgem."
  en: "Machine Learning system that analyzes each prompt's complexity and automatically recommends the AI model with the best balance of quality, cost, and speed, without needing retraining when new models launch."
featured: true
order: 6
technologies:
  - name: "PYTHON"
    icon: "python"
  - name: "SCIKIT-LEARN"
    icon: "scikitlearn"
  - name: "PANDAS"
    icon: "pandas"
  - name: "JUPYTER"
    icon: "jupyter"
---

# Roteador Inteligente de LLMs, Triagem Preditiva & Otimização Custo-Qualidade

> **Status do Projeto:** Em desenvolvimento contínuo (refinamento de calibração, avaliação fora de domínio e preparação de API de roteamento).

## 1. Contexto & Problema Resolvido

Organizações que utilizam modelos de linguagem em produção enfrentam dois extremos comuns ao direcionar tudo para um único provedor: desperdício financeiro em tarefas triviais com modelos de ponta (*over-provisioning*) ou falhas e alucinações em tarefas complexas com modelos compactos (*under-provisioning*). Além disso, como o catálogo de modelos disponíveis muda rapidamente, treinar um classificador atrelado a nomes fixos de modelos torna a solução obsoleta em poucos meses.

---

## 2. Arquitetura em 2 Estágios

```
[ Prompt do Usuário ]
        |
        v
[ Estágio 1: Triagem de Complexidade (LightGBM + Embeddings/Sinais) ]
        |  --> Classifica em 4 perfis independentes de modelo
        v
[ Estágio 2: Motor de Recomendação (Fronteira de Pareto + Catálogo Vivo) ]
        |
        +---> Modo Economy  (Menor custo dentro da qualidade mínima)
        +---> Modo Balanced (Equilíbrio entre nota, latência e preço)
        +---> Modo Quality  (Máxima capacidade técnica para código/raciocínio)
```

1. **Estágio 1, Triagem Independente de Provedor:**
   - Combina embeddings multilíngues e sinais estruturais do texto para classificar a dificuldade da solicitação em 4 perfis (*tiers*) sem depender de marcas ou versões específicas de LLMs.
2. **Estágio 2, Catálogo Vivo & Fronteira de Pareto:**
   - Cruza o perfil previsto com um catálogo atualizado de modelos ativos, descartando opções dominadas e retornando o Top 3 recomendado com justificativa transparente de custo e capacidade.
3. **Metodologia & Rigor Experimental:**
   - Estruturado sob o ciclo **CRISP-DM**, com isolamento estrito contra *data leakage*, validação cruzada, calibração de probabilidades e validação em sub-dataset fora de domínio (*OOD*).
