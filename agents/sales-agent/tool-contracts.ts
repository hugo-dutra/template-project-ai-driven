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
