const STORAGE_KEYS = {
  PRODUCTS: 'idramig_products_v3',
  CART: 'idramig_cart_v1',
  USERS: 'idramig_users_v1',
  SESSION: 'idramig_session_v1',
  ORDERS: 'idramig_orders_v1'
};

const PRODUCT_IMAGES = {
  drill: 'https://productdata.hilti.com/APQ_HC_f1200/TE_8-22_Combo.jpg',
  hammer: 'https://cebuhomebuilders.com/wp-content/uploads/2019/12/1031680-kendo-steel-claw-hammer-16oz.jpg',
  paint: 'https://diyhardware.ph/cdn/shop/files/3ZG0010-13_1000x.jpg?v=1687400047',
  cord: 'https://filebroker-cdn.lazada.com.ph/kf/Sfab861c9b61b47599a0e06e669da0523B.jpg',
  faucet: 'https://d3pe67tjtcue54.cloudfront.net/media/webp_image/catalog/product/cache/946f69a2b93d5757c500bfaa567f9b9c/9/8/986600000611.webp',
  screws: 'https://media.rs-online.com/f_auto,q_auto/F7976238-01.jpg',
  tape: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Tape_Measure_25%27_Klein_Tools.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
  grinder: 'https://www.bosch-pt.com.ph/ph/en/ocsmedia/362863-54/application-image/1434x828/cordless-angle-grinder-pro-gwx-180-li-06019h91k0.png',
  roller: 'https://down-ph.img.susercontent.com/file/sg-11134201-8262q-mjfaqdem9pmof6',
  gloves: 'https://img.lazcdn.com/g/p/1a6c36467f594fd2d0d2de84733c0ad4.jpg_960x960q80.jpg_.webp',
  wrench: 'https://media.kleintools.io/images/original/klein/68210.jpg',
  breaker: 'https://cebuhomebuilders.com/wp-content/uploads/2020/02/panel-board-plug-in-2p.png'
};

const SEED_PRODUCTS = [
  {
    id: 'p1',
    sku: 'IDR-PWR-001',
    title: '20V Cordless Hammer Drill Kit',
    category: 'Power Tools',
    priceCentavos: 349900,
    stock: 14,
    variants: ['Standard Kit', 'Pro 2-Battery Kit'],
    description: 'Brushless 20V cordless hammer drill with 2-speed gearbox, LED work light, and carrying case for masonry, wood, and steel.',
    image: PRODUCT_IMAGES.drill,
    createdAt: '2026-12-01'
  },
  {
    id: 'p2',
    sku: 'IDR-HND-002',
    title: 'Forged Steel Claw Hammer (16 oz)',
    category: 'Hand Tools',
    priceCentavos: 48500,
    stock: 32,
    variants: ['Fiberglass Handle', 'Hickory Handle'],
    description: 'Drop-forged steel head with anti-vibration ergonomic grip for framing and everyday home repairs.',
    image: PRODUCT_IMAGES.hammer,
    createdAt: '2026-12-03'
  },
  {
    id: 'p3',
    sku: 'IDR-PNT-003',
    title: 'Interior Matte Acrylic Paint & Brush Set',
    category: 'Paint & Supplies',
    priceCentavos: 112000,
    stock: 4,
    variants: ['Pure White', 'Warm Gray', 'Sand Beige'],
    description: 'Low-VOC washable interior acrylic paint supplies and utility brush set with smooth coverage and mildew resistance.',
    image: PRODUCT_IMAGES.paint,
    createdAt: '2026-12-05'
  },
  {
    id: 'p4',
    sku: 'IDR-ELC-004',
    title: 'Heavy-Duty Extension Cord (10m)',
    category: 'Electrical',
    priceCentavos: 69900,
    stock: 0,
    variants: ['10m Orange', '15m Black'],
    description: 'Grounded 3-prong heavy-duty extension cord with weather-resistant jacket and overload protection.',
    image: PRODUCT_IMAGES.cord,
    createdAt: '2026-12-06'
  },
  {
    id: 'p5',
    sku: 'IDR-PLB-005',
    title: 'Stainless Kitchen Sink Faucet',
    category: 'Plumbing',
    priceCentavos: 215000,
    stock: 9,
    variants: ['Brushed Nickel', 'Matte Black'],
    description: 'Single-handle kitchen sink faucet with smooth spout reach and ceramic disc valve for drip-free performance.',
    image: PRODUCT_IMAGES.faucet,
    createdAt: '2026-12-08'
  },
  {
    id: 'p6',
    sku: 'IDR-FST-006',
    title: 'Stainless Steel Wood Screws Pack',
    category: 'Hardware & Fasteners',
    priceCentavos: 54000,
    stock: 3,
    variants: ['Phillips Drive', 'Torx Drive'],
    description: 'Corrosion-resistant stainless steel wood screws for strong timber fastening and home carpentry.',
    image: PRODUCT_IMAGES.screws,
    createdAt: '2026-12-10'
  },
  {
    id: 'p7',
    sku: 'IDR-HND-007',
    title: 'Heavy-Duty Measuring Tape',
    category: 'Hand Tools',
    priceCentavos: 29500,
    stock: 25,
    variants: ['5m Metric/Imperial', '25ft Construction Blade'],
    description: 'Shock-resistant measuring tape with clear high-contrast markings, metal hook, and positive blade lock.',
    image: PRODUCT_IMAGES.tape,
    createdAt: '2026-12-11'
  },
  {
    id: 'p8',
    sku: 'IDR-PWR-008',
    title: 'Cordless Angle Grinder',
    category: 'Power Tools',
    priceCentavos: 189900,
    stock: 11,
    variants: ['Tool Only', 'With Cutting Disc'],
    description: 'High-torque angle grinder with protective wheel guard, side handle, and ergonomic grip for cutting and grinding.',
    image: PRODUCT_IMAGES.grinder,
    createdAt: '2026-12-12'
  },
  {
    id: 'p9',
    sku: 'IDR-PNT-009',
    title: 'Paint Roller Brush Kit with Handle',
    category: 'Paint & Supplies',
    priceCentavos: 36000,
    stock: 18,
    variants: ['7-Inch Frame', '9-Inch Frame'],
    description: 'Smooth low-splatter paint roller cover with cage frame and comfortable grip for walls and ceilings.',
    image: PRODUCT_IMAGES.roller,
    createdAt: '2026-12-13'
  },
  {
    id: 'p10',
    sku: 'IDR-HND-010',
    title: 'Reinforced Work Safety Gloves',
    category: 'Hand Tools',
    priceCentavos: 22000,
    stock: 40,
    variants: ['Medium', 'Large', 'Extra Large'],
    description: 'Grip-coated protective work safety gloves for hardware handling, masonry, and workshop tasks.',
    image: PRODUCT_IMAGES.gloves,
    createdAt: '2026-12-14'
  },
  {
    id: 'p11',
    sku: 'IDR-PLB-011',
    title: 'Adjustable Plumbing Wrench',
    category: 'Plumbing',
    priceCentavos: 41000,
    stock: 16,
    variants: ['8-Inch', '10-Inch', '12-Inch'],
    description: 'Heavy-duty adjustable plumbing wrench with knurled jaw adjustment for pipe fittings and repairs.',
    image: PRODUCT_IMAGES.wrench,
    createdAt: '2026-12-15'
  },
  {
    id: 'p12',
    sku: 'IDR-ELC-012',
    title: '2-Pole Circuit Breaker Panel Box',
    category: 'Electrical',
    priceCentavos: 87500,
    stock: 7,
    variants: ['20A Rated', '30A Rated', '60A Rated'],
    description: 'Residential electrical circuit breaker panel box with plug-in 2-pole protection for branch circuits.',
    image: PRODUCT_IMAGES.breaker,
    createdAt: '2026-12-16'
  }
];

