# Deploy — GitHub + Vercel

Decisão confirmada pelo executor em 2026-08-05.

## Arquitetura de operação

| Serviço | Função |
|---|---|
| **GitHub** | Repositório, PRs, histórico, GitHub Actions (CI) |
| **Vercel** | Preview por PR + produção do front-end estático |

Sem BFF/back-end na Semana 1 — Vercel serve apenas o SPA (`growth-lab-app/dist`).

---

## 1. Criar repositório no GitHub

```bash
# Na pasta material-avaliacao-growth-lab (raiz do pacote)
git init
git add .
git commit -m "feat: walking skeleton Semana 1 + CI"
git branch -M main
gh repo create growth-lab --public --source=. --remote=origin --push
```

Ou crie manualmente em https://github.com/new e conecte o remote.

**Conta detectada:** [@feliper297](https://github.com/feliper297)

**Repositório publicado:** https://github.com/feliper297/growth-lab  
**Tag Semana 1:** `semana-01`

> **Nota Windows:** o path longo do WhatsApp impede git push na pasta original.  
> Use `C:\Users\Alinqueson\growth-lab` como clone de trabalho.

---

## 2. Conectar Vercel

**Status (2026-08-05):** deploy concluído via Vercel CLI.

| Ambiente | URL |
|---|---|
| Produção (alias) | https://growth-lab-app-blond.vercel.app |
| Deployment | https://growth-lab-a2pwoyoqb-feliper297s-projects.vercel.app |
| Dashboard | https://vercel.com/feliper297s-projects/growth-lab-app |

Para reconectar ao GitHub (deploy automático em push):

1. Vercel → Project Settings → Git → Connect `feliper297/growth-lab`
2. **Root Directory:** `growth-lab-app`

---

## 3. CI no GitHub Actions

Workflow: `.github/workflows/ci.yml`

Checks em todo push/PR:
- `npm ci`
- `npm run typecheck`
- `npm run test:domain`
- `npm run build`

Roda em `ubuntu-latest` — sem problema de path longo do Windows.

---

## 4. Variáveis de ambiente (Semana 2+)

Quando Supabase entrar:

| Variável | Onde |
|---|---|
| `VITE_SUPABASE_URL` | Vercel → Project Settings → Environment Variables |
| `VITE_SUPABASE_ANON_KEY` | idem (apenas anon key, nunca service_role) |

Semana 1: nenhuma variável necessária (localStorage).

---

## 5. Smoke test pós-deploy

Após preview URL publicada:

1. Abrir `/cycle/new` — iniciar ciclo
2. `/baseline` — confirmar baseline
3. `/evidence` — registrar evidência
4. `/checkin` — enviar check-in
5. Alternar modo avaliador → `/feedback`
6. `/history` — ver baseline + registros
7. Exportar backup JSON no header

---

## 6. Rollback

- **Vercel:** Deployments → deployment anterior → Promote to Production
- **Git:** `git revert` + push → novo deploy automático

---

## Pendente (evidência)

- [x] URL de preview/produção registrada em `evidencias/semana-01/`
- [ ] Screenshot ou link do GitHub Actions verde
- [x] Branch/tag `semana-01`
- [ ] Git conectado no Vercel (deploy automático em push)
