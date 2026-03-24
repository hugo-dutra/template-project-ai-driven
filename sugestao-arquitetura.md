# 🧠 Arquitetura de Projeto com Agentes de IA

**Node.js (Backend) + React (Frontend) + TypeScript + VSCode + Antigravity**

## 🎯 Objetivo

Definir uma arquitetura moderna e escalável para desenvolvimento de sistemas baseados em agentes de IA, garantindo:

- Separação clara entre comportamento e execução
- Colaboração eficiente entre humanos, agentes de IA e IDEs inteligentes
- Padronização para manutenção e evolução contínua
- Integração nativa com VSCode e Antigravity

## 🧠 Princípios Fundamentais

### 1. Separação de responsabilidades

| Camada | Responsabilidade |
|---|---|
| `.md` | Regras, contexto, comportamento (IA + humano) |
| `.ts` | Execução, integração e orquestração |
| `.ai/` | Contexto e instruções para IDEs |

### 2. Sistema autoexplicativo

O projeto deve ser compreensível sem dependência de conhecimento externo:

- Documentação estruturada
- Padrões consistentes
- Contexto acessível para IA

### 3. IDE como agente ativo

- VSCode -> copiloto assistivo
- Antigravity -> executor inteligente de tarefas

## 📁 Estrutura Geral do Projeto

```text
project-root/
│
├── apps/
│   ├── backend/
│   └── frontend/
│
├── packages/
├── agents/
├── docs/
├── .ai/
├── .vscode/
├── scripts/
├── package.json
└── README.md
```

## 🤖 Estrutura de Agentes

```text
agents/
│
├── sales-agent/
│   ├── agent.ts
│   ├── prompt.md
│   ├── context.md
│   ├── tools.json
│   ├── README.md
│   └── examples.md
│
├── support-agent/
│
└── shared/
```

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

## Examples
Casos de uso reais
```

## ⚙ Responsabilidades dos `.ts`

- Carregar `.md`
- Executar chamadas ao LLM
- Controlar fluxo do agente
- Executar ferramentas
- Integrar com backend

```ts
export class Agent {
  async run(input: string) {
    const prompt = load('prompt.md');
    const context = load('context.md');
    const response = await llm.generate({
      prompt,
      context,
      input,
    });
    return response;
  }
}
```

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

### 📂 `.ai/context/`

Resumo do sistema:

- Stack
- Objetivo
- Arquitetura

### 📂 `.ai/tasks/`

Tarefas executáveis pela IDE (principalmente Antigravity):

```md
# Task: Create Feature
## Objective
Criar nova funcionalidade

## Steps
1. Criar módulo backend
2. Criar agente
3. Atualizar docs
4. Criar endpoint

## Rules
- Usar TypeScript
- Separar .md e .ts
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
```

### 📂 `.ai/memory/`

Registro de decisões:

```md
# Decisions
## 2026-03-23
- Arquitetura baseada em agentes
```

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
      " async run(input: string) {",
      " // TODO",
      " }",
      "}"
    ]
  }
}
```

## 🤖 Integração com Antigravity

### 🧠 Papel do Antigravity

- Interpretar `.ai/`
- Executar tarefas automaticamente
- Gerar código alinhado com padrões
- Evoluir o projeto com consistência

### 🔁 Fluxo de operação

1. Lê `.ai/context/`
2. Aplica `.ai/rules/`
3. Executa `.ai/tasks/`
4. Consulta `agents/`
5. Gera/modifica código

### 📌 Requisitos para funcionamento ideal

- Markdown estruturado
- Arquivos previsíveis
- Contexto centralizado
- Tarefas bem definidas

## 🔗 Integração Código + Documentação

```ts
const prompt = load('agents/sales-agent/prompt.md');
```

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

## 🚀 Boas Práticas

### ✅ Fazer

- Separar comportamento de execução
- Padronizar Markdown
- Versionar decisões (ADR)
- Criar exemplos reais
- Manter `.ai/` atualizado

### ❌ Evitar

- Hardcode de prompt em `.ts`
- Misturar regras com código
- Documentação inconsistente
- Contexto espalhado

## 🧠 Insight Arquitetural

Essa abordagem cria um sistema:

- IA-first
- autoexplicativo
- altamente escalável

Onde:

- Humanos entendem rapidamente
- IDEs assistem com precisão
- Agentes operam com consistência

## 📌 Conclusão

A combinação de:

- Agentes bem definidos
- Documentação estruturada
- Execução desacoplada
- Integração com VSCode e Antigravity

resulta em uma arquitetura moderna, preparada para o futuro do desenvolvimento assistido por IA.
