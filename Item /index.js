// ── ADD TO CART (shared by all category pages) ────────────────────
function addToCart(btn) {
  const item = {
    id:    btn.dataset.id,
    name:  btn.dataset.name,
    price: Number(btn.dataset.price),
    unit:  btn.dataset.unit,
    img:   btn.dataset.img || '',
    qty:   1
  };

  let cart = JSON.parse(localStorage.getItem('onlineStoreCart') || '[]');

  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push(item);
  }

  localStorage.setItem('onlineStoreCart', JSON.stringify(cart));

  // Button feedback
  btn.textContent = '✓ Added';
  btn.style.background = '#007a30';
  setTimeout(() => {
    btn.textContent = 'cart';
    btn.style.background = '#00c853';
  }, 1000);

  // Toast
  showToast(item.name + ' added to cart!');
}

// ── TOAST ─────────────────────────────────────────────────────────
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position:fixed; bottom:30px; left:50%;
      transform:translateX(-50%) translateY(20px);
      background:#111; color:#fff;
      padding:12px 24px; border-radius:30px;
      font-size:14px; font-weight:600;
      opacity:0; pointer-events:none;
      transition:all 0.3s; z-index:999;
      white-space:nowrap; font-family:'Segoe UI',sans-serif;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 2000);
}
