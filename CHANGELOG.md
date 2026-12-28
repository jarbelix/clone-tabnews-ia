# Changelog

Todas as alterações relevantes deste projeto são registradas neste arquivo.

## [Não publicado]

### Adicionado

- ESLint configurado conforme a documentação oficial do Next.js 16:
  `eslint.config.mjs` (flat config) com `eslint-config-next/core-web-vitals`
  e `eslint-config-next/typescript`, e script `npm run lint` (`eslint .`).
- Plugin do Vitest no ESLint (`@vitest/eslint-plugin` 1.6.27, a última versão
  compatível com o TypeScript 5), com as regras
  recomendadas aplicadas aos arquivos `tests/**/*.test.ts`.
- Prettier configurado (`.prettierrc.json` com as opções padrão e
  `.prettierignore`), com os scripts `npm run format` e `npm run format:check`.
  O `eslint-config-prettier` desativa as regras do ESLint que conflitam com o
  Prettier.
- Hook de pre-commit com Husky 9 e lint-staged 16: o `npm install` instala o
  hook (script `prepare`), e a cada commit os arquivos em stage passam pelo
  `eslint --fix` + `prettier --write` (JS/TS) ou só pelo `prettier --write`
  (demais arquivos), conforme o `.lintstagedrc.json`. Erros de lint bloqueiam
  o commit; correções automáticas entram no próprio commit.
- Workflow do GitHub Actions (`.github/workflows/linting.yaml`) que roda, em
  todo pull request, o ESLint (`npm run lint`) e a verificação do Prettier
  (`npm run format:check`) em jobs paralelos, com `actions/checkout@v7` e
  `actions/setup-node@v7` (Node LTS e cache do npm).
- Vitest configurado com o comando `npm test`: faz o build de produção, sobe o
  servidor em uma porta livre, verifica que a home retorna 200 com "Em
  Construção" e que um endereço inexistente retorna 404, e desliga o servidor.
- Workflow do GitHub Actions (`.github/workflows/testes.yaml`) que roda o
  `npm test` em todo pull request.
- Banco de dados local com Postgres 19.0 no Docker (`compose.yaml`), com
  credenciais no `.env.development` (versionado, só para uso local) e os scripts
  `npm run db:up` e `npm run db:down`.
- Rota `GET /api/v1/status`, que retorna a data e hora atual e, do banco de
  dados, a versão, o máximo de conexões e as conexões abertas (503 se o banco
  estiver fora do ar). O acesso ao banco usa a biblioteca `pg`.
- Suporte à `DATABASE_URL`, que tem prioridade sobre as credenciais separadas e
  conecta com SSL, verificando o certificado do servidor.
- Testes E2E de `/api/v1/status`, `/nomes` e `/hackeado`, e a regra no
  `AGENTS.md` de que toda rota precisa de um. O `npm test` agora também sobe o
  banco de dados local.

### Alterado

- Código, CSS e README formatados com o Prettier (apenas espaçamento e quebras
  de linha, sem mudança de comportamento).
- Página inicial: o total de conteúdos do TabNews agora é carregado por um
  componente assíncrono isolado em um `<Suspense>`, permitindo que título,
  texto, link e rodapé apareçam de imediato enquanto o número chega em
  streaming (com fallback de carregamento).

### Corrigido

- `next.config.ts`: adicionado `allowedDevOrigins` com o IP da rede local. Sem
  isso, o Next 16 bloqueava recursos de dev cross-origin ao acessar o servidor
  por `http://192.168.15.10:3000`, impedindo a hidratação dos componentes
  cliente (o confete da página inicial não aparecia).

### Segurança

- Next.js atualizado de 16.2.12 para 16.5.3 (e `eslint-config-next` junto), o
  que corrige as falhas conhecidas apontadas pelo `npm audit`, incluindo uma
  crítica de execução remota de código.

### Desempenho

- `Confete`: atualizações de `resize` sem mudança real de tamanho deixam de
  disparar re-renders (o estado anterior é reaproveitado).
- `Hackeado`: estados independentes (digitação do terminal, barra de progresso
  e contador) foram extraídos em componentes próprios, então a digitação — que
  atualiza a cada 18 ms — não re-renderiza mais a página inteira; a chuva do
  canvas também virou um componente sem estado React.
- `Hackeado`: largura/altura do canvas e o total de caracteres passam a ser
  cacheados fora do laço de animação, que roda a cada frame; `forEach` com
  closure foi trocado por um `for` simples, e a fonte do contexto 2D passou a
  ser definida só ao redimensionar.
- `Hackeado` (CSS): a pulsação do vignette anima `opacity` em vez de
  `box-shadow`, e a barra de progresso cresce com `transform: scaleX()` em vez
  de `width` — evita repaint/layout da tela inteira a cada frame.
- Página inicial: a linha do total reserva altura enquanto o valor chega por
  streaming, reduzindo layout shift.

## [0.2.0] - 2026-12-04

### Adicionado

- Página inicial "Em Construção" no lugar do índice de páginas, com:
  - animação de confete ao carregar, usando a biblioteca `react-confetti`;
  - total de conteúdos publicados no TabNews, lido da API pública a cada
    acesso (sem cache), com fallback em caso de falha;
  - link para o site oficial do TabNews.
- Componente cliente `Confete` para disparar a animação no navegador.

### Alterado

- Links para `/nomes` e `/hackeado` movidos para o rodapé minimalista da
  página inicial.
- Metadados do layout e `README.md` atualizados.

## [0.1.0] - 2026-11-30

### Adicionado

- Estrutura do projeto com Next.js 16.2.12 (App Router + TypeScript).
- Página inicial (`/`) com links para as páginas disponíveis.
- Rota `/nomes` migrada de `nomes.html`, com estilos em CSS Module.
- Rota `/hackeado` migrada de `hackeado.html`, incluindo:
  - chuva de caracteres no canvas;
  - terminal com efeito de digitação;
  - barra de progresso animada;
  - contador regressivo.
- Redirecionamentos permanentes de `/index.html`, `/nomes.html` e `/hackeado.html` para as novas rotas.
- Arquivos de configuração (`package.json`, `tsconfig.json`, `next.config.ts`) e `.gitignore`.

### Alterado

- `README.md` atualizado com instruções de execução e rotas disponíveis.

### Removido

- `nomes.html` e `hackeado.html`, substituídos pelas rotas do Next.js.
