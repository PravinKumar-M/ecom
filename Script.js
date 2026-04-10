// ============================================================
// script.js — Core store logic (cart, rendering, events)
// ============================================================

/* ── Helpers ─────────────────────────────────────────────── */

/**
 * Read cart array from localStorage.
 * Cart items: { id, name, price, category, image, qty }
 * @returns {Array}
 */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('maison_cart')) || [];
  } catch {
    return [];
  }
}

/**
 * Persist cart array to localStorage.
 * @param {Array} cart
 */
function saveCart(cart) {
  localStorage.setItem('maison_cart', JSON.stringify(cart));
}

/**
 * Return total number of items across all cart lines.
 * @returns {number}
 */
function cartItemCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

/**
 * Generate star string e.g. "★★★★☆"
 * @param {number} rating
 * @returns {string}
 */
function starsHtml(rating) {
  const full  = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

/* ── Toast notification ──────────────────────────────────── */

/**
 * Show a small toast message at the bottom-right of the screen.
 * @param {string} message
 * @param {string} icon  — emoji or HTML string
 */
function showToast(message, icon = '✓') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast__icon">${icon}</span><span>${message}</span>`;
  container.appendChild(toast);

  // Auto-remove after 2.8 s
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove());
  }, 2800);
}

/* ── Cart badge ──────────────────────────────────────────── */

/**
 * Update every .navbar__cart-count element on the page.
 */
function updateCartBadge() {
  const count = cartItemCount();
  document.querySelectorAll('.navbar__cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count === 0 ? 'none' : 'inline-flex';
  });
}

/* ── Cart operations ─────────────────────────────────────── */

/**
 * Add a product to the cart (or increment its qty).
 * @param {number} productId
 * @param {number} qty — default 1
 */
function addToCart(productId, qty = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id:       product.id,
      name:     product.name,
      price:    product.price,
      category: product.category,
      image:    product.images[0],
      qty,
    });
  }

  saveCart(cart);
  updateCartBadge();
  showToast(`"${product.name}" added to cart`, '✓');
}

/**
 * Remove a product entirely from the cart.
 * @param {number} productId
 */
function removeFromCart(productId) {
  const cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
  updateCartBadge();
  renderCartPage(); // re-render in case we're on cart.html
}

/**
 * Update the quantity of a cart item. Removes item if qty ≤ 0.
 * @param {number} productId
 * @param {number} delta — positive or negative increment
 */
function updateQuantity(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart(cart);
  updateCartBadge();
  renderCartPage();
}

/**
 * Calculate cart totals.
 * @returns {{ subtotal: number, shipping: number, total: number }}
 */
function calculateTotal() {
  const cart     = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 ? 0 : subtotal >= 100 ? 0 : 8.99;
  const total    = subtotal + shipping;
  return { subtotal, shipping, total };
}

/* ── Home page: product grid ─────────────────────────────── */

/**
 * Render the product grid filtered by a search query.
 * Called on index.html load and on search input.
 * @param {string} query
 */
