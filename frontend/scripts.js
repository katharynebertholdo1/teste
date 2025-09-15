// ---------- Utilidades ----------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const money = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const store = {
  get: (k, fallback) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fallback; } catch { return fallback; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  del: (k) => localStorage.removeItem(k)
};
function toast(msg){ const el=$('#toast'); el.textContent = msg; el.classList.add('show'); setTimeout(()=>el.classList.remove('show'), 2200); }

// ---------- Catálogo inicial ----------
const DEFAULT_PRODUCTS = [
  { id: 'sk-01', name: 'Sérum de Vitamina C 15%', price: 89.9, rating: 4.8, category: 'Skincare', emoji: '🍊', impact: { kwh: 0.8, co2: 0.32, trees: 0.02 } },
  { id: 'sk-02', name: 'Hidratante Hyaluron Boost', price: 74.5, rating: 4.7, category: 'Skincare', emoji: '💧', impact: { kwh: 0.6, co2: 0.24, trees: 0.015 } },
  { id: 'mk-01', name: 'Batom Matte de Longa Duração', price: 49.0, rating: 4.6, category: 'Maquiagem', emoji: '💄', impact: { kwh: 0.4, co2: 0.16, trees: 0.011 } },
  { id: 'mk-02', name: 'Máscara de Cílios Volume+', price: 59.9, rating: 4.5, category: 'Maquiagem', emoji: '👁️', impact: { kwh: 0.5, co2: 0.20, trees: 0.013 } },
  { id: 'hr-01', name: 'Óleo Capilar Nutritivo', price: 64.9, rating: 4.7, category: 'Cabelos', emoji: '🫧', impact: { kwh: 0.5, co2: 0.19, trees: 0.013 } },
  { id: 'sk-03', name: 'Gel de Limpeza Suave', price: 42.0, rating: 4.4, category: 'Skincare', emoji: '🫧', impact: { kwh: 0.3, co2: 0.12, trees: 0.009 } },
  { id: 'bf-01', name: 'Protetor Solar FPS 50', price: 79.9, rating: 4.8, category: 'Skincare', emoji: '🧴', impact: { kwh: 0.7, co2: 0.28, trees: 0.018 } },
  { id: 'mk-03', name: 'Base Líquida Glow', price: 89.5, rating: 4.5, category: 'Maquiagem', emoji: '✨', impact: { kwh: 0.6, co2: 0.24, trees: 0.015 } }
];
const KEY_PRODUCTS = 'beauty_products_v1';
const KEY_CART = 'beauty_cart_v1';
const KEY_COUPON = 'beauty_coupon_v1';

let PRODUCTS = store.get(KEY_PRODUCTS, DEFAULT_PRODUCTS);
let CART = store.get(KEY_CART, []); // {id, qty}
let COUPON = store.get(KEY_COUPON, null);

// ---------- Renderização de produtos ----------
const grid = $('#productGrid');
function renderProducts(){
  const q = $('#search').value.trim().toLowerCase();
  const sort = $('#sort').value;
  let items = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  if(sort === 'price-asc') items.sort((a,b)=>a.price-b.price);
  if(sort === 'price-desc') items.sort((a,b)=>b.price-a.price);
  if(sort === 'rating-desc') items.sort((a,b)=>b.rating-a.rating);
  grid.innerHTML = items.map(p => `
    <article class="card">
      <div class="thumb">${p.emoji}</div>
      <div class="body">
        <div class="title">${p.name}</div>
        <div class="muted">${p.category}</div>
        <div class="row">
          <div class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))} <span class="muted">${p.rating.toFixed(1)}</span></div>
          <div class="price">${money(p.price)}</div>
        </div>
        <button class="btn primary" data-add="${p.id}">Adicionar</button>
        <div class="tiny muted">Impacto estimado por unidade: ${p.impact.kwh.toFixed(2)} kWh, ${p.impact.co2.toFixed(2)} kg CO₂, ${p.impact.trees.toFixed(2)} árvores</div>
      </div>
    </article>
  `).join('');
}

// ---------- Carrinho ----------
const drawer = $('#drawer');
function openCart(){ drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); }
function closeCart(){ drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }

function addToCart(id){
  const i = CART.findIndex(x=>x.id===id);
  if(i>-1){ CART[i].qty = clamp(CART[i].qty+1, 1, 99); }
  else { CART.push({ id, qty: 1 }); }
  persist();
  renderCart();
  toast('Adicionado ao carrinho');
}

function changeQty(id, delta){
  const item = CART.find(x=>x.id===id); if(!item) return;
  item.qty = clamp(item.qty + delta, 0, 99);
  if(item.qty === 0){ CART = CART.filter(x=>x.id!==id); }
  persist();
  renderCart();
}

