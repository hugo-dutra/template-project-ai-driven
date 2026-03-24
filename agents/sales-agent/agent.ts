import { load } from '../../utils/load';

export class SalesAgent {
  async run(input: string) {
    const prompt = load('agents/sales-agent/prompt.md');
    const context = load('agents/sales-agent/context.md');
    // Exemplo de chamada ao LLM
    // const response = await llm.generate({ prompt, context, input });
    // return response;
    return `Simulação de execução do agente de vendas com input: ${input}`;
  }
}
