# Matriz de estados — fluxos principais (Semana 1)

Executor: Alinqueson (via Cursor)  
Data: 2026-08-05  
Escopo: walking skeleton — iniciar ciclo, baseline, evidência, check-in, feedback

---

## Fluxo 1 — Iniciar ciclo

| Estado | Como é acionado | O que o usuário vê | Ação possível | Teste/evidência |
|---|---|---|---|---|
| vazio | Primeiro acesso; sem ciclo ativo | EmptyState: "Nenhum ciclo ativo" + CTA iniciar | Clicar "Iniciar ciclo de 30 dias" | Smoke: tela vazia sem dados default falsos |
| preenchido | Formulário parcial preenchido | Campos objetivo, demanda âncora, datas | Continuar editando ou cancelar | Unit: validação Zod parcial |
| salvando | Submit do formulário | Botão loading; campos disabled | Aguardar | E2E: spinner visível |
| sucesso | Ciclo criado | Toast + redirect para baseline | Ir para baseline | E2E: ciclo em localStorage |
| erro de validação | Campos obrigatórios vazios | Mensagens inline por campo | Corrigir e reenviar | Unit: schema rejeita vazio |
| erro de rede | Falha Supabase (S2+) | Banner: "Não foi possível salvar" | Tentar novamente; manter rascunho | Mock fetch fail |
| conflito ou dado antigo | Ciclo active já existe | Modal: "Já existe ciclo ativo" | Arquivar anterior ou retomar | Unit: regra domínio |
| concluído | Ciclo passou 30 dias | Status "Ciclo concluído" | Ir para checkup | Domain: status completed |

---

## Fluxo 2 — Baseline

| Estado | Como é acionado | O que o usuário vê | Ação possível | Teste/evidência |
|---|---|---|---|---|
| vazio | Ciclo criado; baseline não iniciada | 6 dimensões sem nota; instrução de justificativa | Preencher sliders + texto | Não mostrar média 3.0 default |
| preenchido | Algumas dimensões preenchidas | Progresso "3 de 6 critérios" | Salvar rascunho | Persist parcial |
| salvando | Confirmar baseline | Loading no botão confirmar | Aguardar | E2E |
| sucesso | Baseline confirmada | Toast + badge "Baseline registrada" | Ver histórico; ir próxima ação | Baseline frozen=true |
| erro de validação | Nota sem justificativa | "Justifique esta nota" | Completar texto | Zod: min 20 chars |
| erro de rede | Falha persistência | Banner erro + retry | Retry | S2 |
| conflito | Tentativa editar baseline congelada | Aviso: baseline imutável | Ver snapshot ou nova versão | Domain rule |
| concluído | Baseline frozen | Read-only com data | Prosseguir trilha | Histórico mostra snapshot |

---

## Fluxo 3 — Evidência

| Estado | Como é acionado | O que o usuário vê | Ação possível | Teste/evidência |
|---|---|---|---|---|
| vazio | Nenhuma evidência | Card tracejado + CTA | Abrir modal nova evidência | EmptyState |
| preenchido | Modal aberto | Form semana, tipo, título, link, descrição | Preencher | — |
| salvando | Submit | Loading | Aguardar | E2E |
| sucesso | Evidência salva | Card na lista + toast | Abrir link, excluir | Lista atualizada |
| erro de validação | Título/descrição vazios | Erros inline | Corrigir | Zod |
| erro de rede | Falha save | Banner + retry | Retry com draft | S2 |
| conflito | Exclusão concorrente | "Evidência não encontrada" | Atualizar lista | Refresh |
| concluído | Evidência vinculada a check-in | Badge "Referenciada no check-in S1" | Ver no histórico | Link checkin.evidence_ref |

---

## Fluxo 4 — Check-in semanal

| Estado | Como é acionado | O que o usuário vê | Ação possível | Teste/evidência |
|---|---|---|---|---|
| vazio | Semana sem check-in | Painel "Check-in pendente" | Iniciar check-in | CTA visível |
| preenchido | Rascunho parcial | Campos learned/applied/blockers | Salvar rascunho | status=draft |
| salvando | Enviar check-in | Loading | Aguardar | E2E |
| sucesso | Check-in completo | Toast + timeline | Ver feedback avaliador | status=completed |
| erro de validação | Campo obrigatório vazio | Inline error | Completar | Zod |
| erro de rede | Falha | Retry banner | Retry | S2 |
| conflito | Check-in semana já enviado | Aviso duplicata | Ver existente | Unique week+cycle |
| concluído | Feedback recebido | Check-in + nota avaliador | Próxima ação | feedbacks link |

---

## Fluxo 5 — Feedback do avaliador

| Estado | Como é acionado | O que o usuário vê | Ação possível | Teste/evidência |
|---|---|---|---|---|
| vazio | Check-in enviado; sem feedback | "Aguardando avaliador" | Modo avaliador: registrar | Role toggle local S1 |
| preenchido | Form feedback parcial | Nota + comentário + próxima ação | Salvar rascunho | draft |
| salvando | Submit feedback | Loading | Aguardar | E2E |
| sucesso | Feedback publicado | Executor vê nota e próxima ação | Marcar como lido | Timeline |
| erro de validação | Nota fora 1–5 | Erro inline | Corrigir | Zod |
| erro de rede | Falha | Retry | Retry | S2 |
| conflito | — | — | — | — |
| concluído | Próxima ação gerada | Action card na home | Executar ação | actions table |

---

## Banner global — honestidade operacional (Semana 1)

| Estado | O que o usuário vê |
|---|---|
| Modo local | Banner fixo: "Dados salvos apenas neste navegador. Exporte para backup." |
| Modo mock tutor | Badge no tutor: "Fluxo guiado — não conectado a modelo de IA" |
| Supabase S2 | Banner: "Sincronizado com nuvem" ou erro de conexão |

---

## Perguntas de revisão

- [ ] O estado é percebido sem depender apenas de cor?
- [ ] A pessoa sabe o que aconteceu e o que pode fazer agora?
- [ ] Existe recuperação sem perder o que foi digitado?
- [ ] O teste cobre a transição e não apenas a aparência?

**Pendente:** implementação e testes — matriz definida, ainda não comprovada em código.
