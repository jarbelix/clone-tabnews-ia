import { expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

test('a home retorna 200 e mostra "Em Construção"', async () => {
  const resposta = await fetch(`${urlBase}/`);

  expect(resposta.status).toBe(200);
  expect(await resposta.text()).toContain("Em Construção");
});

test("um endereço que não existe retorna 404", async () => {
  const resposta = await fetch(`${urlBase}/endereco-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
