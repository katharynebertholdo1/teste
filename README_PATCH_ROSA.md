# Patch Rosa — Loja de Beleza (tema anterior + nomes corrigidos)

Este patch **não apaga nada**. Ele sobrepõe apenas os arquivos dentro de `frontend/`:
- `styles.css` agora usa **paleta rosa** (tema anterior).
- `scripts.js` traz **nomes de produtos corrigidos** (pontuação e gramática).
- `index.html` permanece compatível (sem mexer no restante do projeto).
- `vite.config.js` opcional (proxy de /api).

## Como aplicar
```bash
git checkout -b fix/tema-rosa-e-produtos
# extraia o conteúdo deste patch dentro da pasta frontend/ do seu projeto
cd frontend
npm install
npm run dev
```

## Lista de nomes ajustados
- Sérum de Vitamina C 15%
- Hidratante Hyaluron Boost
- Batom Matte de Longa Duração
- Máscara de Cílios Volume+
- Óleo Capilar Nutritivo
- Gel de Limpeza Suave
- Protetor Solar FPS 50
- Base Líquida Glow

Aplicado em: 2025-09-15T03:46:24
