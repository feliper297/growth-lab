# Decisões técnicas — Semana 1

Executor: Alinqueson (via Cursor)  
Data: 2026-08-05  
Status: proposta para validação

Este documento responde à entrevista técnica do `PROMPT-MESTRE-CURSOR.md` e define a stack, camadas, dados, CI/CD e alternativas descartadas para o walking skeleton.

---

## 1. Entrevista técnica — respostas propostas

### P1 — Qual é o problema e quem é o usuário?

Ver `PROBLEM-FRAMING.md`. Resumo: profissional em evolução que precisa transformar estudo em capacidade demonstrável em ciclos de 30 dias, com evidência e feedback.

### P2 — Qual será o front-end e por quê?

**Decisão:** React 19 + TypeScript + Vite + Tailwind CSS.

| Alternativa | Prós | Contras | Decisão |
|---|---|---|---|
| Manter HTML monolítico | Zero setup | Não testável, não escala, dívida imediata | **Descartada** |
| Next.js App Router | SSR, rotas, deploy Vercel nativo | Complexidade extra sem necessidade de SSR na Semana 1 | Adiada |
| React + Vite | Rápido, simples, SPA adequada ao produto | Sem SSR (aceitável) | **Escolhida** |
| Vue / Svelte | Leve | Menor alinhamento com ecossistema Storybook/ hiring | Descartada |

**Por quê:** componentização, testes, TypeScript, caminho claro para Storybook (Semana 4) e deploy estático na Vercel.

### P3 — Você sabe explicar o que é BFF? Ele é necessário neste recorte?

**BFF (Backend for Frontend):** camada que adapta o contrato do domínio para o que a tela precisa — agrega dados, valida entrada, esconde detalhes internos, aplica autorização e traduz erros.

**Decisão Semana 1:** **não criar BFF separado.**

| Razão | Detalhe |
|---|---|
| Responsabilidade | Uma SPA + persistência local/Supabase direta não exige agregação complexa ainda |
| Segredos | Chaves de IA não entram no front na Semana 1 (tutor guiado local) |
| Ritmo | Adicionar BFF sem contrato estável duplicaria lógica |
| Teste | Menos superfície para smoke test inicial |

**Quando entraria (Semana 2–3):**

- chamadas a modelo de IA com API key no servidor;
- agregação da tela "Hoje" (ciclo + próxima ação + check-in pendente + feedback);
- validação centralizada antes do banco.

**Alternativa descartada:** BFF desde o Dia 1 "por moda" — violaria regra do desafio.

### P4 — Onde ficam as regras de domínio?

| Regra | Semana 1 | Semana 2+ |
|---|---|---|
| Cálculo de progresso (evidência > checkbox) | `domain/` no front (pure functions) | Migrar para módulo compartilhado + validação Supabase |
| Baseline congelada após confirmação | `domain/cycle.ts` | Trigger/policy no Postgres |
| Próxima ação derivada do estado do ciclo | `domain/nextAction.ts` | Edge Function ou RPC |
| Validação de evidência (campos obrigatórios) | Zod schemas em `schemas/` | Repetir no servidor antes de insert |

**Princípio:** regras em funções puras testáveis; UI só renderiza e coleta input.

### P5 — O que será persistido no banco e por quê?

**Semana 1:** adapter pattern — interface `Repository` com implementação `LocalStorageRepository`.

**Semana 2:** `SupabaseRepository` com Postgres + RLS.

| Entidade | Persistir | Motivo |
|---|---|---|
| `cycles` | Sim | Identidade do ciclo de 30 dias |
| `goals` | Sim | Objetivo âncora e demanda |
| `assessments` + `assessment_items` | Sim | Baseline e checkups (histórico imutável após freeze) |
| `actions` | Sim | Próxima ação rastreável |
| `evidences` | Sim | Prova de aplicação |
| `checkins` | Sim | Registro semanal |
| `feedbacks` | Sim | Nota e comentário do avaliador |
| `resources` | Config/semente | Conteúdos podem ser JSON estático inicialmente |
| `agent_runs` | Semana 3 | Logs de IA |
| `audit_events` | Semana 2+ | Trilha de auditoria |

### P6 — Linguagem, framework e estratégia de dados?

| Camada | Escolha |
|---|---|
| Linguagem | TypeScript (strict) |
| UI | React 19 + Tailwind CSS 4 |
| Build | Vite |
| Validação | Zod |
| Estado servidor | TanStack Query (quando Supabase entrar) |
| Estado UI local | useState + context mínimo (sem Redux) |
| Persistência S1 | localStorage via adapter |
| Persistência S2 | Supabase (Postgres, RLS, migrations) |
| Testes | Vitest + Testing Library; Playwright smoke (S1 fim) |

