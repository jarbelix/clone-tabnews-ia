import { expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

test('a home retorna 200 e mostra "Em Construção"', async () => {
  const resposta = await fetch(`${urlBase}/`);

  expect(resposta.status).toBe(200);
  expect(await resposta.text()).toContain("Em Construção");
});

test.each([
  ["/nomes", "Nomes"],
  ["/hackeado", "HACKEADO"],
])("a página %s retorna 200 e mostra seu conteúdo", async (rota, texto) => {
  const resposta = await fetch(`${urlBase}${rota}`);

  expect(resposta.status).toBe(200);
  expect(await resposta.text()).toContain(texto);
});

test("um endereço que não existe retorna 404", async () => {
  const resposta = await fetch(`${urlBase}/endereco-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
