// ── READ CART FROM localStorage (written by vegetable.js) ─────────
let cart = JSON.parse(localStorage.getItem('onlineStoreCart') || '[]');

// ── RENDER ────────────────────────────────────────────────────────
function render() {
  const list      = document.getElementById('cartList');
  const emptyEl   = document.getElementById('emptyState');
  const summaryEl = document.getElementById('summaryBox');
  const badge     = document.getElementById('cartBadge');

  list.innerHTML = '';

  if (cart.length === 0) {
    emptyEl.style.display  = 'flex';
    summaryEl.style.display = 'none';
    badge.textContent = '0';
    return;
  }

  emptyEl.style.display  = 'none';
  summaryEl.style.display = 'block';

  let total    = 0;
  let totalQty = 0;

  cart.forEach(item => {
    total    += item.price * item.qty;
    totalQty += item.qty;

    const card = document.createElement('div');
    card.className = 'cart-item';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/70'">
      <div class="item-details">
        <div class="name">${item.name}</div>
        <div class="unit">${item.unit}</div>
        <div class="price">₹${(item.price * item.qty).toFixed(2)}/-</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}', +1)">+</button>
      </div>
      <button class="remove-btn" onclick="removeItem('${item.id}')" title="Remove">🗑</button>
    `;
    list.appendChild(card);
  });

  document.getElementById('subtotal').textContent  = `₹${total.toFixed(2)}`;
  document.getElementById('totalPrice').textContent = `₹${total.toFixed(2)}`;
  badge.textContent = totalQty;

  saveCart();
}

// ── ACTIONS ───────────────────────────────────────────────────────
function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeItem(id);
  else render();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  render();
  showToast('Item removed from cart');
}

function saveCart() {
  localStorage.setItem('onlineStoreCart', JSON.stringify(cart));
}

function checkout() {
  showToast('🎉 Order placed! Thank you for shopping.');
  setTimeout(() => { cart = []; render(); }, 1800);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ── INIT ──────────────────────────────────────────────────────────
render();