### P7 — Design system: existente, open source, atomic design?

**Decisão:** tokens Tailwind customizados + componentes próprios em `components/ui/`.

| Alternativa | Decisão |
|---|---|
| Copiar visual do projeto-base inline | Referência estética apenas |
| shadcn/ui | **Candidata Semana 2** se acelerar Modal, Input, Button com a11y |
| Atomic design formal | Pastas por feature + `ui/` primitivos — sem over-engineering |
| Figma design system externo | Não disponível neste recorte |

**Semana 1 mínimo:** Button, Input, Textarea, Select, Card, Badge, Progress, Modal, EmptyState, Toast, FeedbackBanner.

### P8 — Storybook — como ajudará?

**Semana 1:** não bloqueante.  
**Semana 4:** stories para estados default, loading, empty, error, success dos componentes `ui/`.

Justificativa: walking skeleton primeiro; Storybook sem componentes estáveis vira retrabalho.

### P9 — Onde hospedar?

**Decisão confirmada (2026-08-05):** **GitHub + Vercel**

| Serviço | Uso |
|---|---|
| GitHub | Repo, PRs, Actions CI (`.github/workflows/ci.yml`) |
| Vercel | Preview por PR + produção do SPA |

**Root Directory no Vercel:** `growth-lab-app`

Alternativa descartada: só local até S2 — menos auditável para o avaliador.

Instruções: `DEPLOY.md`

### P10 — Repositório e GitHub?

Assumir repositório Git no pacote atual. Branch sugerida: `feature/semana-01-walking-skeleton`. Tags semanais: `semana-01`, etc.

### P11 — Quais checks entram no CI/CD?

**Pipeline Semana 1 (bloqueia merge):**

```yaml
lint (eslint) → typecheck (tsc) → test (vitest) → build (vite)
```

**Semana 2+:** Playwright smoke em PR; migration check Supabase.

**Informativo (não bloqueia S1):** coverage report.

### P12 — Smoke test, observabilidade, rollback?

| Item | Semana 1 |
|---|---|
| Smoke test | Playwright: iniciar ciclo → baseline → evidência → check-in → feedback |
| Observabilidade | Console errors zero; toast em falhas; banner de modo local |
| Rollback | Revert commit + redeploy Vercel; dados locais = export JSON backup |

---

## 2. Arquitetura proposta

```mermaid
flowchart TB
  subgraph semana1 [Semana 1 - Walking Skeleton]
    UI[React SPA]
    DOM[Domain - pure TS]
    ADP[LocalStorage Adapter]
    UI --> DOM
    DOM --> ADP
  end

  subgraph semana2 [Semana 2+ - Evolução]
    UI2[React SPA]
    DOM2[Domain]
    SUPA[Supabase Postgres + RLS]
    EDGE[Edge Functions - opcional]
    UI2 --> DOM2
    DOM2 --> SUPA
    EDGE --> SUPA
  end

  subgraph semana3 [Semana 3 - IA]
    TUTOR[Tutor guiado / Agent]
    LOG[agent_runs + LOG-DE-IA]
    TUTOR --> LOG
  end
```

### Responsabilidades por camada (Semana 1)

| Camada | Existe? | Responsabilidade |
|---|---|---|
| Front-end | Sim | UX, a11y, estados visuais, formulários |
| BFF | **Não** | Justificado — sem agregação/segredos ainda |
| Domínio | Sim (módulo TS) | Regras de ciclo, baseline, próxima ação |
| Persistência | Sim (local) | Adapter localStorage |
| Banco | **Não** (S1) | Interface pronta para Supabase |
| Agentes | Mock guiado | Wizard de perguntas; não é LLM autônomo |

---

## 3. Modelo de dados inicial

```mermaid
erDiagram
  cycles ||--o| goals : has
  cycles ||--o{ assessments : has
  cycles ||--o{ actions : has
  cycles ||--o{ evidences : has
  cycles ||--o{ checkins : has
  cycles ||--o{ feedbacks : has
  assessments ||--|{ assessment_items : contains

  cycles {
    uuid id PK
    date start_date
    date end_date
    string status
    timestamp created_at
  }

  goals {
    uuid id PK
    uuid cycle_id FK
    string objective
    string anchor_demand
  }

  assessments {
    uuid id PK
    uuid cycle_id FK
    string type
    boolean frozen
    timestamp created_at
  }

  assessment_items {
    uuid id PK
    uuid assessment_id FK
    string dimension
    int score
    string justification
  }

  actions {
    uuid id PK
    uuid cycle_id FK
    string title
    string reason
    string status
    timestamp due_at
  }

  evidences {
    uuid id PK
    uuid cycle_id FK
    int week
    string type
    string title
    string url
    string description
    string criterion
    timestamp created_at
  }

  checkins {
    uuid id PK
    uuid cycle_id FK
    int week
    string learned
    string applied
    string evidence_ref
    string blockers
    string next_action
    string status
  }

  feedbacks {
    uuid id PK
    uuid cycle_id FK
    int week
    int score
    string comment
    string next_action
    string author_role
  }
```

