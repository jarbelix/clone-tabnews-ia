# Changelog

Todas as alterações relevantes deste projeto são registradas neste arquivo.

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
