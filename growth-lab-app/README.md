# Growth Lab App — walking skeleton (Semana 1)

Sistema mínimo auditável de evolução pessoal em 30 dias.

## Verdade operacional (Semana 1)

| Camada | Status |
|---|---|
| Front-end | React + Vite + TypeScript + Tailwind |
| Domínio | Funções puras em `src/domain/` |
| Persistência | **localStorage** (`growthlab.v1`) — declarado na UI |
| BFF | **Não existe** — decisão consciente |
| Back-end / banco | **Não existe** — Supabase previsto Semana 2 |
| Agente IA | Tutor guiado local (mock honesto) |

## Comandos

```bash
cd growth-lab-app
npm install
npm run dev      # http://localhost:5173
npm run test     # testes de domínio
npm run build    # typecheck + build
```

## Fluxo mínimo

1. Iniciar ciclo (objetivo, demanda âncora, data)
2. Baseline com justificativa por critério (congelada)
3. Próxima ação derivada do estado
4. Estudo (registro local)
5. Evidência vinculada a critério
6. Check-in semanal (rascunho ou envio)
7. Feedback do avaliador (modo avaliador)
8. Histórico comparável

## Backup

Use **Exportar backup** no header ou chave `growthlab.v1` no localStorage.

## Deploy (GitHub + Vercel)

1. Push do repositório para GitHub
2. Importar no Vercel com **Root Directory = `growth-lab-app`**
3. CI roda via `.github/workflows/ci.yml` na raiz do pacote

Detalhes: [`../DEPLOY.md`](../DEPLOY.md)
