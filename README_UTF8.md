# Patch UTF-8 (tema rosa + nomes corretos)
Este patch força a decodificação **UTF-8** para acabar com textos quebrados tipo `SÃ©rum`, `DuraÃ§Ã£o` e emojis `ðŸ…`.

## O que foi feito
- `index.html` agora tem `<meta charset="utf-8">` no topo **e** `http-equiv` como reforço, e o `<script>` traz `charset="utf-8"`.
- `styles.css` começa com `@charset "UTF-8";` e inclui fontes de emoji (`Segoe UI Emoji`, `Noto Color Emoji`). 
- `scripts.js` contém nomes com acentos já em UTF-8.

## Dica VS Code (Windows)
Se você editou arquivos com outra codificação (ANSI/Windows-1252):
1. Abra o arquivo
2. Clique na codificação (barra de status, canto direito) → **Reabrir com Codificação** → **UTF-8**
3. Depois: **Salvar com Codificação** → **UTF-8**

## Como aplicar
```bash
git checkout -b fix/utf8
# extraia o conteúdo deste patch dentro da pasta frontend/ do seu projeto (apenas sobrescreva os 3 arquivos)
cd frontend
npm run dev
```

Aplicado em: 2025-09-15T03:52:27
