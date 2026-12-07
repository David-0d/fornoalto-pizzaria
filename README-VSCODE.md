# Forno Alto Pizzaria

## Como abrir

1. Extraia este arquivo ZIP.
2. Abra a pasta extraída no Visual Studio Code usando **File > Open Folder**.
3. No terminal do VS Code, execute:

```bash
pnpm install
pnpm dev:static
```

Se você usar npm, pode tentar `npm install` e `npm run dev:static`, mas o projeto foi configurado com pnpm.

## Arquivos principais

- `client/src/pages/Home.tsx`: estrutura, textos, cardápio e interações.
- `client/src/index.css`: cores, layout, tipografia e responsividade.
- `client/index.html`: título e metadados da página.
- `public/manus-routes.json`: rotas públicas.
- `package.json`: scripts e dependências.
