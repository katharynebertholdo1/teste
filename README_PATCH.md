# Patch — Loja de Beleza (corrigida, arquivos separados)

Este pacote **não apaga nada** do seu projeto. Ele contém **apenas** arquivos corrigidos para você **sobrepor** aos existentes em `frontend/`.

## O que vem aqui
- `frontend/index.html` — HTML corrigido (estrutura, links corretos para CSS/JS).
- `frontend/styles.css` — estilos separados.
- `frontend/scripts.js` — lógica de catálogo, carrinho, cupons e painel de impacto.
- `frontend/vite.config.js` — opcional: proxy para uma API local em `/api` (caso você use backend).

## Como aplicar sem apagar nada
1. Faça backup ou crie uma branch:
   ```bash
   git checkout -b fix/loja-beleza
   ```
2. Copie a pasta `frontend/` deste patch por cima da sua pasta `frontend/` do projeto **sem excluir arquivos antigos**. Apenas aceite sobrescrever os arquivos com o mesmo nome.
3. Dentro de `frontend/`:
   ```bash
   npm install
   npm run dev
   ```

> Se você não usa API, tudo roda estático abrindo `index.html` no navegador.  
> Se você usa API local (porta 8000), deixe `API_URL = '/api'` no seu código e use o proxy do Vite (`vite.config.js`).

## Observações importantes
- **Tema e identidade**: tudo já está com foco em **loja de beleza**. A seção de sustentabilidade permanece como **benefícios estimados** da produção da marca.
- **Cupons ativos**: `BELEZA10` e `ALUNO10` (10% de desconto).
- **Persistência**: carrinho e cupom ficam em `localStorage` do navegador.
- **Sem dependência externa**: o toast e UI são nativos (sem CDNs), para evitar CORS ou bloqueios.

Aplicado em: 2025-09-15T03:37:22
