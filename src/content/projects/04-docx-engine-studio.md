---
title:
  pt: "DOCX Engine Studio"
  en: "DOCX Engine Studio"
type: "fullstack"
summary:
  pt: "Aplicativo desktop que automatiza o preenchimento de documentos Word, detecta campos esquecidos ou incompletos antes da entrega e converte arquivos em lote entre Word e PDF sem quebrar a formatação."
  en: "Desktop application that automates filling out Word templates, catches blank or incomplete fields before delivery, and batch-converts between Word and PDF without breaking layout."
featured: true
order: 4
technologies:
  - name: "PYTHON"
    icon: "python"
  - name: "DOCX ENGINE"
    icon: "word"
  - name: "PDF AUTOMATION"
    icon: "pdf"
  - name: "GIT"
    icon: "git"
githubUrl: "https://github.com/AKIRA-NZR/docx-engine-studio"
---

# DOCX Engine Studio — Automação & Auditoria de Documentos

## 1. Contexto & Problema Resolvido

Preencher modelos repetitivos no Word manualmente costuma quebrar bordas de tabelas, deixar placeholders esquecidos (`{{tag}}` ou linhas `_____`) e tomar tempo na conversão para PDF. O **DOCX Engine Studio** automatiza esse ciclo completo em uma interface desktop própria.

---

## 2. Arquitetura & Funcionalidades

```
[ Interface Desktop (app_gui.py) ]
         |
         +---> [ editor.py / table_handler.py ] ---> Preenchimento semântico OOXML
         +---> [ validator.py ]                 ---> Auditoria de pendências
         +---> [ converter.py ]                 ---> Conversão bidirecional DOCX <-> PDF
```

1. **Interface Gráfica Moderna (`customtkinter`):**
   - Modo claro/escuro com abas para preenchimento de relatórios, inspeção de modelos e conversão em lote, além de atalho para abrir o arquivo final direto no Word ou LibreOffice.

2. **Preenchimento Resiliente a Layout (`docx_engine`):**
   - Localiza tabelas semanticamente pelos cabeçalhos (imune à mudança de ordem) e clona bordas, margens e alinhamento XML das células.
   - Trata arquivos travados/abertos no editor para evitar falhas de permissão (`PermissionError`).

3. **Auditoria (`DocumentValidator`) & Conversor:**
   - Varre o documento em busca de lacunas não respondidas ignorando campos intencionais de assinatura.
   - Converte PDF para DOCX editável e exporta DOCX para PDF com suíte de testes em `pytest`.
