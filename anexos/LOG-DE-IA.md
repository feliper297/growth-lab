# Log de uso de IA — 2026-08-05

Executor: Alinqueson (via Cursor)  
Ferramenta ou modelo: Cursor (Composer)  
Etapa: descoberta / arquitetura

## Objetivo

Rodar o projeto-base, registrar estado inicial, produzir problem framing e proposta técnica da Semana 1.

## Prompt

```text
Rode o projeto-base por favor
(sim) preencha STATUS-INICIAL-ESPERADO.md
(sim) siga com problem framing e entrevista técnica
```

## Resposta recebida

- Servidor HTTP local na porta 4173.
- Análise estática do index.html: funcionalidades, lacunas vs MVP, mapa mock/local/persistido.
- STATUS-INICIAL-ESPERADO.md preenchido.
- PROBLEM-FRAMING.md e DECISOES-TECNICAS-SEMANA-1.md criados.
- Proposta de stack: React + Vite + TS + Tailwind; sem BFF na S1; localStorage com adapter; Supabase na S2.

## Decisão humana

- **Aceitei:** análise de lacunas do protótipo; separação fato vs hipótese; fluxo mínimo walking skeleton; estrutura de documentos de descoberta.
- **Rejeitei:** manter monolito index.html como solução; fórmula de progresso 70/30 do protótipo; nota default 3.0 sem input; tratar prompt copiável como agente integrado; criar BFF na Semana 1 sem necessidade demonstrada.
- **Adiei:** Supabase imediato (aguardando confirmação do executor); deploy Vercel (após scaffold); Storybook (Semana 4).

## Erro, excesso ou risco encontrado

- Risco de a IA sugerir stack completa (BFF + Supabase + agente) antes do walking skeleton — mitigado com recorte explícito S1.
- Mapa de dias do protótipo usa 28, não 30 — registrado como fato, não repetido na solução.
- Baseline do executor ainda é autoavaliação inicial — precisa ser validada pelo avaliador.

## Verificação

- Arquivo, teste, log ou fonte consultada: `projeto-base/index.html`, HTTP 200 em localhost:4173, cruzamento com `MVP-DA-FASE-1.md` e `JORNADAS-E-TESTES.md`.
- Resultado: protótipo roda; lacunas mapeadas; documentos de descoberta criados.
- Status: [x] confirmado (análise estática e servidor) [ ] hipótese (baseline pessoal) [ ] não confirmado

## Impacto

- Arquivos alterados/criados:
  - `projeto-base/STATUS-INICIAL-ESPERADO.md`
  - `PROBLEM-FRAMING.md`
  - `DECISOES-TECNICAS-SEMANA-1.md`
  - `anexos/MATRIZ-DE-ESTADOS.md`
  - `anexos/LOG-DE-IA.md`
- Testes executados: HTTP 200 no projeto-base; análise estática do HTML/JS.
- Próxima ação: confirmar persistência S1 (localStorage vs Supabase) e iniciar scaffold `growth-lab-app/`.

---

# Log de uso de IA — 2026-08-05 (sessão 2)

Executor: Alinqueson (via Cursor)  
Ferramenta ou modelo: Cursor (Composer)  
Etapa: implementação / walking skeleton

## Objetivo

Implementar sistema mínimo auditável da Semana 1 conforme prompt mestre do executor.

## Prompt

```text
Você é o executor técnico e tutor de onboarding do Growth Lab.
[...] Construa na primeira semana o sistema mínimo auditável [...]
```

## Resposta recebida

- Scaffold `growth-lab-app/` (React + Vite 6 + TS + Tailwind + Zod).
- Fluxo: ciclo → baseline → próxima ação → estudo → tutor → evidência → check-in → feedback → histórico.
- Persistência localStorage com banner honesto; sem BFF/back-end.
- Testes: `npm run test:domain` (5/5), `npm run build` OK, `npm run typecheck` OK.

## Decisão humana

- **Aceitei:** adapter localStorage S1; domínio em TS puro; modo avaliador local; progresso por evidência/check-in (não checkbox).
- **Rejeitei:** Vite 8 (incompatível com Node 25 no ambiente); BFF/Supabase na S1; tutor como LLM; nota default silenciosa.
- **Adiei:** Supabase (S2); Pixel audit; Playwright E2E; CI GitHub Actions.

## Erro, excesso ou risco encontrado

- Path longo WhatsApp Desktop → esbuild ENOENT; Vitest falha no path original.
- Mitigação documentada: `subst G:` + `PLANO-SEMANA-2.md`.
- @Pixel indisponível — auditoria visual manual pendente.

## Verificação

- `npm run typecheck` → exit 0
- `npm run build` → dist/ gerado
- `npm run test:domain` → 5 passou, 0 falhou
- Preview: http://127.0.0.1:5173/
- Status: [x] confirmado (build + testes domínio) [ ] hipótese (UX a11y completa) [ ] não confirmado

## Impacto

- Arquivos: `growth-lab-app/**`, `evidencias/semana-01/README.md`, `PLANO-SEMANA-2.md`, checklist atualizado.
- Próxima ação: mover repo para path curto ou CI; Supabase S2; auditoria visual manual ou Pixel quando disponível.

---

# Log de uso de IA — 2026-08-05 (sessão 3)

Executor: Alinqueson (via Cursor)  
Ferramenta: Cursor (Composer)  
Etapa: operação / CI/CD

## Objetivo

Registrar decisão de hospedagem GitHub + Vercel e configurar pipeline.

## Prompt

```text
GitHub + Verce
```

## Decisão humana

- **Aceitei:** GitHub para repo + Actions; Vercel para preview/produção do SPA; Root Directory `growth-lab-app`.
- **Rejeitei:** permanecer só local até S2.

## Verificação

- Arquivos criados: `.github/workflows/ci.yml`, `growth-lab-app/vercel.json`, `DEPLOY.md`
- Deploy real: **pendente** (requer push + import Vercel pelo executor)
- Status: [x] confirmado (config) [ ] hipótese (URL live) [ ] não confirmado

## Impacto

- `DECISOES-TECNICAS-SEMANA-1.md` atualizado
- Próxima ação: `git push` + import Vercel + registrar URL em `evidencias/semana-01/`

---

# Log de uso de IA — 2026-08-05 (sessão 4)

Executor: Alinqueson (via Cursor)  
Ferramenta: Vercel CLI + Cursor  
Etapa: deploy / operação

## Objetivo

Deploy do growth-lab-app na Vercel após confirmação do usuário.

## Decisão humana

- **Aceitei:** deploy produção via `npx vercel deploy --yes --prod` em `growth-lab-app`
- URL alias: https://growth-lab-app-blond.vercel.app

## Verificação

- Build local + remoto Vercel: OK
- HTTP GET produção: 200
- Status: [x] confirmado

## Impacto

- `evidencias/semana-01/README.md` e `DEPLOY.md` atualizados
- Pendente: conectar repo GitHub ao projeto Vercel para CI/CD completo front+git
