
# 🧠 Arquitetura de Projeto com Agentes de IA

**Node.js (Backend) + React (Frontend) + TypeScript + VSCode + Antigravity**

## 🎯 Objetivo

Definir uma arquitetura moderna, escalável e robusta para desenvolvimento de sistemas baseados em agentes de IA, garantindo:

- Separação clara entre comportamento e execução
- Contratos explícitos entre agente, ferramentas e aplicação
- Colaboração eficiente entre humanos, agentes de IA e IDEs inteligentes
- Padronização para manutenção e evolução contínua
- Integração nativa com VSCode e Antigravity
- Segurança, rastreabilidade e previsibilidade em runtime

---

## 🧠 Princípios Fundamentais

### 1. Separação de responsabilidades

| Camada     | Responsabilidade                                                         |
| ---------- | ------------------------------------------------------------------------ |
| `.md`    | Regras, contexto, comportamento, políticas e documentação operacional |
| `.ts`    | Execução, integração, validação, observabilidade e orquestração  |
| `.ai/`   | Contexto e instruções para IDEs                                        |
| `schema` | Contratos formais de entrada, saída e ferramentas                       |

### 2. Sistema autoexplicativo

O projeto deve ser compreensível sem dependência de conhecimento externo:

- Documentação estruturada
- Padrões consistentes
- Contexto acessível para IA
- Contratos versionados
- Convenções previsíveis de diretórios e arquivos

### 3. IDE como agente ativo

- VSCode -> copiloto assistivo
- Antigravity -> executor inteligente de tarefas

### 4. Contrato antes de geração

Todo agente deve operar com base em contratos verificáveis. O modelo pode gerar conteúdo, mas a aplicação só aceita resultados validados.

### 5. Domínio acima do agente

Regras críticas de negócio não devem morar apenas no prompt. O agente orquestra, interpreta e decide fluxo, mas a verdade do sistema deve estar no domínio e nos serviços da aplicação.

---

## 📁 Estrutura Geral do Projeto

```text
project-root/
│
├── apps/
│   ├── backend/
│   └── frontend/
│
├── packages/
│   ├── domain/
│   ├── application/
│   ├── agent-runtime/
│   ├── toolkits/
│   └── shared-types/
│
├── agents/
├── docs/
├── evals/
├── .ai/
├── .vscode/
├── scripts/
├── package.json
└── README.md
```

### Papel das camadas compartilhadas

- `domain/` -> regras centrais de negócio
- `application/` -> casos de uso e orquestração do sistema
- `agent-runtime/` -> engine de execução, validação, tracing e políticas
- `toolkits/` -> implementação das ferramentas acessíveis pelos agentes
- `shared-types/` -> tipos, DTOs, contratos e schemas compartilhados

---

## 🤖 Estrutura de Agentes

```text
agents/
│
├── sales-agent/
│   ├── agent.ts
│   ├── prompt.md
│   ├── context.md
│   ├── policies.md
│   ├── tools.json
│   ├── input.schema.ts
│   ├── output.schema.ts
│   ├── tool-contracts.ts
│   ├── README.md
│   ├── examples.md
│   └── evals/
│       ├── happy-path.json
│       └── edge-cases.json
│
├── support-agent/
│
└── shared/
```

### Finalidade dos novos arquivos

- `input.schema.ts` -> define a entrada aceita pelo agente
- `output.schema.ts` -> define a saída obrigatória e validável
- `tool-contracts.ts` -> descreve assinatura, timeout, retry, permissões e idempotência das ferramentas
- `policies.md` -> regras de segurança, limites operacionais e restrições de atuação
- `evals/` -> cenários automatizados para detectar regressão de comportamento

---

## 📄 Padrão de Documentação dos Agentes

```md
# Agent: <Nome>

## Objective
Objetivo do agente

## Inputs
Entradas esperadas

## Outputs
Saídas esperadas

## Tools
Ferramentas disponíveis

## Rules
Regras obrigatórias

## Policies
Restrições, segurança, limites e fallback

## Failure Modes
Como o agente deve reagir em erro, ambiguidade e indisponibilidade

## Examples
Casos de uso reais
```

### Recomendação importante

A seção `Outputs` deve descrever não apenas o formato conceitual, mas o contrato concreto esperado pela aplicação. Sempre que possível, o documento deve apontar explicitamente para o schema correspondente.

---

## 🧾 Contratos Tipados dos Agentes

A robustez da arquitetura aumenta muito quando entrada, saída e tool calls deixam de ser implícitos.

### Exemplo de `input.schema.ts`

```ts
import { z } from 'zod';

export const SalesAgentInputSchema = z.object({
  userId: z.string().min(1),
  message: z.string().min(1),
  locale: z.string().default('pt-BR'),
  channel: z.enum(['web', 'whatsapp', 'api']),
});

export type SalesAgentInput = z.infer<typeof SalesAgentInputSchema>;
```

### Exemplo de `output.schema.ts`

