# Plano — Semana 2

## Objetivo

Migrar persistência local → Supabase com RLS, fechar jornadas ponta a ponta com estados de falha e preview Vercel em PR.

## Fatia vertical

1. Schema Postgres (`cycles`, `assessments`, `evidences`, `checkins`, `feedbacks`)
2. `SupabaseRepository` implementando interface existente
3. Banner UI: modo local vs nuvem
4. Teste E2E: evidência persiste e retorna após reload

## Testes planejados

- [ ] Lista vazia e formulário incompleto
- [ ] Salvamento lento / falha de rede (mock)
- [ ] localStorage corrompido → mensagem recuperável
- [ ] Baseline congelada não editável

## CI/CD (início)

- GitHub Actions: lint + typecheck + test:domain + build
- Preview Vercel em PR

## Dependência

Resolver path longo no Windows (mover repo ou usar subst) para Vitest/Playwright estáveis.

## Persistência Semana 2 — confirmado (2026-08-05)

**Supabase** (Postgres + RLS + migrations via CLI). Adapter `SupabaseRepository` substituirá `LocalStorageRepository` mantendo a mesma interface.
