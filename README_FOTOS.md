# Patch — Fotos reais nos cards (assets + fallback)

Este patch troca os emojis por **fotos reais** nos cards e no carrinho.
- Suporta **imagens locais** em `frontend/assets/ID.jpg` (recomendado).
- Traz **fallback automático** via `https://picsum.photos/seed/...` caso a imagem local não exista (somente para desenvolvimento).

## Como aplicar
1. Crie uma branch:
   ```bash
   git checkout -b feat/fotos-reais
   ```
2. Extraia este patch dentro da pasta `frontend/` do projeto e aceite sobrescrever `index.html`, `styles.css` e `scripts.js`.
3. Coloque suas fotos reais dentro de `frontend/assets/` com os nomes listados no arquivo `assets/README.txt`.
4. Rode o projeto:
   ```bash
   cd frontend
   npm run dev
   ```

## Alterar o caminho/URL das imagens
No `scripts.js`, cada produto tem o campo `image`. Se você preferir apontar para CDN:
```js
{ id: 'sk-01', name: '...', image: 'https://cdn.sua-marca.com/serum-15.jpg', ... }
```
Se `image` estiver vazio, o código tenta `assets/<id>.jpg`; se falhar, usa o fallback `picsum.photos`.

Aplicado em: 2025-09-15T03:58:12
