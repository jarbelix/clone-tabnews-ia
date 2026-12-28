# AGENTS.md

Contexto do projeto para agentes de IA (Claude Code e afins).

## O que é este projeto

Implementação do [TabNews](https://tabnews.com.br) — site de notícias/comunidade de
tecnologia — como exercício do [curso.dev](https://curso.dev), usando agentes de IA
para escrever o código.

## Stack

- **Next.js** com **App Router**
- **React**
- **TypeScript**
- **CSS Modules** por página (sem framework de CSS, sem Tailwind)
- **PostgreSQL** acessado com `pg`, por meio de `infra/banco-de-dados.ts`

## Comandos

```bash
npm install    # instalar dependências
npm run dev    # servidor de desenvolvimento
npm run build  # build de produção
npm start      # servir build de produção
npm test       # sobe o banco + build + testes com Vitest (sobe e desliga o servidor)
npm run lint   # verificar o código com ESLint
npm run format # formatar o código com Prettier
npm run db:up  # subir o Postgres local (Docker, credenciais no .env.development)
npm run db:down # derrubar o Postgres local (mantém os dados)
```

## Convenções

- Código, comentários, README e CHANGELOG em **português (pt-BR)**.
- Manter o padrão de CSS Modules por rota.
- Toda rota (página ou API) precisa de um **teste E2E** em `tests/`, que acessa o
  servidor e o banco de dados de verdade, sem mocks.
- Registrar alterações relevantes no `CHANGELOG.md`.
