# Status inicial esperado — projeto-base

Autor do registro: executor (via Cursor)  
Data da observação: 2026-08-05  
Ambiente: Windows 10, Python 3, servidor local na porta 4173  
Comando usado:

```bash
cd projeto-base
python -m http.server 4173
```

URL verificada: `http://127.0.0.1:4173/` — resposta HTTP 200.

---

## 1. O que é este protótipo

Arquivo único `index.html` (~1.970 linhas) com CSS e JavaScript inline. Protótipo estático de referência para uma trilha de **Product Design · 30 dias**, com quatro semanas de conteúdo, quizzes, registro de evidências, autoavaliação e exportação JSON.

**Verdade sobre persistência:** todos os dados ficam no `localStorage` do navegador. Não há backend, BFF, banco, autenticação, deploy configurado nem integração real com IA.

Chaves observadas no código:

| Chave | Conteúdo |
|---|---|
| `growthlab.completed` | IDs de recursos marcados como concluídos |
| `growthlab.evidences` | Array de evidências registradas |
| `growthlab.scores` | Notas por dimensão (0–5) |
| `growthlab.quizzes` | Notas dos mini testes por semana |
| `growthlab.theme` | Tema claro/escuro |

---

## 2. O que funciona (fatos observados)

### Execução e navegação

- [x] Servidor estático sobe sem dependências extras.
- [x] Página carrega completa, sem erros visíveis no carregamento inicial.
- [x] Navegação por âncoras entre seções (overview, semanas 1–4, evidências, avaliação).
- [x] Layout responsivo: sidebar colapsável em mobile, grid adaptativo.
- [x] Alternância de tema claro/escuro persiste entre recarregamentos.

### Conteúdo e trilha

- [x] Quatro semanas renderizadas dinamicamente com objetivo, entregáveis e 13 recursos linkados (Figma, NN/g, Atlassian, MDN, OpenAI).
- [x] Links externos abrem em nova aba com `rel="noreferrer"`.
- [x] Marcar/desmarcar recurso como concluído atualiza progresso e persiste.
- [x] Mini testes (3 perguntas/semana) corrigem respostas, salvam nota e exibem feedback.

### Evidências e avaliação

- [x] Formulário de nova evidência (semana, tipo, título, link, descrição) salva e lista cards.
- [x] Exclusão de evidência pede confirmação (`confirm`).
- [x] Seis dimensões de avaliação com sliders 1–5; média calculada em tempo real.
- [x] Botão "Salvar avaliação" persiste notas.
- [x] Exportação JSON com progresso, conteúdos, evidências, quizzes e scores.
- [x] Impressão de relatório via `window.print()` com CSS `@media print`.

### Tutor de IA (como está hoje)

- [x] Modal gera prompt socrático a partir do tema, link, semana e contexto da demanda.
- [x] Botão copiar prompt funciona (clipboard API com fallback).
- [x] Link externo para ChatGPT Study Mode — **não há sessão integrada no sistema**.

### Feedback ao usuário

- [x] Toasts para ações (concluir conteúdo, salvar evidência, exportar, etc.).
- [x] Modais fecham com botão ×, clique no backdrop ou tecla Escape.

---

## 3. O que não funciona ou está ausente (fatos vs. promessa de 30 dias)

Comparado ao MVP da Fase 1 e às jornadas documentadas em `JORNADAS-E-TESTES.md`:

| Capacidade esperada | Status no protótipo |
|---|---|
| Iniciar ciclo com objetivo, demanda âncora e data | **Ausente** — ciclo já aparece como "iniciado" sem onboarding |
| Baseline com critérios observáveis e justificativa | **Ausente** — sliders começam em 3 sem input do usuário |
| Próxima ação clara do dia | **Ausente** — só links genéricos ("Começar trilha", conteúdos) |
| Check-in semanal estruturado | **Ausente** |
| Papel do avaliador (nota, feedback, próxima ação) | **Parcial** — só autoavaliação; sem fluxo de avaliador externo |
| Histórico comparável (baseline vs. final) | **Ausente** |
| Checkup do dia 30 | **Ausente** |
| Registro de uso de IA (prompt, decisão, correção) | **Ausente** — só geração de prompt para copiar |
| Tutor que não entrega solução antes da tentativa | **N/A externo** — depende do ChatGPT; sistema não controla |
| Declaração honesta de mock vs. real na UI | **Ausente** — aparência sugere produto completo |

