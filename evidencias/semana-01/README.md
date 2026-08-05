# Evidências — Semana 01

Data: 2026-08-05

## Walking skeleton

- App: `growth-lab-app/`
- Preview local: `http://127.0.0.1:5173/` (após `npm run build && npm run preview`)
- Dev: `npm run dev` (requer path curto no Windows — ver nota abaixo)

## Testes executados

```text
npm run typecheck   → OK (tsc --noEmit)
npm run build       → OK (dist/ gerado)
npm run test:domain → 5 passou, 0 falhou
```

## Fluxo demonstrável

1. Iniciar ciclo → `/cycle/new`
2. Baseline com justificativa → `/baseline`
3. Próxima ação na home → `/`
4. Estudo → `/study`
5. Tutor guiado → `/tutor`
6. Evidência → `/evidence`
7. Check-in → `/checkin`
8. Feedback (modo avaliador) → `/feedback`
9. Histórico → `/history`

## Repositório e deploy

- GitHub: https://github.com/feliper297/growth-lab
- Tag: `semana-01`
- Clone de trabalho: `C:\Users\Alinqueson\growth-lab`
- **Produção Vercel:** https://growth-lab-app-blond.vercel.app (HTTP 200 verificado)
- Inspect deploy: https://vercel.com/feliper297s-projects/growth-lab-app/5MVwgCgR3SY5iyDYTTDd5pkvGEmM
- CI GitHub Actions: verde em `main`

## Bloqueio conhecido

Path longo do WhatsApp Desktop impede `esbuild`/Vitest no caminho original.
Workaround: `subst G: <pasta-growth-lab-app>` antes de `npm install` e comandos.

## Pixel

@Pixel **não disponível** neste ambiente. Auditoria visual equivalente pendente:
hierarquia, estados, a11y e excesso de informação — registrar quando houver preview revisado manualmente.
