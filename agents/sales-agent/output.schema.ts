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