### Problemas específicos observados no código/comportamento

1. **Mapa do ciclo mostra 28 dias, não 30** — loop em `renderDays()` vai de 1 a 28.
2. **Progresso mistura atividade com evolução** — fórmula: 70% conteúdos concluídos + 30% evidências (meta 8), sem validar aplicação real.
3. **Nota padrão 3.0 aparece como se fosse medição** — viola jornada 1 (`state.scores[i] || 3`).
4. **Status "Trilha de evolução ativa"** com dot verde fixo — não reflete ciclo real nem estado do usuário.
5. **Sem estado vazio orientado** no primeiro uso — usuário cai direto na trilha de Product Design.
6. **Sem edição de evidências** — só criar e excluir.
7. **Sem tratamento de falha de persistência** — `localStorage` pode falhar (modo privado, quota) sem feedback.
8. **Sem loading/saving** — ações são instantâneas; não há estado intermediário.
9. **Arquitetura monolítica** — HTML, CSS e JS num único arquivo; difícil testar, versionar e evoluir.
10. **Domínio fixo "Product Design"** — o desafio pede sistema genérico de evolução pessoal, não só PD.
11. **Tutor não é agente** — é template de prompt; não há guardrails, logs nem registro de sessão.
12. **Acessibilidade parcial** — modais têm `aria-modal` e `aria-labelledby`, mas sem focus trap aparente; botões de check usam apenas `○`/`✓` sem texto alternativo robusto.
13. **Dependência de cor** — estados concluídos dependem fortemente de verde/roxo sem texto explícito de status em todos os pontos.

---

## 4. Mock, local e persistido — mapa de verdade

| Elemento | Classificação | Observação |
|---|---|---|
| Conteúdos das semanas | **Estático / hardcoded** | Array `weeks` no JS |
| Links para materiais externos | **Real** | URLs oficiais de terceiros |
| Tutor de IA | **Mock** | Prompt gerado localmente; execução no ChatGPT externo |
| Quizzes | **Local funcional** | Correção client-side; nota salva localmente |
| Evidências | **Persistência local real** | `localStorage`; não sincroniza entre dispositivos |
| Avaliação dimensional | **Persistência local real** | Sem baseline congelada no início do ciclo |
| Progresso e dias | **Calculado localmente** | Fórmula simplificada; dias derivados do progresso, não de calendário |
| Export JSON | **Real (client-side)** | Download local do estado atual |
| Backend / BFF / banco / agentes | **Inexistente** | Deve ser declarado explicitamente na evolução |

---

## 5. Hipóteses de trabalho (não confirmadas)

> Separadas dos fatos acima. Precisam ser validadas na implementação.

1. **H1:** A estrutura visual das quatro semanas pode ser reaproveitada como camada de apresentação, mas os dados devem sair de configuração/modelo, não de array fixo no front.
2. **H2:** O prompt socrático existente é um bom ponto de partida para o tutor da Fase 1 (fluxo guiado), mas precisa de registro de sessão e honestidade sobre ser mock na UI.
3. **H3:** `localStorage` é aceitável no walking skeleton da Semana 1, desde que a UI declare limites e o modelo de dados já prepare migração para Supabase ou equivalente.
4. **H4:** A fórmula atual de progresso incentiva marcar conteúdo sem aplicar — deve ser substituída por critérios ligados a evidência e check-in.
5. **H5:** Reconstruir em React + Vite + Tailwind (ou stack escolhida após entrevista técnica) compensa o custo inicial pela testabilidade, componentização e caminho para Storybook/CI.

---

## 6. Riscos identificados