function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return 'h_' + Math.abs(hash).toString(16);
}

const DB = {
  read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  init() {
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
      this.write(STORAGE_KEYS.PRODUCTS, SEED_PRODUCTS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      this.write(STORAGE_KEYS.USERS, [{
        id: 'u_demo',
        name: 'Juan Dela Cruz',
        email: 'demo@idramig.ph',
        phone: '09171234567',
        address: '123 Rizal Ave, Minglanilla, Cebu',
        passwordHash: simpleHash('password123')
      }]);
    }
    if (!localStorage.getItem(STORAGE_KEYS.CART)) {
      this.write(STORAGE_KEYS.CART, []);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
      this.write(STORAGE_KEYS.ORDERS, []);
    }
  }
};

const LOW_STOCK_THRESHOLD = 5;
const TAX_RATE = 0.12;
const SHIPPING_RATES = {
  standard: { label: 'Standard Delivery (3–5 days)', centavos: 15000 },
  express: { label: 'Express Delivery (1–2 days)', centavos: 30000 },
  pickup: { label: 'Store Pickup (Free)', centavos: 0 }
};

function formatPHP(centavos) {
  return '₱' + (centavos / 100).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getStockStatus(stock) {
  if (stock <= 0) return { code: 'OUT_OF_STOCK', label: 'Out of Stock', cls: 'stock-out' };
  if (stock <= LOW_STOCK_THRESHOLD) return { code: 'LOW_STOCK', label: `Low Stock (${stock} left)`, cls: 'stock-low' };
  return { code: 'IN_STOCK', label: `In Stock (${stock})`, cls: 'stock-in' };
}

function computeTotals(cartItems, products, shippingKey = 'standard') {
  let itemCount = 0;
  let subtotalCentavos = 0;

  for (const item of cartItems) {
    const product = products.find(p => p.id === item.productId);
    if (!product) continue;
    itemCount += item.qty;
    subtotalCentavos += product.priceCentavos * item.qty;
  }

  const shippingCentavos = itemCount > 0 ? (SHIPPING_RATES[shippingKey]?.centavos ?? 15000) : 0;
  const taxCentavos = Math.round(subtotalCentavos * TAX_RATE);
  const totalCentavos = subtotalCentavos + shippingCentavos + taxCentavos;

  return { itemCount, subtotalCentavos, taxCentavos, shippingCentavos, totalCentavos };
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[0-9+\-\s]{7,15}$/.test(phone);
}

let isSubmitting = false;

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function getSessionUser() {
  const userId = DB.read(STORAGE_KEYS.SESSION, null);
  if (!userId) return null;
  const users = DB.read(STORAGE_KEYS.USERS, []);
  return users.find(u => u.id === userId) || null;
}

function updateAccountUI() {
  const user = getSessionUser();
  const label = document.getElementById('accountLabel');
  label.textContent = user ? user.name.split(' ')[0] : 'Sign In';
}

function openModal(id) {
  const m = document.getElementById(id);
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
}

function closeModal(id) {
  const m = document.getElementById(id);
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
}

function switchView(viewName) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(`view-${viewName}`).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.view === viewName);
  });

  if (viewName === 'catalog') renderCatalog();
  if (viewName === 'orders') renderOrdersView();
  if (viewName === 'admin') renderAdminView();
}