```ts
import { z } from 'zod';

export const SalesAgentOutputSchema = z.object({
  answer: z.string(),
  action: z.enum(['respond', 'create_order', 'request_human_review']),
  confidence: z.number().min(0).max(1),
  metadata: z.object({
    usedTools: z.array(z.string()).default([]),
  }),
});

export type SalesAgentOutput = z.infer<typeof SalesAgentOutputSchema>;
```

### Exemplo de `tool-contracts.ts`

```ts
export const salesAgentToolContracts = {
  findProducts: {
    timeoutMs: 3000,
    retry: 1,
    idempotent: true,
    permission: 'catalog:read',
  },
  createOrder: {
    timeoutMs: 5000,
    retry: 0,
    idempotent: false,
    permission: 'orders:write',
    requiresHumanConfirmation: true,
  },
} as const;
```

---

## ⚙ Responsabilidades dos `.ts`

Os arquivos `.ts` não devem apenas chamar LLM. Eles devem garantir execução segura e verificável.

### Responsabilidades mínimas

- Carregar `.md`
- Validar entrada
- Renderizar contexto
- Executar chamadas ao LLM
- Validar tool calls
- Aplicar políticas
- Controlar timeout, retry e fallback
- Validar saída final
- Registrar tracing, métricas e custo
- Integrar com backend

### Exemplo de `agent.ts`

```ts
import { SalesAgentInputSchema } from './input.schema';
import { SalesAgentOutputSchema } from './output.schema';

export class Agent {
  async run(rawInput: unknown) {
    const input = SalesAgentInputSchema.parse(rawInput);

    const prompt = load('prompt.md');
    const context = load('context.md');
    const policies = load('policies.md');

    const llmResponse = await llm.generate({
      prompt,
      context,
      policies,
      input,
    });

    const safeResponse = await validateAndExecuteToolCalls(llmResponse);
    const output = SalesAgentOutputSchema.parse(safeResponse);

    return output;
  }
}
```

### Regra arquitetural

A aplicação nunca deve confiar diretamente na saída bruta do modelo. A resposta precisa passar por uma camada de validação antes de seguir para frontend, banco ou integrações externas.

---

## 🛡 Governança de Ferramentas

Ferramentas são a maior superfície de risco em agentes. Por isso, não basta listá-las em `tools.json`.

### Cada ferramenta deve declarar

- Nome
- Objetivo
- Schema de entrada
- Schema de saída
- Timeout
- Política de retry
- Permissões exigidas
- Se é idempotente
- Se exige confirmação humana
- Efeitos colaterais esperados

### Exemplo de `tools.json`

```json
{
  "tools": [
    {
      "name": "findProducts",
      "description": "Busca produtos no catálogo",
      "requiresConfirmation": false
    },
    {
      "name": "createOrder",
      "description": "Cria um pedido no sistema",
      "requiresConfirmation": true
    }
  ]
}
```

### Regras recomendadas

- Ferramentas de leitura podem ser mais abertas
- Ferramentas com efeito colateral exigem política explícita
- Escrita, exclusão, pagamento ou envio externo devem prever confirmação ou dupla validação
- O agente nunca deve invocar ferramenta fora da whitelist declarada

---

## 📊 Observabilidade e Auditoria

Uma arquitetura robusta precisa ser auditável.

### Toda execução de agente deve registrar

- `traceId`
- agente executado
- versão do prompt
- versão dos schemas
- ferramentas chamadas
- duração total
- consumo de tokens
- custo estimado
- erros e fallback aplicados
- saída validada

### Exemplo de evento de execução

```ts
logger.info({
  traceId,
  agent: 'sales-agent',
  promptVersion: '2026-03-24',
  inputSchemaVersion: '1.0.0',
  outputSchemaVersion: '1.0.0',
  toolsUsed: ['findProducts'],
  durationMs: 1820,
});
```

### Benefícios

- Facilita debugging
- Permite auditoria de decisões
- Ajuda a medir custo e latência
- Torna regressões visíveis

---

## 🧪 Evals e Testes de Regressão

Exemplos soltos ajudam, mas não substituem avaliação automatizada.

```text
evals/
│
├── agents/
│   ├── sales-agent/
│   │   ├── cases.json
│   │   ├── expected.json
│   │   └── report.md
│   └── support-agent/
```

### O que validar

- schema de entrada
- schema de saída
- aderência às regras do agente
- comportamento em casos ambíguos
- reação a erro de ferramenta
- uso indevido de tool calls
- regressão após alteração de prompt ou contexto

### Boa prática

Toda mudança relevante em `prompt.md`, `context.md`, `policies.md` ou `tool-contracts.ts` deve disparar avaliações no CI.

---

## 🧠 Pasta `.ai/` (Integração com IDEs)

```text
.ai/
│
├── rules/
├── context/
├── tasks/
├── agents/
└── memory/
```

### 📂 `.ai/rules/`

Define padrões globais:

- Estrutura de agentes
- Boas práticas
- Anti-patterns
- Convenções de contratos
- Regras de segurança para tool calls

### 📂 `.ai/context/`

Resumo do sistema:

- Stack
- Objetivo
- Arquitetura
- Fluxos principais
- Limites e decisões relevantes

### 📂 `.ai/tasks/`

Tarefas executáveis pela IDE, principalmente pelo Antigravity:

```md
# Task: Create Feature
## Objective
Criar nova funcionalidade

## Steps
1. Criar módulo backend
2. Criar agente
3. Criar schemas
4. Atualizar docs
5. Criar endpoint
6. Adicionar evals

## Rules
- Usar TypeScript
- Separar .md e .ts
- Criar contratos explícitos
- Não introduzir tool sem política definida
```

### 📂 `.ai/agents/`

Resumo simplificado dos agentes:

```md
# Sales Agent
## Purpose
Realizar vendas

## Capabilities
- Buscar produtos
- Criar pedidos

## Contracts
- input.schema.ts
- output.schema.ts
```

### 📂 `.ai/memory/`

Registro de decisões:

```md
# Decisions
## 2026-03-23
- Arquitetura baseada em agentes
- Contratos tipados são obrigatórios em todos os agentes novos
```

---

## 🧩 Integração com VSCode

```text
.vscode/
├── settings.json
├── extensions.json
└── snippets.code-snippets
```

### ⚙ `settings.json`

```json
{
  "editor.formatOnSave": true,
  "files.associations": {
    "*.md": "markdown"
  }
}
```

### 🔌 `extensions.json`

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-typescript-next"
  ]
}
```

### ✂ `snippets`

```json
{
  "Create Agent": {
    "prefix": "agent",
    "body": [
      "export class ${1:AgentName} {",
      " async run(input: unknown) {",
      " // validate input",
      " // render prompt",
      " // execute llm",
      " // validate output",
      " }",
      "}"
    ]
  }
}
```

---

## 🤖 Integração com Antigravity

### 🧠 Papel do Antigravity

- Interpretar `.ai/`
- Executar tarefas automaticamente
- Gerar código alinhado com padrões
- Evoluir o projeto com consistência
- Respeitar contratos e políticas do runtime

### 🔁 Fluxo de operação

1. Lê `.ai/context/`
2. Aplica `.ai/rules/`
3. Executa `.ai/tasks/`
4. Consulta `agents/`
5. Respeita schemas e contratos
6. Gera ou modifica código
7. Atualiza documentação e evals quando necessário

### 📌 Requisitos para funcionamento ideal

- Markdown estruturado
- Arquivos previsíveis
- Contexto centralizado
- Tarefas bem definidas
- Contratos explícitos
- Convenções de validação bem documentadas

---

## 🔗 Integração Código + Documentação

```ts
const prompt = load('agents/sales-agent/prompt.md');
const inputSchema = loadModule('agents/sales-agent/input.schema.ts');
const outputSchema = loadModule('agents/sales-agent/output.schema.ts');
```

### Regra prática

Documentação sem contrato vira ambiguidade. Contrato sem documentação vira código opaco. A arquitetura ideal mantém os dois sincronizados.

---

## 📚 Estrutura de Documentação

```text
docs/
│
├── 00-overview/
├── 01-product/
├── 02-architecture/
├── 03-agents/
├── 04-backend/
├── 05-frontend/
├── 06-dev/
├── 07-operations/
├── 08-roadmap/
└── 09-ai-knowledge/
```

### Recomendações adicionais

- `02-architecture/` -> ADRs, decisões e contratos globais
- `03-agents/` -> catálogo de agentes e responsabilidades
- `07-operations/` -> tracing, incidentes, fallback e observabilidade
- `09-ai-knowledge/` -> guias de prompting, limites, políticas e padrões internos

---

## 🚀 Boas Práticas

### ✅ Fazer

- Separar comportamento de execução
- Padronizar Markdown
- Versionar decisões (ADR)
- Criar exemplos reais
- Validar entrada e saída com schema
- Definir contratos de ferramentas
- Registrar tracing e métricas
- Criar evals para cada agente relevante
- Manter `.ai/` atualizado

### ❌ Evitar

- Hardcode de prompt em `.ts`
- Misturar regras com código
- Confiar na saída bruta do modelo
- Permitir tool call fora da whitelist
- Colocar regra crítica apenas em prompt
- Documentação inconsistente
- Contexto espalhado
- Mudança de prompt sem avaliação de regressão

---

## 🧠 Insight Arquitetural

Essa abordagem cria um sistema:

- IA-first
- autoexplicativo
- altamente escalável
- auditável
- robusto em runtime

Onde:

- Humanos entendem rapidamente
- IDEs assistem com precisão
- Agentes operam com consistência
- A aplicação mantém controle real sobre o que pode ou não acontecer

---

## 📌 Conclusão

A combinação de:

- Agentes bem definidos
- Documentação estruturada
- Execução desacoplada
- Contratos tipados
- Governança de ferramentas
- Observabilidade
- Evals automatizados
- Integração com VSCode e Antigravity

resulta em uma arquitetura moderna, preparada para o futuro do desenvolvimento assistido por IA e significativamente mais robusta para uso em produção.
