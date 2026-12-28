import { Client } from "pg";
import { expect, inject, test } from "vitest";

const urlStatus = `${inject("urlBase")}/api/v1/status`;

function criarCliente() {
  return new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
}

test("GET /api/v1/status retorna a data atual e os dados do banco", async () => {
  const antes = Date.now();
  const resposta = await fetch(urlStatus);
  const depois = Date.now();

  expect(resposta.status).toBe(200);

  const corpo = await resposta.json();

  expect(corpo).toEqual({
    atualizado_em: expect.any(String),
    dependencias: {
      banco_de_dados: {
        versao: "19.0",
        maximo_de_conexoes: 100,
        conexoes_abertas: expect.any(Number),
      },
    },
  });

  const atualizadoEm = new Date(corpo.atualizado_em);
  expect(atualizadoEm.toISOString()).toBe(corpo.atualizado_em);
  expect(atualizadoEm.getTime()).toBeGreaterThanOrEqual(antes);
  expect(atualizadoEm.getTime()).toBeLessThanOrEqual(depois);
});

test("GET /api/v1/status conta as conexões abertas de verdade", async () => {
  const clientes = [criarCliente(), criarCliente(), criarCliente()];

  try {
    await Promise.all(clientes.map((cliente) => cliente.connect()));

    const resposta = await fetch(urlStatus);
    const corpo = await resposta.json();

    // As três abertas aqui mais a do próprio servidor, no mínimo.
    expect(
      corpo.dependencias.banco_de_dados.conexoes_abertas,
    ).toBeGreaterThanOrEqual(clientes.length + 1);
  } finally {
    await Promise.all(clientes.map((cliente) => cliente.end()));
  }
});

test("GET /api/v1/status responde", async () => {
  await fetch(urlStatus);
});
