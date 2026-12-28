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

API:

- `GET /api/v1/status` — data e hora atual (UTC) e, do banco de dados, a versão,
  o máximo de conexões e as conexões abertas. Responde 503 se o banco estiver
  fora do ar.

Os links para `/nomes` e `/hackeado` ficam no rodapé da página inicial.

## Banco de dados local

Postgres 19.0 rodando no Docker, configurado no `compose.yaml`. As credenciais
ficam no `.env.development`, que é versionado por servir apenas ao banco local.
Não coloque nele segredos de outros ambientes.

```bash
npm run db:up    # sobe o banco e espera ficar pronto
npm run db:down  # remove o container (os dados permanecem no volume)
```

Usuário, senha e nome do banco só são aplicados na primeira subida, quando o
volume é criado.

Nos ambientes hospedados, defina a `DATABASE_URL`. Quando ela existe, tem
prioridade sobre as variáveis `POSTGRES_*`, e a conexão usa SSL com verificação
do certificado, a menos que a URL traga outro `sslmode`.

## Testes

```bash
npm test
```

Sobe o banco de dados local (requer Docker), faz o build de produção, sobe o
servidor em uma porta livre, roda os testes com Vitest e desliga o servidor no
final. O banco continua rodando.
