import { defineConfig } from "vitest/config";

// O `next start` não lê o .env.development; carregado aqui, ele chega ao
// servidor e aos testes, que usam o banco local de verdade.
process.loadEnvFile(".env.development");

// Vazia, impede que os testes usem um banco remoto definido no terminal ou em
// um .env.local.
process.env.DATABASE_URL = "";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    globalSetup: "./tests/servidor.ts",
    testTimeout: 15_000,
  },
});
