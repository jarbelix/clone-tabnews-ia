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

## Comandos

```bash
npm install    # instalar dependências
npm run dev    # servidor de desenvolvimento
npm run build  # build de produção
npm start      # servir build de produção
npm test       # build + testes com Vitest (sobe e desliga o servidor)
npm run lint   # verificar o código com ESLint
npm run format # formatar o código com Prettier
```

## Convenções

- Código, comentários, README e CHANGELOG em **português (pt-BR)**.
- Manter o padrão de CSS Modules por rota.
- Registrar alterações relevantes no `CHANGELOG.md`.
