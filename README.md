# Clima

Este é um projeto Next.js para mostrar previsões do tempo.

## Getting Started

1. Instale dependências:
   ```powershell
   cd d:\ProjetosReact\clima
   npm install
   ```
2. Rode em desenvolvimento:
   ```powershell
   npm run dev
   ```

Abra `http://localhost:3000`.

## Deploy no GitHub Pages (export estático)

Este projeto foi preparado para export estático com `next export`.

1. Instale `gh-pages` como devDependency:
   ```powershell
   npm install --save-dev gh-pages
   ```

2. Rode o deploy (script já adicionado):
   ```powershell
   npm run deploy
   ```

O script executa: `npm run build && npm run export && gh-pages -d out`.

Observações:

- `next export` gera site estático. Recursos SSR/ISR do Next não funcionarão no site exportado.
- Se preferir suporte total do Next, use Vercel ou Netlify.

Se quiser, posso adicionar um workflow do GitHub Actions para automatizar o deploy.
