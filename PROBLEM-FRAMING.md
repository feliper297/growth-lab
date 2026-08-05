# Problem framing — Growth Lab

Executor: Alinqueson (via Cursor)  
Data: 2026-08-05  
Status: proposta inicial — sujeita a validação do avaliador

---

## 1. Usuário e contexto

### Usuário principal

Profissional de produto, design ou engenharia em evolução — alguém que:

- trabalha em demandas reais com prazo apertado;
- tem pouco tempo diário para estudo (15–45 min);
- quer melhorar competências concretas, não só consumir conteúdo;
- usa IA no dia a dia, mas precisa manter julgamento e responsabilidade;
- precisa **provar** evolução para si mesmo e para um avaliador/gestor.

### Contexto de uso

O Growth Lab é um **laboratório pessoal de aprendizagem aplicada** em ciclos de 30 dias. O usuário:

1. define um objetivo e uma demanda âncora (projeto real da semana);
2. registra onde está hoje (baseline);
3. recebe uma próxima ação pequena e clara;
4. estuda, aplica, registra evidência;
5. faz check-in semanal;
6. recebe feedback e nota do avaliador;
7. compara baseline com checkup final no dia 30.

No desafio duplo, o **executor também é usuário**: constrói o sistema e usa o sistema para demonstrar a própria evolução semanal.

### Quem não é o usuário (por agora)

- Equipes inteiras com permissões complexas (fora do escopo Semana 1).
- Consumidores passivos de curso sem aplicação prática.
- Gestores que só querem dashboard de horas assistidas.

---

## 2. Problema (sem solução embutida)

Planos de desenvolvimento pessoal falham quando:

1. **medem atividade, não capacidade** — marcar vídeo como visto ≠ demonstrar que sabe aplicar;
2. **separam estudo da prática** — conteúdo acumula sem exigir evidência em demanda real;
3. **usam IA como atalho** — respostas prontas substituem entendimento, decisão e registro de erros;
4. **não fecham o ciclo de feedback** — não há baseline, check-in, nota comparável nem próxima ação rastreável.

**Problema central:** como ajudar uma pessoa a transformar conhecimento em **capacidade demonstrável** durante 30 dias, com evidência, feedback e comparabilidade entre início e fim?

---

## 3. Job to be done (JTBD)

> Quando estou tentando melhorar uma competência sob pressão de entrega, quero saber **qual ação pequena fazer hoje**, aplicar em uma **demanda real** e **registrar evidência**, para comparar meu nível no início e no fim do ciclo e receber feedback acionável.

---

## 4. Resultado esperado em 30 dias

Ao final do ciclo, o usuário consegue responder **com evidências**:

| Pergunta | O que o sistema deve permitir |
|---|---|
| O que eu queria melhorar? | Objetivo âncora registrado no dia 1 |
| Onde eu estava no início? | Baseline congelada com justificativa |
| O que eu pratiquei e apliquei? | Evidências vinculadas a critérios/semanas |
| O que mudou no meu comportamento? | Check-ins + feedback + comparação final |
| Qual feedback recebi? | Histórico de notas e comentários do avaliador |
| O que ainda está fraco? | Dimensões abaixo da meta no checkup |
| Qual será o próximo ciclo? | Próxima ação e retrospectiva |

Se não houver dados suficientes, o sistema **declara a limitação** — não inventa progresso.

---

## 5. Objetivo âncora deste ciclo (Desafio B — executor)

**Objetivo:** entregar um walking skeleton auditável do Growth Lab na Semana 1 e demonstrar evolução em arquitetura de sistemas, uso crítico de IA e registro de evidências.

**Demanda âncora (semana 1):** construir o fluxo mínimo

```text
iniciar ciclo → baseline → próxima ação → evidência → check-in → feedback do avaliador → histórico
```

**Data de início proposta:** 2026-08-05  
**Duração:** 30 dias (avaliação em quatro checkpoints semanais)

---

## 6. Escopo IN (Semana 1 — walking skeleton)

- Iniciar ciclo com objetivo, demanda âncora e data de início/fim.
- Registrar baseline com 6 dimensões observáveis **e justificativa por nota**.
- Tela principal com fase atual, próxima ação e motivo.
- Registrar evidência vinculada a semana/critério.
- Check-in semanal estruturado (salvar parcialmente e retomar).
- Fluxo do avaliador: nota, feedback qualitativo e próxima ação.
- Histórico mostrando baseline + registros da Semana 1.
- Tutor inicial **guiado e honesto** (perguntas sobre stack, arquitetura, dados — não agente autônomo).
- Estados: vazio, salvando, sucesso, erro recuperável.
- Declaração explícita na UI: o que é local, mock ou persistido.
- Smoke test reproduzível + documentação de decisões.

---

## 7. Escopo OUT (Semana 1)

- Autenticação multiusuário / SSO corporativo.
- Agente autônomo com tools, guardrails e logs completos (Fase 3).
- BFF como camada separada deployada (sem necessidade demonstrada ainda).
- Storybook completo e design system final (Fase 4).
- Deploy de produção com observabilidade madura (Fase 4).
- Gamificação, ranking, rede social, marketplace de cursos.
- Trilha fixa só de Product Design — conteúdo deve ser configurável ou genérico.
- Microserviços sem necessidade comprovada.

---

## 8. Hipóteses a validar

