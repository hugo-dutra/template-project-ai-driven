import { z } from 'zod';

export const SalesAgentInputSchema = z.object({
  userId: z.string().min(1),
  message: z.string().min(1),
  locale: z.string().default('pt-BR'),
  channel: z.enum(['web', 'whatsapp', 'api']),
});

export type SalesAgentInput = z.infer<typeof SalesAgentInputSchema>;