function populateCategories() {
  const products = DB.read(STORAGE_KEYS.PRODUCTS, []);
  const categories = [...new Set(products.map(p => p.category))].sort();
  const select = document.getElementById('categoryFilter');
  const current = select.value;
  select.innerHTML = '<option value="ALL">All Categories</option>' +
    categories.map(c => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join('');
  if ([...select.options].some(o => o.value === current)) select.value = current;
}

function renderCatalog() {
  populateCategories();
  const products = DB.read(STORAGE_KEYS.PRODUCTS, []);
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  const cat = document.getElementById('categoryFilter').value;
  const stockFilter = document.getElementById('stockFilter').value;
  const sort = document.getElementById('sortSelect').value;

  let filtered = products.filter(p => {
    const matchesQuery = !query ||
      p.title.toLowerCase().includes(query) ||
      p.sku.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);
    const matchesCat = cat === 'ALL' || p.category === cat;
    const status = getStockStatus(p.stock).code;
    const matchesStock = stockFilter === 'ALL' || status === stockFilter;
    return matchesQuery && matchesCat && matchesStock;
  });

  if (sort === 'price_asc') filtered.sort((a, b) => a.priceCentavos - b.priceCentavos);
  if (sort === 'price_desc') filtered.sort((a, b) => b.priceCentavos - a.priceCentavos);
  if (sort === 'name_asc') filtered.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'newest') filtered.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

  const grid = document.getElementById('productGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
      <h3>No matching products</h3>
      <p>Try adjusting your search keywords or filters.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const st = getStockStatus(p.stock);
    const fallbackImg = PRODUCT_IMAGES.hammer;
    return `
      <article class="product-card">
        <div class="product-img-wrap" data-detail-id="${escapeHTML(p.id)}">
          <img src="${escapeHTML(p.image || fallbackImg)}" alt="${escapeHTML(p.title)}" loading="lazy" />
          <span class="stock-badge ${st.cls}">${escapeHTML(st.label)}</span>
        </div>
        <div class="product-body">
          <span class="product-cat">${escapeHTML(p.category)}</span>
          <h3 class="product-title" data-detail-id="${escapeHTML(p.id)}">${escapeHTML(p.title)}</h3>
          <div class="product-price tabular-nums">${formatPHP(p.priceCentavos)}</div>
          <div class="product-actions">
            <button class="btn btn-primary btn-sm" style="flex:1;"
              data-add-id="${escapeHTML(p.id)}" ${p.stock <= 0 ? 'disabled' : ''}>
              ${p.stock <= 0 ? 'Unavailable' : 'Add to Cart'}
            </button>
            <button class="btn btn-secondary btn-sm" data-detail-id="${escapeHTML(p.id)}">View</button>
          </div>
        </div>
      </article>`;
  }).join('');
}

function openProductDetail(productId) {
  const products = DB.read(STORAGE_KEYS.PRODUCTS, []);
  const p = products.find(x => x.id === productId);
  if (!p) return;
  const st = getStockStatus(p.stock);
  const variants = p.variants?.length ? p.variants : ['Standard'];

  document.getElementById('productDetailContent').innerHTML = `
    <div class="detail-grid">
      <img class="detail-img" src="${escapeHTML(p.image || PRODUCT_IMAGES.hammer)}" alt="${escapeHTML(p.title)}" />
      <div>
        <span class="product-cat">${escapeHTML(p.category)}</span>
        <h2 id="detailTitle" style="margin:6px 0;">${escapeHTML(p.title)}</h2>
        <p class="muted" style="margin:0 0 10px;">SKU: <strong>${escapeHTML(p.sku)}</strong></p>
        <div class="product-price tabular-nums" style="font-size:1.5rem; margin-bottom:10px;">${formatPHP(p.priceCentavos)}</div>
        <span class="stock-badge ${st.cls}" style="position:static; display:inline-block; margin-bottom:12px;">${escapeHTML(st.label)}</span>
        <p>${escapeHTML(p.description)}</p>
        <div class="form-field">
          <label for="detailVariant">Option / Variant</label>
          <select id="detailVariant">
            ${variants.map(v => `<option value="${escapeHTML(v)}">${escapeHTML(v)}</option>`).join('')}
          </select>
        </div>
        <div class="form-field">
          <label for="detailQty">Quantity</label>
          <input type="number" id="detailQty" min="1" max="${Math.max(1, p.stock)}" value="1" ${p.stock <= 0 ? 'disabled' : ''} />
        </div>
        <button class="btn btn-primary btn-block" id="detailAddBtn" ${p.stock <= 0 ? 'disabled' : ''}>
          ${p.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>`;

  const addBtn = document.getElementById('detailAddBtn');
  if (addBtn) {
    addBtn.onclick = () => {
      const variant = document.getElementById('detailVariant').value;
      const qty = parseInt(document.getElementById('detailQty').value, 10) || 1;
      addToCart(p.id, variant, qty);
      closeModal('productModal');
    };
  }
  openModal('productModal');
}

function addToCart(productId, variant = 'Standard', qty = 1) {
  const products = DB.read(STORAGE_KEYS.PRODUCTS, []);
  const product = products.find(p => p.id === productId);
  if (!product || product.stock <= 0) {
    showToast('This item is out of stock.', 'error');
    return;
  }

  const cart = DB.read(STORAGE_KEYS.CART, []);
  const existing = cart.find(i => i.productId === productId && i.variant === variant);
  const totalInCartForProduct = cart
    .filter(i => i.productId === productId)
    .reduce((sum, i) => sum + i.qty, 0);

  if (totalInCartForProduct + qty > product.stock) {
    const allowed = product.stock - totalInCartForProduct;
    if (allowed <= 0) {
      showToast(`Stock limit reached (${product.stock} available).`, 'error');
      return;
    }
    qty = allowed;
    showToast(`Quantity capped at available stock (${product.stock}).`, 'info');
  }

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ productId, variant, qty });
  }

  DB.write(STORAGE_KEYS.CART, cart);
  renderCart();
  showToast(`Added ${product.title} to cart.`, 'success');
}