| ID | Hipótese | Como validar |
|---|---|---|
| H1 | Uma demanda âncora por semana reduz dispersão | Check-ins mostram aplicação em uma demanda, não em dez frentes |
| H2 | Evidência de aplicação > marcar conteúdo concluído | Progresso não avança só por checkbox de leitura |
| H3 | Check-in curto (5–10 min) é mais sustentável que diário longo | Usuário completa check-in semanal sem abandono |
| H4 | Critérios com exemplos de comportamento melhoram autoavaliação | Baseline tem justificativa, não nota padrão |
| H5 | IA como tutor (perguntas) > IA como gerador de respostas | LOG-DE-IA mostra decisões humanas após sugestões |
| H6 | localStorage na Semana 1 é aceitável se declarado | UI mostra limites; modelo prepara migração Semana 2 |

---

## 9. Perguntas abertas

1. O avaliador terá login separado ou modo "avaliador" no mesmo app (Semana 1)?
2. Conteúdos da trilha vêm pré-carregados ou o usuário cadastra os próprios materiais?
3. Hospedagem: Vercel preview desde Semana 1 ou local até Semana 2?
4. Supabase: criar projeto na Semana 1 ou adotar adapter local + migração Semana 2?
5. Idioma: apenas pt-BR ou preparar i18n desde o início?

---

## 10. Definição de evolução observável

Evolução **não é**:

- número de prompts enviados à IA;
- horas de vídeo assistidas;
- telas produzidas;
- build verde sem jornada demonstrada.

Evolução **é** (com evidência):

| Dimensão | Comportamento observável | Exemplo de evidência |
|---|---|---|
| Comunicação e bloqueios | Sinaliza risco antes do atraso; diferencia fato de hipótese | Registro de bloqueio + decisão documentada |
| Qualidade de execução | Entrega testável, estados tratados, código legível | Smoke test + diff revisado |
| Raciocínio de produto | Problem framing antes de solução; recorte consciente | PROBLEM-FRAMING.md + escopo IN/OUT |
| Produtividade e previsibilidade | Próxima ação pequena fechada antes de abrir nova frente | Check-in com uma ação concreta |
| Autonomia e iniciativa | Avança com risco baixo; pede ajuda com risco alto | ADR ou decisão técnica justificada |
| IA, documentação e visão técnica | Registra uso de IA, rejeita sugestão inadequada, verifica | LOG-DE-IA.md com rejeição documentada |

---

## 11. Baseline inicial proposta (executor — dia 1)

Escala 1–5. Cada nota exige justificativa; **não usar default silencioso**.

| Dimensão | Nota | Justificativa inicial |
|---|:---:|---|
| Comunicação e bloqueios | 3 | Comunico progresso quando solicitado; ainda não tenho rotina de sinalizar bloqueios antes do prazo neste desafio. |
| Qualidade de execução | 3 | Consigo entregar protótipos funcionais; walking skeleton com testes automatizados ainda não comprovado neste projeto. |
| Raciocínio de produto | 3 | Identifiquei lacunas do projeto-base vs. MVP; problem framing formal ainda em validação. |
| Produtividade e previsibilidade | 3 | Ritmo inicial de descoberta ok; previsibilidade de entrega semanal ainda não medida. |
| Autonomia e iniciativa | 4 | Rodei projeto-base, registrei status e proponho arquitetura sem esperar instrução passo a passo. |
| IA, documentação e visão técnica | 3 | Uso IA com registro iniciado; ainda não há caso de sugestão rejeitada documentado neste ciclo. |

**Média inicial:** 3,2  
**Meta ao dia 30:** média ≥ 3,5; nenhuma dimensão crítica abaixo de 3.

---

## 12. Mapa inicial de jornadas

Referência completa: `JORNADAS-E-TESTES.md`.

| # | Jornada | Prioridade Semana 1 | Status no projeto-base |
|---|---|---|---|
| J1 | Primeiro uso e baseline | **Crítica** | Ausente |
| J2 | Próxima ação do dia | **Crítica** | Ausente |
| J3 | Estudo com IA | Alta | Mock (prompt externo) |
| J4 | Evidência aplicada | **Crítica** | Parcial (sem critério vinculado) |
| J5 | Check-in semanal | **Crítica** | Ausente |
| J6 | Checkup dia 30 | Média (estrutura preparada) | Ausente |

### Fluxo mínimo Semana 1 (fatia vertical)

```mermaid
flowchart LR
  A[Iniciar ciclo] --> B[Baseline + justificativa]
  B --> C[Próxima ação]
  C --> D[Registrar evidência]
  D --> E[Check-in semanal]
  E --> F[Feedback avaliador]
  F --> G[Histórico]
  G --> C
```

---

## 13. Critérios de sucesso da Semana 1

- [ ] Avaliador consegue iniciar ciclo e ver baseline no sistema.
- [ ] Executor registra evidência e check-in dentro do sistema.
- [ ] Avaliador registra nota, feedback e próxima ação.
- [ ] Histórico mostra baseline + Semana 1.
- [ ] UI declara honestamente persistência local/mock.
- [ ] Demonstração reproduzível em ≤ 5 minutos.
- [ ] Documentação de decisões, limites e pendências entregue.

---

## 14. Referências cruzadas

- Estado do protótipo: `projeto-base/STATUS-INICIAL-ESPERADO.md`
- Decisões técnicas: `DECISOES-TECNICAS-SEMANA-1.md`
- MVP Fase 1: `MVP-DA-FASE-1.md`
- Matriz de estados: `anexos/MATRIZ-DE-ESTADOS.md`
