# Documentação & Arquitetura SDD — Portfólio (`akira-portfolio`)

Este diretório centraliza a documentação técnica e a base **Spec-Driven Development (SDD)** do portfólio pessoal de **Deyvid Alves (`AKIRA`)**, gerada via engenharia reversa fiel do código-fonte atual (*Brownfield Onboarding*).

---

## Estrutura da Pasta `docs/`

| Arquivo | Propósito |
| :--- | :--- |
| [constitution.md](./constitution.md) | **Constituição Técnica:** princípios inegociáveis, stack consolidada, técnicas protegidas contra regressões e comandos oficiais de validação. |
| [current-state.md](./current-state.md) | **Estado Atual:** fotografia fiel da arquitetura, diagrama de fluxo, inventário das 10 rotas (`PT`/`EN`), técnicas especiais e lista auditada de dívidas técnicas. |
| [features/000-baseline/spec.md](./features/000-baseline/spec.md) | **Spec Baseline:** requisitos funcionais (`RF-XX`) e não-funcionais (`RNF-XX`) já atendidos pelo sistema hoje. |

---

## Como Evoluir o Projeto a Partir Daqui

1. Antes de alterar qualquer código para uma nova página, refatoração ou feature, crie uma pasta numerada em `docs/features/<NNN-slug>/` (`spec.md` → `plan.md` → `tasks.md`).
2. Toda decisão técnica em `plan.md` deve respeitar as restrições e técnicas protegidas registradas em [constitution.md](./constitution.md).
3. Após concluir o código, valide obrigatoriamente com `npm run build` e conferência no navegador, atualizando [current-state.md](./current-state.md) caso rotas ou técnicas tenham mudado.