### Regras de consistência

- Baseline (`assessments.type = 'baseline'`) **congela** após confirmação — edição exige nova versão ou flag explícita.
- Progresso **não** depende só de `resources` concluídos — peso principal em evidências + check-ins.
- Soft delete em evidências; histórico de feedback append-only.
- `cycles.status`: `draft | active | completed | archived`.

---

## 4. Estratégia de IA e agentes

| Fase | Implementação | Honestidade |
|---|---|---|
| Semana 1 | Wizard de perguntas (tutor arquitetura) + template de prompt estudo | UI: "Tutor guiado — não conectado a modelo" |
| Semana 3 | Agente com tools limitadas, guardrails, logs em `agent_runs` | UI mostra status execução/falha |

**Semana 1 — tutor guiado:**

1. Perguntas sequenciais sobre stack, camadas, persistência.
2. Registra respostas em `localStorage` / futuro `tutor_sessions`.
3. Gera resumo de decisões — **não** chama OpenAI automaticamente.

**Alternativa rejeitada:** copiar projeto-base (prompt + link ChatGPT) como "agente integrado".

---

## 5. Alternativas descartadas — resumo

| Decisão | Alternativa descartada | Motivo |
|---|---|---|
| Sem BFF S1 | BFF Express desde Dia 1 | Complexidade sem benefício |
| React+Vite | Evoluir index.html | Não atende testes/CI/componentes |
| Adapter local | Supabase imediato | Risco atrasar walking skeleton; migrar S2 |
| Tutor wizard | Agente OpenAI S1 | Sem guardrails/logs; viola honestidade |
| Progresso por evidência | Fórmula 70/30 do protótipo | Incentiva checkbox sem aplicação |
| Trilha PD fixa | Manter hardcode Product Design | Produto deve ser genérico |
| Nota default 3 | Manter UX do protótipo | Baseline falsa |

---

## 6. Plano CI/CD (Semana 1)

```text
1. mudança local
2. npm run lint && npm run typecheck && npm run test && npm run build
3. pull request → GitHub Actions
4. checks bloqueiam merge se falhar
5. preview Vercel (quando app existir)
6. smoke Playwright manual ou CI (fim S1)
7. tag semana-01
```

**Variáveis de ambiente (futuro):**

- `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` (S2)
- Secrets de IA apenas server-side (S3) — **nunca** no front

---

## 7. MVP honesto — declaração Semana 1

| Item | Verdade |
|---|---|
| Persistência | localStorage — dados não sincronizam entre dispositivos |
| Backend | Inexistente na S1 |
| BFF | Inexistente — decisão consciente |
| Agente IA | Wizard local — não é LLM |
| Deploy | Local dev comprovado; preview Vercel pendente do app |
| Multiusuário | Modo avaliador via role local (sem auth real) |

**Próxima etapa produção (S2):** Supabase + RLS + export/import + preview Vercel em todo PR.

---

## 8. Estrutura de pastas proposta

```text
growth-lab-app/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   └── features/
│   ├── domain/
│   ├── repositories/
│   │   ├── types.ts
│   │   ├── localStorageRepository.ts
│   │   └── supabaseRepository.ts  # stub S1
│   ├── schemas/
│   ├── pages/
│   └── lib/
├── tests/
├── e2e/
└── package.json
```

---

## 9. Próxima ação imediata

1. **Validar** esta proposta (especialmente: localStorage S1 vs Supabase imediato).
2. Scaffold `growth-lab-app/` com Vite + React + TS + Tailwind.
3. Implementar fatia vertical: **iniciar ciclo → baseline → evidência → check-in → feedback → histórico**.
4. Smoke test Playwright do fluxo mínimo.
5. Registrar primeiro uso de IA rejeitado/corrigido em `anexos/LOG-DE-IA.md`.

---

## 10. Pergunta aberta — resolvida

**Hospedagem:** GitHub + Vercel (confirmado pelo executor).  
Ver `DEPLOY.md` para passos de importação e Root Directory `growth-lab-app`.
