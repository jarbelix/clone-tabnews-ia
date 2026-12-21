import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer, type AddressInfo } from "node:net";
import { createRequire } from "node:module";
import type { TestProject } from "vitest/node";

const TEMPO_LIMITE_MS = 30_000;

declare module "vitest" {
  export interface ProvidedContext {
    urlBase: string;
  }
}

async function obterPortaLivre(): Promise<number> {
  const servidor = createServer().listen(0, "127.0.0.1");
  await once(servidor, "listening");
  const { port } = servidor.address() as AddressInfo;
  servidor.close();
  await once(servidor, "close");
  return port;
}

// Sobe o build de produção antes dos testes e o desliga no final, mesmo
// quando algum teste falha. A porta livre evita conflito com o `npm run dev`.
export default async function setup(project: TestProject) {
  const porta = await obterPortaLivre();
  const urlBase = `http://127.0.0.1:${porta}`;

  // Executa o Next direto pelo Node (sem npx/shell) para que o sinal de
  // encerramento chegue ao próprio servidor.
  const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const servidor = spawn(
    process.execPath,
    [next, "start", "--hostname", "127.0.0.1", "--port", String(porta)],
    { stdio: ["ignore", "ignore", "inherit"] },
  );

  const encerrou = () =>
    servidor.exitCode !== null || servidor.signalCode !== null;

  async function desligar() {
    if (encerrou()) return;
    const saida = once(servidor, "exit");
    servidor.kill("SIGTERM");
    const forcar = setTimeout(() => servidor.kill("SIGKILL"), 5_000);
    await saida;
    clearTimeout(forcar);
  }

  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (true) {
    if (encerrou()) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }

    try {
      // Qualquer resposta HTTP indica que o servidor está no ar.
      const resposta = await fetch(`${urlBase}/nomes`, {
        signal: AbortSignal.timeout(2_000),
      });
      await resposta.body?.cancel();
      break;
    } catch {
      if (Date.now() > limite) {
        await desligar();
        throw new Error("O servidor não ficou pronto a tempo.");
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }

  project.provide("urlBase", urlBase);

  return desligar;
}
