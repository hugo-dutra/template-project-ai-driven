import { SalesAgentInputSchema } from './input.schema';
import { SalesAgentOutputSchema } from './output.schema';
import { salesAgentToolContracts } from './tool-contracts';

export class Agent {
  async run(rawInput: unknown) {
    const input = SalesAgentInputSchema.parse(rawInput);
    const prompt = load('prompt.md');
    const context = load('context.md');
    const policies = load('policies.md');
    // Chamada ao LLM e execução de ferramentas (mock)
    const llmResponse = await llm.generate({ prompt, context, policies, input });
    const safeResponse = await validateAndExecuteToolCalls(llmResponse, salesAgentToolContracts);
    const output = SalesAgentOutputSchema.parse(safeResponse);
    return output;
  }
}
