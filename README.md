# clone-tabnews-ia

Implementação do https://tabnews.com.br para o https://curso.dev utilizando agentes de IA

## Rodando o projeto

```bash
npm install
npm run dev
```

Páginas disponíveis:

- `/` — página "Em Construção", com confete, total de conteúdos do TabNews
  (lido da API pública a cada acesso) e link para o site oficial
- `/nomes` — lista de nomes
- `/hackeado` — página de brincadeira

Os links para `/nomes` e `/hackeado` ficam no rodapé da página inicial.

## Testes

```bash
npm test
```

Faz o build de produção, sobe o servidor em uma porta livre, roda os testes com
Vitest e desliga o servidor no final.
