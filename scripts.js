
 const catalog = [
    { id:1, name:"Vase en Céramique", cat:"Maison", price:89, emoji:"🏺", badge:"new", stars:5 },
    { id:2, name:"Sac Cuir Naturel", cat:"Mode", price:245, emoji:"👜", badge:null, stars:5 },
    { id:3, name:"Huile Essentielle Rose", cat:"Beauté", price:42, emoji:"🌸", badge:"new", stars:4 },
    { id:4, name:"Collier Doré", cat:"Bijoux", price:128, emoji:"💎", badge:null, stars:5 },
    { id:5, name:"Bougie Artisanale", cat:"Maison", price:38, emoji:"🕯", badge:"sale", oldPrice:55, stars:5 },
    { id:6, name:"Foulard en Soie", cat:"Mode", price:165, oldPrice:210, badge:"sale", emoji:"🧣", stars:4 },
    { id:7, name:"Sérum Éclat", cat:"Beauté", price:78, emoji:"✨", badge:null, stars:5 },
    { id:8, name:"Bague Argent", cat:"Bijoux", price:95, emoji:"💍", badge:"new", stars:5 },
    { id:9, name:"Carafe en Verre", cat:"Maison", price:62, emoji:"🫙", badge:null, stars:4 },
  ];

  let cart = [];
  let wishlist = new Set();
  let currentFilter = "Tout";

  function renderProducts(filter) {
    const grid = document.getElementById('productsGrid');
    const items = filter === 'Tout' ? catalog : catalog.filter(p => p.cat === filter);
    grid.innerHTML = items.map(p => `
      <div class="product-card reveal" id="card-${p.id}">
        <div class="product-img">
          ${p.badge === 'new' ? '<span class="product-badge-new">Nouveau</span>' : ''}
          ${p.badge === 'sale' ? '<span class="product-badge-sale">Promo</span>' : ''}
          <button class="product-wish ${wishlist.has(p.id) ? 'active' : ''}" onclick="toggleWish(event,${p.id})">
            ${wishlist.has(p.id) ? '❤' : '♡'}
          </button>
          <span style="font-size:5rem">${p.emoji}</span>
        </div>
        <div class="product-body">
          <div class="product-cat">${p.cat}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-stars">${'★'.repeat(p.stars)}${'☆'.repeat(5-p.stars)}</div>
          <div class="product-footer">
            <div>
              <span class="product-price">${p.price} €</span>
              ${p.oldPrice ? `<span class="product-price-old">${p.oldPrice} €</span>` : ''}
            </div>
            <button class="add-to-cart" onclick="addToCart(${p.id})">+ Ajouter</button>
          </div>
        </div>
      </div>
    `).join('');

    // re-trigger reveal
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => {
        if (!el.classList.contains('visible')) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight - 60) el.classList.add('visible');
        }
      });
    }, 50);
  }

  function filterProducts(cat, btn) {
    currentFilter = cat;
    if (btn) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    renderProducts(cat);
    document.getElementById('products').scrollIntoView({behavior:'smooth'});
  }

  function addToCart(id) {
    const product = catalog.find(p => p.id === id);
    const existing = cart.find(i => i.id === id);
    if (existing) existing.qty++;
    else cart.push({...product, qty: 1});
    updateCart();
    showToast(`"${product.name}" ajouté au panier !`);

    // anim button
    const btn = document.querySelector(`#card-${id} .add-to-cart`);
    if (btn) {
      btn.textContent = '✓ Ajouté';
      btn.style.background = '#2D5A3D';
      setTimeout(() => {
        btn.textContent = '+ Ajouter';
        btn.style.background = '';
      }, 1500);
    }
  }

  function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCart();
    renderCart();
  }

  function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else { updateCart(); renderCart(); }
  }

  function toggleWish(e, id) {
    e.stopPropagation();
    if (wishlist.has(id)) wishlist.delete(id);
    else wishlist.add(id);
    renderProducts(currentFilter);
  }

  function updateCart() {
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const count = cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cartCount').textContent = count;
    document.getElementById('cartTotal').textContent = total + ' €';
    renderCart();
  }

  function renderCart() {
    const container = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    if (cart.length === 0) {
      container.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🛍</div><p>Votre panier est vide</p></div>`;
      footer.style.display = 'none';
      return;
    }
    footer.style.display = 'block';
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${item.price} €</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
      </div>
    `).join('');
  }

  function toggleCart() {
    const panel = document.getElementById('cartPanel');
    const overlay = document.getElementById('cartOverlay');
    panel.classList.toggle('open');
    overlay.classList.toggle('open');
    document.body.style.overflow = panel.classList.contains('open') ? 'hidden' : '';
  }

  function checkout() {
    showToast('Fonctionnalité de paiement à intégrer !');
    toggleCart();
  }

  function subscribeNewsletter(e) {
    e.preventDefault();
    const email = document.getElementById('emailInput').value;
    showToast(`Merci ! ${email} est bien inscrit.`);
    document.getElementById('emailInput').value = '';
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }

  // Scroll reveal
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Init
  renderProducts('Tout');

  // Re-observe after products render
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }, 100);