function renderProductGrid(query = '') {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <h3>No products found</h3>
        <p>Try a different search term</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <article class="product-card" onclick="goToProduct(${product.id})">
      <div class="product-card__img-wrap">
        <img
          src="${product.images[0]}"
          alt="${product.name}"
          loading="lazy"
        />
        ${product.badge ? `<span class="product-card__badge">${product.badge}</span>` : ''}
      </div>
      <div class="product-card__body">
        <p class="product-card__category">${product.category}</p>
        <h3 class="product-card__name">${product.name}</h3>
        <div class="product-card__rating">
          <span class="stars">${starsHtml(product.rating)}</span>
          <span>${product.rating} (${product.reviews})</span>
        </div>
        <div class="product-card__footer">
          <span class="product-card__price">$${product.price.toFixed(2)}</span>
          <button
            class="btn-add"
            onclick="event.stopPropagation(); addToCart(${product.id})"
            aria-label="Add ${product.name} to cart"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            Add
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

/**
 * Navigate to the product detail page.
 * @param {number} id
 */
function goToProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

/* ── Product detail page ─────────────────────────────────── */

/**
 * Render the full product detail view.
 * Reads `?id=` from the URL.
 */
function renderProductDetail() {
  const params  = new URLSearchParams(window.location.search);
  const id      = parseInt(params.get('id'), 10);
  const product = products.find(p => p.id === id);
  const root    = document.getElementById('product-detail-root');

  if (!root) return;

  if (!product) {
    root.innerHTML = `
      <div class="container" style="padding:80px 24px; text-align:center;">
        <h2 style="font-family:var(--font-display);font-size:2rem;font-weight:400;">Product not found</h2>
        <a href="index.html" class="btn-outline" style="margin-top:24px;display:inline-flex;">← Back to shop</a>
      </div>`;
    return;
  }

  // Update page title
  document.title = `${product.name} — Maison`;

  // Breadcrumb
  document.getElementById('breadcrumb-product').textContent = product.name;

  // Quantity state (local to this page)
  let qty = 1;

  root.innerHTML = `
    <div class="product-detail container">
      <!-- Gallery -->
      <div class="pd-gallery" id="pd-gallery">
        <div class="pd-gallery__main" id="pd-main-img">
          <img id="pd-main-img-el" src="${product.images[0]}" alt="${product.name}" />
        </div>
        <div class="pd-gallery__thumbs">
          ${product.images.map((src, i) => `
            <div class="pd-gallery__thumb ${i === 0 ? 'active' : ''}" data-src="${src}" data-index="${i}">
              <img src="${src}" alt="${product.name} view ${i + 1}" loading="lazy" />
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Info -->
      <div class="pd-info">
        <p class="pd-info__category">${product.category}</p>
        <h1 class="pd-info__title">${product.name}</h1>

        <div class="pd-info__rating">
          <span class="stars">${starsHtml(product.rating)}</span>
          <span>${product.rating} · ${product.reviews} reviews</span>
        </div>

        <p class="pd-info__price">$${product.price.toFixed(2)}</p>
        <hr class="pd-info__divider" />
        <p class="pd-info__desc">${product.description}</p>

        <div class="pd-info__specs">
          <h4>Details</h4>
          <ul>
            ${product.specs.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>

        <!-- Quantity -->
        <div class="pd-info__qty">
          <label>Qty</label>
          <div class="qty-control" id="pd-qty-control">
            <button id="qty-minus" aria-label="Decrease">−</button>
            <span id="qty-display">1</span>
            <button id="qty-plus"  aria-label="Increase">+</button>
          </div>
        </div>

        <!-- Add to cart -->
        <button class="btn-primary" id="pd-add-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
          Add to Cart
        </button>
      </div>
    </div>
  `;

  // Thumbnail click — swap main image
  root.querySelectorAll('.pd-gallery__thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      document.getElementById('pd-main-img-el').src = thumb.dataset.src;
      root.querySelectorAll('.pd-gallery__thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  // Quantity controls
  root.querySelector('#qty-minus').addEventListener('click', () => {
    if (qty > 1) {
      qty--;
      root.querySelector('#qty-display').textContent = qty;
    }
  });
  root.querySelector('#qty-plus').addEventListener('click', () => {
    qty++;
    root.querySelector('#qty-display').textContent = qty;
  });

  // Add to cart button
  root.querySelector('#pd-add-btn').addEventListener('click', () => {
    addToCart(product.id, qty);
  });
}

/* ── Cart page ───────────────────────────────────────────── */

/**
 * Render the full cart page (cart.html).
 * Re-renders entirely on any change.
 */
function renderCartPage() {
  const root = document.getElementById('cart-root');
  if (!root) return;

  const cart = getCart();

  if (cart.length === 0) {
    root.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty__icon">🛍️</div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <a href="index.html" class="btn-outline">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          Continue shopping
        </a>
      </div>`;
    return;
  }

  const { subtotal, shipping, total } = calculateTotal();
  const freeShipRemaining = Math.max(0, 100 - subtotal).toFixed(2);

  root.innerHTML = `
    <!-- Cart items column -->
    <div class="cart-items">
      ${cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
          <div class="cart-item__img">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
          </div>
          <div class="cart-item__info">
            <p class="cart-item__category">${item.category}</p>
            <p class="cart-item__name">${item.name}</p>
            <p class="cart-item__price">$${item.price.toFixed(2)} each</p>
          </div>
          <div class="cart-item__controls">
            <span class="cart-item__subtotal">$${(item.price * item.qty).toFixed(2)}</span>
            <div class="qty-control">
              <button onclick="updateQuantity(${item.id}, -1)" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button onclick="updateQuantity(${item.id}, 1)"  aria-label="Increase quantity">+</button>
            </div>
            <button class="cart-item__remove" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Order summary column -->
    <aside class="cart-summary">
      <h3>Order Summary</h3>
      <div class="cart-summary__row">
        <span>Subtotal</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
      <div class="cart-summary__row">
        <span>Shipping</span>
        <span>${shipping === 0 ? '<span style="color:#6ee7b7">Free</span>' : '$' + shipping.toFixed(2)}</span>
      </div>
      ${shipping > 0 ? `
      <p style="font-size:.75rem;color:var(--muted);margin-top:4px;">
        Add $${freeShipRemaining} more for free shipping
      </p>` : ''}
      <div class="cart-summary__row total">
        <span>Total</span>
        <span>$${total.toFixed(2)}</span>
      </div>
      <button class="cart-summary__checkout" onclick="showToast('Checkout coming soon!', '🎉')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        Proceed to Checkout
      </button>
      <a href="index.html" style="display:block;text-align:center;margin-top:16px;font-size:.8rem;color:var(--muted);text-decoration:underline;text-underline-offset:3px;">
        Continue shopping
      </a>
    </aside>
  `;
}

/* ── Search ──────────────────────────────────────────────── */

/**
 * Wire up the search input (desktop and mobile).
 */
function initSearch() {
  const inputs = document.querySelectorAll('.search-input');
  inputs.forEach(input => {
    input.addEventListener('input', e => {
      renderProductGrid(e.target.value.trim());
      // Keep sibling inputs in sync
      inputs.forEach(other => {
        if (other !== e.target) other.value = e.target.value;
      });
    });
  });
}

/* ── Mobile hamburger ────────────────────────────────────── */
function initHamburger() {
  const btn  = document.getElementById('hamburger-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', menu.classList.contains('open'));
  });
}

/* ── Init ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  initHamburger();

  const page = document.body.dataset.page;

  if (page === 'home') {
    renderProductGrid();
    initSearch();
  }

  if (page === 'product') {
    renderProductDetail();
  }

  if (page === 'cart') {
    renderCartPage();
  }
});