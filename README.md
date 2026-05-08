# Painel de redes — XV CONINTER

Painel pessoal para gerenciar os 17 posts de maio de 2026 da rede @coninteroficial.

## Como rodar localmente

```bash
npm install
npm run dev
```

O painel abre em http://localhost:5173

## Como publicar no Vercel

1. Crie uma conta em vercel.com (pode usar login do GitHub)
2. Clique em "Add New" → "Project"
3. Importe este repositório (ou faça upload da pasta)
4. Vercel detecta automaticamente o Vite e configura tudo
5. Clique em "Deploy"

Em ~2 minutos você tem uma URL fixa tipo https://coninter-painel.vercel.app

## Estrutura

- `src/App.jsx` — todo o painel (componente principal)
- `src/main.jsx` — entrada do React
- `index.html` — HTML base
- `package.json` — dependências
- `vite.config.js` — configuração do Vite

## Dados

Checklists e status dos posts ficam salvos no localStorage do navegador. Cada dispositivo tem seus próprios dados.