| Risco | Impacto | Mitigação proposta |
|---|---|---|
| Protótipo bonito mascarar lacunas funcionais | Avaliador reprova Fase 1 | Declarar limites na UI; priorizar fluxo mínimo auditável |
| Dados só em `localStorage` | Perda silenciosa ao limpar cache | Export obrigatório + persistência real na Semana 2+ |
| Nota 3.0 padrão | Baseline falsa | Exigir input antes de mostrar média; congelar baseline no dia 1 |
| IA externa sem registro | Sem auditoria de evolução | LOG-DE-IA.md + registro no sistema |
| Monolito crescer desordenadamente | Dívida técnica rápida | Walking skeleton com arquitetura consciente desde o Dia 3 |
| Escopo Product Design fixo | Produto não atende desafio genérico | Generalizar ciclo; trilha PD vira conteúdo configurável |

---

## 7. Decisão preliminar: manter, refatorar ou reconstruir

| Parte | Decisão | Motivo |
|---|---|---|
| Identidade visual (cores, tipografia, cards, hero) | **Refatorar** | Boa referência estética; extrair tokens/componentes |
| Estrutura de semanas + recursos + quizzes | **Refatorar** | Modelo útil, mas dados e regras devem ir para camada de domínio |
| Formulário de evidências | **Manter conceito, reconstruir** | Campos corretos; falta vínculo com critério, edição e estados |
| Prompt socrático | **Manter texto base, refatorar fluxo** | Bom conteúdo; precisa registro, limites e evolução para agente |
| Progresso / mapa de dias | **Reconstruir** | Lógica incorreta (28 dias, atividade ≠ evolução) |
| Ciclo, baseline, check-in, avaliador | **Reconstruir** | Ausentes — core do produto |
| Persistência | **Reconstruir** | Modelo de dados + API/Supabase conforme arquitetura |
| Arquivo único `index.html` | **Reconstruir** | Não escala; impede testes e CI |
| Export JSON | **Manter e estender** | Útil para auditoria; incluir baseline e histórico |
| Tema claro/escuro | **Manter** | Funciona; migrar para design tokens |

---

## 8. Hipótese de trabalho para a Semana 1

Construir um **walking skeleton** honesto que implemente o fluxo mínimo:

```text
iniciar ciclo → objetivo + data → baseline → próxima ação →
estudo/aplicação → evidência → check-in → nota/feedback do avaliador →
próxima ação → histórico
```

**Recorte inicial proposto:**

- Reutilizar a **intenção visual** do protótipo, não sua arquitetura.
- Stack a definir após entrevista técnica (front-end, persistência, CI/CD).
- Fase 1 com persistência local **declarada na UI**, modelo de dados já preparado para Supabase.
- Tutor como fluxo guiado de perguntas (mock honesto), não agente autônomo.
- Uma fatia vertical funcionando ponta a ponta com smoke test reproduzível.

**Fora do recorte da Semana 1:** agente com tools, auth multiusuário, deploy definitivo, Storybook completo, todas as quatro trilhas de conteúdo.

---

## 9. Pendências imediatas (próximas ações)

1. Problem framing formal (usuário, problema, hipóteses, escopo IN/OUT).
2. Entrevista técnica: stack, camadas, hospedagem, CI/CD.
3. Mapa de jornadas e matriz de estados a partir de `JORNADAS-E-TESTES.md`.
4. Modelo de dados inicial (ciclo, critério, evidência, check-in, feedback, log de IA).
5. Iniciar walking skeleton — **sem editar `index.html` como solução final**.

---

## 10. Evidência desta observação

- Servidor local respondendo 200 em `http://127.0.0.1:4173/`.
- Análise estática de `projeto-base/index.html` (persistência, fluxos, fórmulas, ausências).
- Cruzamento com `MVP-DA-FASE-1.md`, `JORNADAS-E-TESTES.md` e `BRIEF.md`.

**Comprovado:** protótipo roda, persistência local funciona para recursos/evidências/scores, lacunas estruturais do produto-alvo estão mapeadas.  
**Pendente:** validação manual no navegador (fluxos clicáveis, a11y com leitor de tela, comportamento em mobile real).