function updateCartQty(productId, variant, delta) {
  const products = DB.read(STORAGE_KEYS.PRODUCTS, []);
  const product = products.find(p => p.id === productId);
  let cart = DB.read(STORAGE_KEYS.CART, []);
  const item = cart.find(i => i.productId === productId && i.variant === variant);
  if (!item || !product) return;

  const newQty = item.qty + delta;
  if (newQty <= 0) {
    cart = cart.filter(i => !(i.productId === productId && i.variant === variant));
  } else {
    const otherQty = cart
      .filter(i => i.productId === productId && i.variant !== variant)
      .reduce((s, i) => s + i.qty, 0);
    if (otherQty + newQty > product.stock) {
      showToast(`Cannot exceed available stock (${product.stock}).`, 'error');
      return;
    }
    item.qty = newQty;
  }
  DB.write(STORAGE_KEYS.CART, cart);
  renderCart();
}

function removeFromCart(productId, variant) {
  let cart = DB.read(STORAGE_KEYS.CART, []);
  cart = cart.filter(i => !(i.productId === productId && i.variant === variant));
  DB.write(STORAGE_KEYS.CART, cart);
  renderCart();
}

function renderCart() {
  const cart = DB.read(STORAGE_KEYS.CART, []);
  const products = DB.read(STORAGE_KEYS.PRODUCTS, []);
  const totals = computeTotals(cart, products, 'standard');

  document.getElementById('cartCountBadge').textContent = totals.itemCount;
  const itemsEl = document.getElementById('cartItemsContainer');
  const summaryEl = document.getElementById('cartSummaryContainer');

  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="empty-state"><p>Your cart is empty.</p></div>`;
    summaryEl.innerHTML = '';
    return;
  }

  itemsEl.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.productId);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img src="${escapeHTML(p.image || PRODUCT_IMAGES.hammer)}" alt="${escapeHTML(p.title)}" />
        <div class="cart-item-info">
          <strong>${escapeHTML(p.title)}</strong>
          <div class="muted">${escapeHTML(item.variant)} &middot; <span class="tabular-nums">${formatPHP(p.priceCentavos)}</span></div>
          <div class="qty-controls">
            <button data-qty-minus="${escapeHTML(p.id)}" data-variant="${escapeHTML(item.variant)}" aria-label="Decrease quantity">−</button>
            <span class="tabular-nums">${item.qty}</span>
            <button data-qty-plus="${escapeHTML(p.id)}" data-variant="${escapeHTML(item.variant)}" aria-label="Increase quantity">+</button>
            <button class="btn btn-danger btn-sm" style="margin-left:auto;" data-remove="${escapeHTML(p.id)}" data-variant="${escapeHTML(item.variant)}">Remove</button>
          </div>
        </div>
      </div>`;
  }).join('');

  summaryEl.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span class="tabular-nums">${formatPHP(totals.subtotalCentavos)}</span></div>
    <div class="summary-row"><span>Estimated VAT (12%)</span><span class="tabular-nums">${formatPHP(totals.taxCentavos)}</span></div>
    <div class="summary-row"><span>Est. Shipping (Standard)</span><span class="tabular-nums">${formatPHP(totals.shippingCentavos)}</span></div>
    <div class="summary-row summary-total"><span>Total</span><span class="tabular-nums">${formatPHP(totals.totalCentavos)}</span></div>
    <div style="display:flex; gap:8px; margin-top:12px;">
      <button class="btn btn-secondary" id="clearCartBtn">Clear</button>
      <button class="btn btn-primary" style="flex:1;" id="proceedCheckoutBtn">Proceed to Checkout</button>
    </div>`;

  document.getElementById('clearCartBtn').onclick = () => {
    if (confirm('Clear all items from your cart?')) {
      DB.write(STORAGE_KEYS.CART, []);
      renderCart();
    }
  };
  document.getElementById('proceedCheckoutBtn').onclick = () => {
    toggleCartDrawer(false);
    openCheckout();
  };
}

function toggleCartDrawer(open) {
  const drawer = document.getElementById('cartDrawer');
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', String(!open));
}

function openCheckout() {
  const cart = DB.read(STORAGE_KEYS.CART, []);
  if (cart.length === 0) {
    showToast('Your cart is empty.', 'error');
    return;
  }
  const user = getSessionUser();
  const products = DB.read(STORAGE_KEYS.PRODUCTS, []);
  const totals = computeTotals(cart, products, 'standard');

  document.getElementById('checkoutContent').innerHTML = `
    <form id="checkoutForm" novalidate>
      <div class="form-grid">
        <div class="form-field">
          <label for="coName">Recipient Full Name *</label>
          <input type="text" id="coName" value="${escapeHTML(user?.name || '')}" required />
          <span class="field-error" id="err-coName"></span>
        </div>
        <div class="form-field">
          <label for="coEmail">Email Address *</label>
          <input type="email" id="coEmail" value="${escapeHTML(user?.email || '')}" required />
          <span class="field-error" id="err-coEmail"></span>
        </div>
        <div class="form-field">
          <label for="coPhone">Phone Number *</label>
          <input type="tel" id="coPhone" value="${escapeHTML(user?.phone || '')}" required />
          <span class="field-error" id="err-coPhone"></span>
        </div>
        <div class="form-field">
          <label for="coShipping">Delivery Method *</label>
          <select id="coShipping">
            ${Object.entries(SHIPPING_RATES).map(([k, v]) =>
              `<option value="${k}">${escapeHTML(v.label)} (${formatPHP(v.centavos)})</option>`
            ).join('')}
          </select>
        </div>
      </div>
      <div class="form-field">
        <label for="coAddress">Shipping Address *</label>
        <input type="text" id="coAddress" value="${escapeHTML(user?.address || '')}" required />
        <span class="field-error" id="err-coAddress"></span>
      </div>
      <div class="form-field">
        <label for="coPayment">Payment Method (Simulated) *</label>
        <select id="coPayment">
          <option value="GCash / E-Wallet">GCash / E-Wallet</option>
          <option value="Credit / Debit Card">Credit / Debit Card</option>
          <option value="Cash on Delivery">Cash on Delivery</option>
        </select>
      </div>

      <div class="card" style="background:#f8fafc; margin-top:12px;">
        <h3 style="margin-top:0;">Order Summary</h3>
        <div id="checkoutSummaryLines"></div>
        <div class="summary-row"><span>Subtotal</span><span class="tabular-nums" id="coSubtotal">${formatPHP(totals.subtotalCentavos)}</span></div>
        <div class="summary-row"><span>VAT (12%)</span><span class="tabular-nums" id="coTax">${formatPHP(totals.taxCentavos)}</span></div>
        <div class="summary-row"><span>Shipping</span><span class="tabular-nums" id="coShip">${formatPHP(totals.shippingCentavos)}</span></div>
        <div class="summary-row summary-total"><span>Grand Total</span><span class="tabular-nums" id="coTotal">${formatPHP(totals.totalCentavos)}</span></div>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-secondary" data-close-modal="checkoutModal">Cancel</button>
        <button type="submit" class="btn btn-primary" id="placeOrderBtn">Place Order</button>
      </div>
    </form>`;

  const shipSelect = document.getElementById('coShipping');
  shipSelect.onchange = () => {
    const t = computeTotals(cart, products, shipSelect.value);
    document.getElementById('coShip').textContent = formatPHP(t.shippingCentavos);
    document.getElementById('coTotal').textContent = formatPHP(t.totalCentavos);
  };

  document.getElementById('checkoutSummaryLines').innerHTML = cart.map(i => {
    const p = products.find(x => x.id === i.productId);
    if (!p) return '';
    return `<div class="summary-row muted">
      <span>${escapeHTML(p.title)} (${escapeHTML(i.variant)}) &times; ${i.qty}</span>
      <span class="tabular-nums">${formatPHP(p.priceCentavos * i.qty)}</span>
    </div>`;
  }).join('');

  document.getElementById('checkoutForm').onsubmit = handlePlaceOrder;
  openModal('checkoutModal');
}

function handlePlaceOrder(e) {
  e.preventDefault();
  if (isSubmitting) return;

  const name = document.getElementById('coName').value.trim();
  const email = document.getElementById('coEmail').value.trim();
  const phone = document.getElementById('coPhone').value.trim();
  const address = document.getElementById('coAddress').value.trim();
  const shippingKey = document.getElementById('coShipping').value;
  const paymentMethod = document.getElementById('coPayment').value;

  let valid = true;
  document.querySelectorAll('#checkoutForm .field-error').forEach(el => el.textContent = '');
  if (!name) { document.getElementById('err-coName').textContent = 'Name is required.'; valid = false; }
  if (!isValidEmail(email)) { document.getElementById('err-coEmail').textContent = 'Enter a valid email.'; valid = false; }
  if (!isValidPhone(phone)) { document.getElementById('err-coPhone').textContent = 'Enter a valid phone number.'; valid = false; }
  if (!address) { document.getElementById('err-coAddress').textContent = 'Address is required.'; valid = false; }
  if (!valid) return;

  isSubmitting = true;
  const btn = document.getElementById('placeOrderBtn');
  btn.disabled = true;
  btn.textContent = 'Processing...';

  setTimeout(() => {
    try {
      const products = DB.read(STORAGE_KEYS.PRODUCTS, []);
      const cart = DB.read(STORAGE_KEYS.CART, []);

      for (const item of cart) {
        const p = products.find(x => x.id === item.productId);
        if (!p || p.stock < item.qty) {
          throw new Error(`Insufficient stock for ${p ? p.title : 'an item'}.`);
        }
      }

      const snapshotItems = cart.map(item => {
        const p = products.find(x => x.id === item.productId);
        p.stock -= item.qty;
        return {
          productId: p.id,
          sku: p.sku,
          title: p.title,
          variant: item.variant,
          unitPriceCentavos: p.priceCentavos,
          qty: item.qty
        };
      });

      const totals = computeTotals(cart, DB.read(STORAGE_KEYS.PRODUCTS, []), shippingKey);
      const user = getSessionUser();
      const orderId = 'IDR-' + Date.now().toString().slice(-6);
      const order = {
        id: orderId,
        userId: user?.id || null,
        customerName: name,
        email,
        phone,
        address,
        shippingMethod: SHIPPING_RATES[shippingKey].label,
        paymentMethod,
        status: 'Paid/Processing',
        createdAt: new Date().toLocaleString(),
        items: snapshotItems,
        totals
      };

      const orders = DB.read(STORAGE_KEYS.ORDERS, []);
      orders.unshift(order);
      DB.write(STORAGE_KEYS.PRODUCTS, products);
      DB.write(STORAGE_KEYS.ORDERS, orders);
      DB.write(STORAGE_KEYS.CART, []);

      renderCatalog();
      renderCart();
      closeModal('checkoutModal');
      showToast(`Order ${orderId} confirmed!`, 'success');
      openReceipt(orderId);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      isSubmitting = false;
      btn.disabled = false;
      btn.textContent = 'Place Order';
    }
  }, 500);
}

function openReceipt(orderId) {
  const orders = DB.read(STORAGE_KEYS.ORDERS, []);
  const o = orders.find(x => x.id === orderId);
  if (!o) return;

  document.getElementById('receiptContent').innerHTML = `
    <div class="receipt-box">
      <div class="receipt-header">
        <h2 id="receiptTitle" style="margin:0;">IDRAMIG Hardware &amp; Supply</h2>
        <p class="muted" style="margin:4px 0 0;">Official Order Receipt</p>
      </div>
      <div class="summary-row"><span>Order ID:</span><strong>${escapeHTML(o.id)}</strong></div>
      <div class="summary-row"><span>Date:</span><span>${escapeHTML(o.createdAt)}</span></div>
      <div class="summary-row"><span>Status:</span><strong>${escapeHTML(o.status)}</strong></div>
      <div class="summary-row"><span>Customer:</span><span>${escapeHTML(o.customerName)}</span></div>
      <div class="summary-row"><span>Address:</span><span>${escapeHTML(o.address)}</span></div>
      <div class="summary-row"><span>Payment:</span><span>${escapeHTML(o.paymentMethod)}</span></div>
      <hr style="border:none; border-top:1px dashed var(--border); margin:12px 0;" />
      <table class="data-table">
        <thead><tr><th>Item</th><th>Qty</th><th style="text-align:right;">Amount</th></tr></thead>
        <tbody>
          ${o.items.map(i => `
            <tr>
              <td>${escapeHTML(i.title)} <span class="muted">(${escapeHTML(i.variant)})</span></td>
              <td class="tabular-nums">${i.qty}</td>
              <td class="tabular-nums" style="text-align:right;">${formatPHP(i.unitPriceCentavos * i.qty)}</td>
            </tr>`).join('')}
        </tbody>
      </table>
      <div style="margin-top:12px;">
        <div class="summary-row"><span>Subtotal</span><span class="tabular-nums">${formatPHP(o.totals.subtotalCentavos)}</span></div>
        <div class="summary-row"><span>VAT (12%)</span><span class="tabular-nums">${formatPHP(o.totals.taxCentavos)}</span></div>
        <div class="summary-row"><span>Shipping</span><span class="tabular-nums">${formatPHP(o.totals.shippingCentavos)}</span></div>
        <div class="summary-row summary-total"><span>Total Paid</span><span class="tabular-nums">${formatPHP(o.totals.totalCentavos)}</span></div>
      </div>
    </div>`;
  openModal('receiptModal');
}

function openAuthModal(mode = 'login') {
  const user = getSessionUser();
  const container = document.getElementById('authContent');

  if (user) {
    container.innerHTML = `
      <h2 id="authTitle">My Account</h2>
      <p><strong>${escapeHTML(user.name)}</strong><br><span class="muted">${escapeHTML(user.email)}</span></p>
      <p class="muted">Phone: ${escapeHTML(user.phone || '—')}<br>Address: ${escapeHTML(user.address || '—')}</p>
      <div class="modal-actions">
        <button class="btn btn-secondary" id="viewMyOrdersBtn">View My Orders</button>
        <button class="btn btn-danger" id="signOutBtn">Sign Out</button>
      </div>`;
    document.getElementById('viewMyOrdersBtn').onclick = () => { closeModal('authModal'); switchView('orders'); };
    document.getElementById('signOutBtn').onclick = () => {
      DB.write(STORAGE_KEYS.SESSION, null);
      updateAccountUI();
      closeModal('authModal');
      showToast('Signed out.', 'info');
      renderOrdersView();
    };
  } else if (mode === 'login') {
    container.innerHTML = `
      <h2 id="authTitle">Sign In</h2>
      <form id="loginForm" novalidate>
        <div class="form-field">
          <label for="loginEmail">Email</label>
          <input type="email" id="loginEmail" required value="demo@idramig.ph" />
        </div>
        <div class="form-field">
          <label for="loginPass">Password</label>
          <input type="password" id="loginPass" required value="password123" />
        </div>
        <span class="field-error" id="loginErr"></span>
        <button type="submit" class="btn btn-primary btn-block" style="margin-top:8px;">Sign In</button>
      </form>
      <p class="muted" style="text-align:center; margin-top:12px;">
        New customer? <a href="#" id="toRegisterLink">Create an account</a>
      </p>`;
    document.getElementById('toRegisterLink').onclick = (e) => { e.preventDefault(); openAuthModal('register'); };
    document.getElementById('loginForm').onsubmit = (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const pass = document.getElementById('loginPass').value;
      const users = DB.read(STORAGE_KEYS.USERS, []);
      const found = users.find(u => u.email.toLowerCase() === email && u.passwordHash === simpleHash(pass));
      if (!found) {
        document.getElementById('loginErr').textContent = 'Invalid email or password.';
        return;
      }
      DB.write(STORAGE_KEYS.SESSION, found.id);
      updateAccountUI();
      closeModal('authModal');
      showToast(`Welcome back, ${found.name}!`, 'success');
      renderOrdersView();
    };
  } else {
    container.innerHTML = `
      <h2 id="authTitle">Create Account</h2>
      <form id="regForm" novalidate>
        <div class="form-field"><label for="regName">Full Name *</label><input type="text" id="regName" required /></div>
        <div class="form-field"><label for="regEmail">Email *</label><input type="email" id="regEmail" required /></div>
        <div class="form-field"><label for="regPhone">Phone *</label><input type="tel" id="regPhone" required /></div>
        <div class="form-field"><label for="regAddr">Shipping Address *</label><input type="text" id="regAddr" required /></div>
        <div class="form-field"><label for="regPass">Password *</label><input type="password" id="regPass" required minlength="6" /></div>
        <span class="field-error" id="regErr"></span>
        <button type="submit" class="btn btn-primary btn-block" style="margin-top:8px;">Register</button>
      </form>
      <p class="muted" style="text-align:center; margin-top:12px;">
        Already registered? <a href="#" id="toLoginLink">Sign in</a>
      </p>`;
    document.getElementById('toLoginLink').onclick = (e) => { e.preventDefault(); openAuthModal('login'); };
    document.getElementById('regForm').onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim().toLowerCase();
      const phone = document.getElementById('regPhone').value.trim();
      const address = document.getElementById('regAddr').value.trim();
      const pass = document.getElementById('regPass').value;
      if (!name || !isValidEmail(email) || !isValidPhone(phone) || !address || pass.length < 6) {
        document.getElementById('regErr').textContent = 'Please fill all fields validly (password min 6 chars).';
        return;
      }
      const users = DB.read(STORAGE_KEYS.USERS, []);
      if (users.some(u => u.email.toLowerCase() === email)) {
        document.getElementById('regErr').textContent = 'Email is already registered.';
        return;
      }
      const newUser = { id: 'u_' + Date.now(), name, email, phone, address, passwordHash: simpleHash(pass) };
      users.push(newUser);
      DB.write(STORAGE_KEYS.USERS, users);
      DB.write(STORAGE_KEYS.SESSION, newUser.id);
      updateAccountUI();
      closeModal('authModal');
      showToast('Account created and signed in!', 'success');
    };
  }
  openModal('authModal');
}

function renderOrdersView() {
  const user = getSessionUser();
  const container = document.getElementById('ordersContent');
  if (!user) {
    container.innerHTML = `<div class="empty-state">
      <h3>Sign in to view your order history</h3>
      <button class="btn btn-primary" id="ordersSignInBtn">Sign In</button>
    </div>`;
    document.getElementById('ordersSignInBtn').onclick = () => openAuthModal('login');
    return;
  }

  const orders = DB.read(STORAGE_KEYS.ORDERS, []).filter(o => o.userId === user.id || o.email === user.email);
  if (orders.length === 0) {
    container.innerHTML = `<div class="empty-state"><p>You have no orders yet.</p></div>`;
    return;
  }

  container.innerHTML = orders.map(o => `
    <div class="card">
      <div class="section-header" style="margin-bottom:8px;">
        <div>
          <strong>Order ${escapeHTML(o.id)}</strong>
          <span class="muted"> &middot; ${escapeHTML(o.createdAt)}</span>
        </div>
        <span class="status-pill status-${escapeHTML(o.status)}">${escapeHTML(o.status)}</span>
      </div>
      <div class="muted" style="margin-bottom:8px;">${o.items.map(i => `${escapeHTML(i.title)} × ${i.qty}`).join(', ')}</div>
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <strong class="tabular-nums">${formatPHP(o.totals.totalCentavos)}</strong>
        <button class="btn btn-secondary btn-sm" data-receipt-id="${escapeHTML(o.id)}">View Receipt</button>
      </div>
    </div>`).join('');
}

function renderAdminView() {
  const products = DB.read(STORAGE_KEYS.PRODUCTS, []);
  const orders = DB.read(STORAGE_KEYS.ORDERS, []);

  document.getElementById('adminProductsBody').innerHTML = products.map(p => `
    <tr>
      <td>${escapeHTML(p.sku)}</td>
      <td><strong>${escapeHTML(p.title)}</strong></td>
      <td>${escapeHTML(p.category)}</td>
      <td class="tabular-nums">${formatPHP(p.priceCentavos)}</td>
      <td class="tabular-nums">${p.stock}</td>
      <td>
        <button class="btn btn-secondary btn-sm" data-edit-prod="${escapeHTML(p.id)}">Edit</button>
        <button class="btn btn-danger btn-sm" data-del-prod="${escapeHTML(p.id)}">Delete</button>
      </td>
    </tr>`).join('');

  document.getElementById('adminOrdersBody').innerHTML = orders.length ? orders.map(o => `
    <tr>
      <td><strong>${escapeHTML(o.id)}</strong></td>
      <td>${escapeHTML(o.customerName)}</td>
      <td>${escapeHTML(o.createdAt)}</td>
      <td class="tabular-nums">${formatPHP(o.totals.totalCentavos)}</td>
      <td>
        <select data-order-status="${escapeHTML(o.id)}" style="width:auto; padding:4px 8px;">
          ${['Pending', 'Paid/Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s =>
            `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`
          ).join('')}
        </select>
      </td>
      <td><button class="btn btn-secondary btn-sm" data-receipt-id="${escapeHTML(o.id)}">Receipt</button></td>
    </tr>`).join('') : `<tr><td colspan="6" class="muted" style="text-align:center;">No orders yet.</td></tr>`;
}

function openAdminProductForm(product = null) {
  document.getElementById('adminProductModalTitle').textContent = product ? 'Edit Product' : 'Add Product';
  document.getElementById('apId').value = product?.id || '';
  document.getElementById('apTitle').value = product?.title || '';
  document.getElementById('apSku').value = product?.sku || '';
  document.getElementById('apCategory').value = product?.category || 'Power Tools';
  document.getElementById('apPrice').value = product ? (product.priceCentavos / 100).toFixed(2) : '';
  document.getElementById('apStock').value = product ? product.stock : 0;
  document.getElementById('apVariants').value = product?.variants?.join(', ') || '';
  document.getElementById('apDesc').value = product?.description || '';
  document.getElementById('apImage').value = product?.image || '';
  document.querySelectorAll('#adminProductForm .field-error').forEach(el => el.textContent = '');
  openModal('adminProductModal');
}

DB.init();
updateAccountUI();
renderCatalog();
renderCart();

document.getElementById('brandHome').onclick = (e) => { e.preventDefault(); switchView('catalog'); };
document.querySelectorAll('.nav-btn').forEach(btn => btn.onclick = () => switchView(btn.dataset.view));
document.querySelectorAll('[data-view-jump]').forEach(btn => btn.onclick = () => switchView(btn.dataset.viewJump));

document.getElementById('accountBtn').onclick = () => openAuthModal('login');
document.getElementById('openCartBtn').onclick = () => toggleCartDrawer(true);
document.getElementById('closeCartBtn').onclick = () => toggleCartDrawer(false);
document.getElementById('cartBackdrop').onclick = () => toggleCartDrawer(false);

['searchInput', 'categoryFilter', 'stockFilter', 'sortSelect'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderCatalog);
  document.getElementById(id).addEventListener('change', renderCatalog);
});

document.querySelectorAll('[data-close-modal]').forEach(el => {
  el.onclick = () => closeModal(el.dataset.closeModal);
});

document.getElementById('printReceiptBtn').onclick = () => window.print();

document.getElementById('newProductBtn').onclick = () => openAdminProductForm();

document.getElementById('adminProductForm').onsubmit = (e) => {
  e.preventDefault();
  const id = document.getElementById('apId').value;
  const title = document.getElementById('apTitle').value.trim();
  const sku = document.getElementById('apSku').value.trim();
  const category = document.getElementById('apCategory').value;
  const price = parseFloat(document.getElementById('apPrice').value);
  const stock = parseInt(document.getElementById('apStock').value, 10);
  const variantsRaw = document.getElementById('apVariants').value;
  const description = document.getElementById('apDesc').value.trim();
  const imageInput = document.getElementById('apImage').value.trim();

  if (!title || !sku || isNaN(price) || price < 0 || isNaN(stock) || stock < 0 || !description) {
    showToast('Please enter valid required product details.', 'error');
    return;
  }

  const products = DB.read(STORAGE_KEYS.PRODUCTS, []);
  const existing = id ? products.find(p => p.id === id) : null;
  const image = imageInput || existing?.image || PRODUCT_IMAGES.hammer;

  const record = {
    id: id || 'p_' + Date.now(),
    sku,
    title,
    category,
    priceCentavos: Math.round(price * 100),
    stock,
    variants: variantsRaw ? variantsRaw.split(',').map(s => s.trim()).filter(Boolean) : ['Standard'],
    description,
    image,
    createdAt: new Date().toISOString().slice(0, 10)
  };

  if (id) {
    const idx = products.findIndex(p => p.id === id);
    if (idx !== -1) products[idx] = record;
  } else {
    products.unshift(record);
  }
  DB.write(STORAGE_KEYS.PRODUCTS, products);
  closeModal('adminProductModal');
  renderAdminView();
  renderCatalog();
  showToast('Product saved.', 'success');
};

document.body.addEventListener('click', (e) => {
  const detail = e.target.closest('[data-detail-id]');
  if (detail) return openProductDetail(detail.dataset.detailId);

  const add = e.target.closest('[data-add-id]');
  if (add) {
    const p = DB.read(STORAGE_KEYS.PRODUCTS, []).find(x => x.id === add.dataset.addId);
    return addToCart(add.dataset.addId, p?.variants?.[0] || 'Standard', 1);
  }

  const minus = e.target.closest('[data-qty-minus]');
  if (minus) return updateCartQty(minus.dataset.qtyMinus, minus.dataset.variant, -1);

  const plus = e.target.closest('[data-qty-plus]');
  if (plus) return updateCartQty(plus.dataset.qtyPlus, plus.dataset.variant, 1);

  const rem = e.target.closest('[data-remove]');
  if (rem) return removeFromCart(rem.dataset.remove, rem.dataset.variant);

  const rec = e.target.closest('[data-receipt-id]');
  if (rec) return openReceipt(rec.dataset.receiptId);

  const editProd = e.target.closest('[data-edit-prod]');
  if (editProd) {
    const p = DB.read(STORAGE_KEYS.PRODUCTS, []).find(x => x.id === editProd.dataset.editProd);
    return openAdminProductForm(p);
  }

  const delProd = e.target.closest('[data-del-prod]');
  if (delProd && confirm('Delete this product from inventory?')) {
    const updated = DB.read(STORAGE_KEYS.PRODUCTS, []).filter(x => x.id !== delProd.dataset.delProd);
    DB.write(STORAGE_KEYS.PRODUCTS, updated);
    renderAdminView();
    renderCatalog();
    showToast('Product deleted.', 'info');
  }
});

document.body.addEventListener('change', (e) => {
  const sel = e.target.closest('[data-order-status]');
  if (!sel) return;
  const orders = DB.read(STORAGE_KEYS.ORDERS, []);
  const o = orders.find(x => x.id === sel.dataset.orderStatus);
  if (o) {
    o.status = sel.value;
    DB.write(STORAGE_KEYS.ORDERS, orders);
    showToast(`Order ${o.id} updated to ${o.status}.`, 'success');
  }
});