function removeItem(id){ CART = CART.filter(x=>x.id!==id); persist(); renderCart(); }

function cartTotals(){
  const items = CART.map(ci => ({ ...PRODUCTS.find(p=>p.id===ci.id), qty: ci.qty }));
  const subtotal = items.reduce((s, it)=> s + it.price*it.qty, 0);
  const discount = calcDiscount(subtotal);
  const total = Math.max(0, subtotal - discount);
  const kwh = items.reduce((s,it)=> s + it.impact.kwh*it.qty, 0);
  const co2 = items.reduce((s,it)=> s + it.impact.co2*it.qty, 0);
  const trees = items.reduce((s,it)=> s + it.impact.trees*it.qty, 0);
  return { items, subtotal, discount, total, impact: {kwh, co2, trees} };
}

function renderCart(){
  const { items, subtotal, discount, total, impact } = cartTotals();
  $('#cartList').innerHTML = items.length ? items.map(it => `
    <div class="item">
      <div class="thumb" style="font-size:26px;">${it.emoji}</div>
      <div>
        <div class="title">${it.name}</div>
        <div class="muted tiny">${money(it.price)} • ${it.category}</div>
        <div class="qty" style="margin-top:6px;">
          <button class="btn" data-dec="${it.id}">−</button>
          <div>${it.qty}</div>
          <button class="btn" data-inc="${it.id}">+</button>
        </div>
      </div>
      <div class="row" style="align-self:start;">
        <strong>${money(it.price*it.qty)}</strong>
        <button class="btn" data-del="${it.id}" title="Remover">🗑️</button>
      </div>
    </div>
  `).join('') : '<div class="muted">Seu carrinho está vazio.</div>';

  $('#subtotal').textContent = money(subtotal);
  $('#discount').textContent = `– ${money(discount)}`;
  $('#total').textContent = money(total);
  $('#cartCount').textContent = CART.reduce((s,it)=>s+it.qty, 0);

  // Atualiza impacto
  $('#kwh').textContent = impact.kwh.toFixed(2);
  $('#co2').textContent = impact.co2.toFixed(2);
  $('#trees').textContent = impact.trees.toFixed(2);
}

function persist(){ store.set(KEY_CART, CART); store.set(KEY_COUPON, COUPON); }

// ---------- Cupom ----------
function calcDiscount(subtotal){
  if(!COUPON) return 0;
  if(['BELEZA10','ALUNO10'].includes(COUPON)) return subtotal * 0.10;
  return 0;
}

// ---------- Export ----------
function exportOrder(){
  const payload = { when: new Date().toISOString(), ...cartTotals(), coupon: COUPON };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `pedido-beleza-${Date.now()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
}

// ---------- Tema ----------
function toggleTheme(){
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  document.documentElement.setAttribute('data-theme', isLight ? 'dark' : 'light');
  toast(isLight ? 'Tema escuro' : 'Tema claro');
}

// ---------- Eventos ----------
document.addEventListener('click', (e)=>{
  const add = e.target.closest('[data-add]');
  const inc = e.target.closest('[data-inc]');
  const dec = e.target.closest('[data-dec]');
  const del = e.target.closest('[data-del]');
  if(add){ addToCart(add.getAttribute('data-add')); }
  if(inc){ changeQty(inc.getAttribute('data-inc'), +1); }
  if(dec){ changeQty(dec.getAttribute('data-dec'), -1); }
  if(del){ removeItem(del.getAttribute('data-del')); }
  if(e.target.id === 'cartBtn'){ openCart(); }
  if(e.target.id === 'closeCart'){ closeCart(); }
  if(e.target.id === 'applyCoupon'){
    const c = $('#coupon').value.trim().toUpperCase();
    COUPON = c || null; persist(); renderCart(); toast(COUPON ? `Cupom ${COUPON} aplicado` : 'Cupom limpo');
  }
  if(e.target.id === 'checkout'){
    const { total } = cartTotals();
    toast(total > 0 ? 'Pedido confirmado (simulado)!' : 'Carrinho vazio.');
  }
  if(e.target.id === 'exportBtn'){ exportOrder(); }
  if(e.target.id === 'theme'){ toggleTheme(); }
});

$('#search').addEventListener('input', renderProducts);
$('#sort').addEventListener('change', renderProducts);

// ---------- Boot ----------
(function init(){
  document.documentElement.setAttribute('data-theme', 'dark');
  document.getElementById('year').textContent = new Date().getFullYear();
  renderProducts();
  renderCart();
})();
