const STORAGE = {
  products: "tawiah.products.v1",
  cart: "tawiah.cart.v1",
  categories: "tawiah.categories.v1"
};

const CATEGORY_NAMES = ["Cement", "Iron rods", "Nails", "Roofing", "Wood & fittings", "Tools", "Other"];
const CATEGORY_ICONS = {
  "Cement": "▰",
  "Iron rods": "⌁",
  "Nails": "⌖",
  "Roofing": "⌂",
  "Wood & fittings": "▤",
  "Tools": "⚒",
  "Other": "◈"
};
const CATEGORY_IMAGES = {
  "Cement": "photo-1513467655676-561b7d489a88",
  "Iron rods": "photo-1504917595217-d4dc5ebe6122",
  "Nails": "photo-1530124566582-a618bc2615dc",
  "Roofing": "photo-1599708153386-62bf8f03fb9b",
  "Wood & fittings": "photo-1513467655676-561b7d489a88",
  "Tools": "photo-1530124566582-a618bc2615dc",
  "Other": "photo-1513467655676-561b7d489a88"
};
const photo = (category, width = 720) => `https://images.unsplash.com/${CATEGORY_IMAGES[category] || CATEGORY_IMAGES.Other}?auto=format&fit=crop&w=${width}&q=75`;
const product = (id, name, category, price, unit, variants = [], options = {}) => ({
  id, name, category, price, unit, variants, image: "", inStock: true, hidden: false, popular: false, ...options
});

const SEED_PRODUCTS = [
  product("cement-ghacem", "Ghacem Cement", "Cement", null, "50kg bag", [], { popular: true }),
  product("cement-super-strong", "Super Strong", "Cement", 116, "50kg bag", [], { popular: true }),
  product("cement-unicem", "Unicem", "Cement", 85, "50kg bag"),
  product("cement-super-rapid", "Super Rapid", "Cement", 94, "50kg bag"),
  product("rod-10mm", "10mm Iron Rod", "Iron rods", 37, "length"),
  product("rod-11-5mm", "11.5mm Iron Rod", "Iron rods", 46.5, "length"),
  product("rod-12mm", "12mm Iron Rod", "Iron rods", 56, "length", [], { popular: true }),
  product("rod-14mm", "14mm Iron Rod", "Iron rods", 73.5, "length"),
  product("rod-15mm", "15mm Iron Rod", "Iron rods", null, "length"),
  product("rod-16mm", "16mm Iron Rod", "Iron rods", 98, "length"),
  product("rod-3-8", "3/8 Iron Rod", "Iron rods", 20, "length"),
  product("nail-wall", "Wall Nails", "Nails", 98, "box"),
  product("nail-roofing", "Roofing Nails", "Nails", 50, "box", [], { popular: true }),
  product("nail-1-inch", "1 inch Nails", "Nails", 70, "box"),
  product("nail-1-5-inch", "1½ inch Nails", "Nails", 70, "box"),
  product("nail-4-inch", "4 inch Nails", "Nails", 50, "box"),
  product("nail-tropical", "Tropical Nails", "Nails", 150, "box"),
  product("roof-westhill-16", "Westhill T.16", "Roofing", 1400, "sheet", [], { popular: true }),
  product("roof-westhill-15", "Westhill T.15", "Roofing", 1300, "sheet"),
  product("roof-1-star", "1 Star Roofing Sheet", "Roofing", 400, "sheet"),
  product("plywood", "Plywood", "Wood & fittings", 105, "sheet"),
  product("ceiling-button", "Ceiling Button", "Wood & fittings", 30, "piece"),
  product("louvre-frame", "Louvre Window Frame", "Wood & fittings", 43, "frame", [{ name: "6 blades", price: 43 }]),
  product("padlock", "Padlock", "Wood & fittings", null, "piece"),
  product("head-pan", "Head Pan", "Tools", null, "piece", [{ name: "Black", price: 60 }, { name: "Silver", price: 45 }], { popular: true }),
  product("shovel", "Shovel", "Tools", 60, "piece"),
  product("pickaxe", "Pickaxe", "Tools", 70, "piece"),
  product("wheelbarrow", "Wheelbarrow", "Tools", null, "piece", [{ name: "Blue", price: 700 }, { name: "Silver", price: 600 }, { name: "Blue-black", price: 750 }]),
  product("black-net", "Black Net", "Other", 150, "roll"),
  product("binding-wire", "Binding Wire Coil", "Other", null, "coil", [{ name: "Small", price: 60 }, { name: "Big", price: 70 }]),
  product("leyland-paint", "Leyland Paint", "Other", null, "tin")
];

function readStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error(`Could not read ${key} from local storage.`, error);
    return fallback;
  }
}

let products = readStored(STORAGE.products, null);
if (!Array.isArray(products)) {
  products = SEED_PRODUCTS;
  persistProducts();
}
let categories = readStored(STORAGE.categories, CATEGORY_NAMES);
if (!Array.isArray(categories) || !categories.every((category) => typeof category === "string")) {
  categories = CATEGORY_NAMES;
  persistCategories();
}
let cart = readStored(STORAGE.cart, {});
if (!cart || Array.isArray(cart) || typeof cart !== "object") cart = {};

const app = document.querySelector("#app");
const toast = document.querySelector(".toast");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
let toastTimer;
let productSearch = "";
let selectedCategory = "All categories";
let editingId = null;
let adminSearch = "";
let selectedUpload = "";

function persistProducts() {
  try {
    localStorage.setItem(STORAGE.products, JSON.stringify(products));
    return true;
  } catch (error) {
    console.error("Could not save product changes in this browser.", error);
    showToast("Could not save changes. The selected image may be too large.", true);
    return false;
  }
}

function persistCart() {
  try {
    localStorage.setItem(STORAGE.cart, JSON.stringify(cart));
    updateCartCount();
    return true;
  } catch (error) {
    console.error("Could not save the cart in this browser.", error);
    showToast("Could not save your cart on this device.", true);
    return false;
  }
}

function persistCategories() {
  try {
    localStorage.setItem(STORAGE.categories, JSON.stringify(categories));
    return true;
  } catch (error) {
    console.error("Could not save categories in this browser.", error);
    showToast("Could not save category changes on this device.", true);
    return false;
  }
}

function showToast(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function money(amount) {
  return `GH₵${Number(amount).toLocaleString("en-GH", { minimumFractionDigits: Number.isInteger(Number(amount)) ? 0 : 2, maximumFractionDigits: 2 })}`;
}

function categoryLink(category) {
  return `#/products?category=${encodeURIComponent(category)}`;
}

function getRoute() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query] = raw.split("?");
  return { path: path || "/", params: new URLSearchParams(query || "") };
}

function updateCartCount() {
  const count = Object.values(cart).reduce((sum, qty) => sum + (Number(qty) || 0), 0);
  document.querySelectorAll(".cart-count").forEach((el) => { el.textContent = count; });
}

function productPrice(item, variantName = "") {
  const variant = (item.variants || []).find((entry) => entry.name === variantName);
  return variant ? variant.price : item.price;
}

function imageMarkup(item, extraClass = "") {
  if (!item.image) return `<div class="product-placeholder ${extraClass}"><span aria-hidden="true">${CATEGORY_ICONS[item.category] || "◈"}</span><strong>${escapeHTML(item.name)}</strong><small>Product photo coming soon</small></div>`;
  return `<img class="catalog-image ${extraClass}" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy">`;
}

function categoryCard(category) {
  const count = products.filter((item) => item.category === category && !item.hidden).length;
  return `<a class="category-card" href="${categoryLink(category)}">
    <span class="category-icon" aria-hidden="true">${CATEGORY_ICONS[category] || "◈"}</span>
    <span><strong>${escapeHTML(category)}</strong><small>${count} products <span aria-hidden="true">→</span></small></span>
  </a>`;
}

function productCard(item) {
  const variants = item.variants || [];
  const defaultVariant = variants[0]?.name || "";
  const price = productPrice(item, defaultVariant);
  const priceMarkup = price == null
    ? `<span class="product-price">Price to confirm</span>`
    : `<span class="product-price">${money(price)}<small>per ${escapeHTML(item.unit)}</small></span>`;
  const variantMarkup = variants.length
    ? `<select class="variant-select" aria-label="Choose ${escapeHTML(item.name)} variant" data-variant-for="${escapeHTML(item.id)}">${variants.map((variant) => `<option value="${escapeHTML(variant.name)}">${escapeHTML(variant.name)}${variant.price == null ? " · Price to confirm" : ` · ${money(variant.price)}`}</option>`).join("")}</select>`
    : "";
  return `<article class="product-card">
    <div class="product-photo">${imageMarkup(item)}<span class="product-tag">${escapeHTML(item.category)}</span></div>
    <div class="product-info">
      <p class="product-category">${escapeHTML(item.category)}</p>
      <h3>${escapeHTML(item.name)}</h3>
      <div class="product-meta">${priceMarkup}<span class="product-unit">${escapeHTML(item.unit)}</span></div>
      ${variantMarkup}
      <p class="stock-state ${item.inStock === false ? "out" : ""}">${item.inStock === false ? "Currently unavailable" : "In stock"}</p>
      <div class="add-row"><input class="qty-input" type="number" min="1" max="99" value="1" aria-label="Quantity for ${escapeHTML(item.name)}" data-qty-for="${escapeHTML(item.id)}"><button class="button button-small" type="button" data-add="${escapeHTML(item.id)}" ${item.inStock === false ? "disabled" : ""}>Add to cart</button></div>
    </div>
  </article>`;
}

function headerBreadcrumb(title) {
  return `<div class="container breadcrumb"><a href="#/">Home</a> <span aria-hidden="true">/</span> ${escapeHTML(title)}</div>`;
}

function renderHome() {
  const categoriesMarkup = categories.map(categoryCard).join("");
  const popular = products.filter((item) => item.popular && !item.hidden).slice(0, 4).map(productCard).join("");
  return `<section class="hero">
    <div class="container hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">Your trusted building supply partner</p>
        <h1>Build with confidence.</h1>
        <p>From the first bag of cement to the finishing touches, find dependable materials for every stage of your project.</p>
        <div class="hero-actions"><a class="button button-orange" href="#/products">Explore products <span aria-hidden="true">→</span></a><a class="button button-secondary" href="https://wa.me/233244115408" target="_blank" rel="noopener">Chat with us</a></div>
        <div class="hero-points"><span>Trusted local supplier</span><span>Fair, clear pricing</span><span>Friendly service</span></div>
      </div>
      <div class="hero-image">
        <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1100&q=80" alt="Construction team working on a building project" fetchpriority="high" onerror="this.style.display='none'">
        <span class="hero-badge"><span aria-hidden="true">✦</span> Built for the long run</span>
        <span class="hero-image-caption">Everything needed for building</span>
      </div>
    </div>
  </section>
  <div class="trust-row"><div class="container trust-inner">
    <div class="trust-item"><span class="trust-icon">✓</span>Quality building materials</div>
    <div class="trust-item"><span class="trust-icon">⌖</span>Obuasi, Ghana</div>
    <div class="trust-item"><span class="trust-icon">↗</span>Easy WhatsApp ordering</div>
    <div class="trust-item"><span class="trust-icon">♡</span>Here to help</div>
  </div></div>
  <section class="section"><div class="container">
    <div class="section-heading"><div><p class="eyebrow">Shop by category</p><h2>Find what your project needs</h2><p>Browse our essentials, all in one place.</p></div><a class="text-link" href="#/products">All products</a></div>
    <div class="category-grid">${categoriesMarkup}</div>
  </div></section>
  <section class="section section-soft"><div class="container">
    <div class="section-heading"><div><p class="eyebrow">Popular picks</p><h2>Builder favourites</h2><p>Reliable essentials customers come back for.</p></div><a class="text-link" href="#/products">Shop everything</a></div>
    <div class="product-grid">${popular || `<p class="muted">Products will appear here once they are added.</p>`}</div>
  </div></section>
  <section class="section"><div class="container"><div class="cta-band"><div><h2>Let's get your project moving.</h2><p>Talk to our team about availability, prices and your order.</p></div><div class="hero-actions"><a class="button button-orange" href="tel:+233244115408">Call 0244 115408</a><a class="button button-secondary" href="#/contact">Get in touch</a></div></div></div></section>`;
}

function renderProducts(params) {
  const requestedCategory = params.get("category") || "All categories";
  if (categories.includes(requestedCategory)) selectedCategory = requestedCategory;
  const active = products.filter((item) => !item.hidden);
  const filtered = active.filter((item) => {
    const matchesText = `${item.name} ${item.category} ${item.variants?.map((v) => v.name).join(" ") || ""}`.toLowerCase().includes(productSearch.toLowerCase().trim());
    const matchesCategory = selectedCategory === "All categories" || item.category === selectedCategory;
    return matchesText && matchesCategory;
  });
  return `${headerBreadcrumb("Products")}
    <section class="container">
      <div class="page-title"><p class="eyebrow">Our products</p><h1>Materials for every build.</h1><p>Choose your essentials and add them to your cart. Prices are estimates; we'll confirm your order on WhatsApp.</p></div>
      <div class="shop-toolbar"><label class="search-box"><input type="search" id="product-search" placeholder="Search cement, rods, tools..." value="${escapeHTML(productSearch)}" aria-label="Search products"></label><select class="filter-select" id="category-filter" aria-label="Filter by category"><option>All categories</option>${categories.map((category) => `<option ${selectedCategory === category ? "selected" : ""}>${escapeHTML(category)}</option>`).join("")}</select></div>
      <p class="results-count">${filtered.length} ${filtered.length === 1 ? "product" : "products"}${selectedCategory !== "All categories" ? ` in ${escapeHTML(selectedCategory)}` : ""}</p>
      ${filtered.length ? `<div class="product-grid">${filtered.map(productCard).join("")}</div>` : `<div class="empty-state"><h2>No products found</h2><p>Try a different search or category.</p><button class="button button-secondary" type="button" data-reset-search>Clear filters</button></div>`}
    </section>
    <div class="section"></div>`;
}

function getCartLines() {
  return Object.entries(cart).map(([key, quantity]) => {
    const [id, ...variantParts] = key.split("::");
    const variantName = variantParts.join("::");
    const item = products.find((entry) => entry.id === id && !entry.hidden);
    if (!item || Number(quantity) < 1) return null;
    const price = productPrice(item, variantName);
    return { key, item, variantName, quantity: Number(quantity), price, total: price == null ? null : price * Number(quantity) };
  }).filter(Boolean);
}

function cartSummary(lines, showButton = true) {
  const total = lines.reduce((sum, line) => sum + (line.total || 0), 0);
  const unknownCount = lines.filter((line) => line.price == null).length;
  return `<aside class="summary-card"><h2>Order summary</h2><div class="summary-row"><span>Items</span><span>${lines.reduce((sum, line) => sum + line.quantity, 0)}</span></div><div class="summary-row"><span>Price to confirm</span><span>${unknownCount}</span></div><div class="summary-row summary-total"><span>Estimated total</span><span>${money(total)}</span></div>${unknownCount ? `<p class="summary-note">${unknownCount} item${unknownCount === 1 ? " has" : "s have"} no listed price. We'll confirm the price with you.</p>` : ""}${showButton ? `<a class="button" href="#/checkout">Continue to checkout <span aria-hidden="true">→</span></a>` : ""}<p class="summary-note">Delivery fees, if any, are confirmed separately.</p></aside>`;
}

function renderCart() {
  const lines = getCartLines();
  const content = lines.length ? `<div class="cart-layout"><div class="cart-lines">${lines.map((line) => `<article class="cart-line">
    ${imageMarkup(line.item)}
    <div><h3>${escapeHTML(line.item.name)}</h3><p>${line.variantName ? `${escapeHTML(line.variantName)} · ` : ""}${escapeHTML(line.item.unit)}${line.price == null ? " · Price to confirm" : ` · ${money(line.price)} each`}</p><button class="remove-line" type="button" data-remove="${escapeHTML(line.key)}">Remove</button></div>
    <div class="line-controls"><button type="button" aria-label="Decrease quantity" data-change="-1" data-key="${escapeHTML(line.key)}">−</button><span>${line.quantity}</span><button type="button" aria-label="Increase quantity" data-change="1" data-key="${escapeHTML(line.key)}">+</button></div>
    <div class="line-total">${line.total == null ? "Confirm price" : money(line.total)}</div>
  </article>`).join("")}</div>${cartSummary(lines)}</div>` : `<div class="empty-state"><h2>Your cart is waiting</h2><p>Explore the catalogue and add the materials you need.</p><a class="button" href="#/products">Browse products</a></div>`;
  return `${headerBreadcrumb("Your cart")}<section class="container"><div class="page-title"><p class="eyebrow">Your selection</p><h1>Your cart.</h1><p>Review quantities and estimated prices before checkout.</p></div>${content}</section>`;
}

function renderCheckout() {
  const lines = getCartLines();
  if (!lines.length) return `${headerBreadcrumb("Checkout")}<section class="container"><div class="page-title"><h1>Nothing to check out yet.</h1><p>Add some products to your cart to continue.</p></div><a class="button" href="#/products">Browse products</a></section><div class="section"></div>`;
  return `${headerBreadcrumb("Checkout")}<section class="container"><div class="page-title"><p class="eyebrow">Almost there</p><h1>Place your order.</h1><p>Send your order on WhatsApp and our team will confirm your total.</p></div>
    <div class="checkout-layout"><form class="form-card" id="checkout-form" novalidate><h2>Your details</h2><div class="form-grid">
      <div class="form-field"><label for="customer-name">Full name *</label><input id="customer-name" name="name" autocomplete="name" required maxlength="100" placeholder="Your name"></div>
      <div class="form-field"><label for="customer-phone">Phone number *</label><input id="customer-phone" name="phone" type="tel" autocomplete="tel" required maxlength="25" placeholder="e.g. 0244 000000"></div>
      <div class="form-field full"><label for="fulfilment">Delivery or pickup *</label><select id="fulfilment" name="fulfilment" required><option value="">Choose one</option><option value="Delivery">Delivery</option><option value="Pickup">Pickup</option></select></div>
      <div class="form-field full" id="location-field"><label for="customer-location">Delivery location *</label><input id="customer-location" name="location" autocomplete="street-address" maxlength="180" placeholder="Area, landmark or address"><span class="form-hint">Share a nearby landmark to help us find you.</span></div>
      <div class="form-field full"><label for="customer-notes">Order notes <span class="muted">(optional)</span></label><textarea id="customer-notes" name="notes" maxlength="500" placeholder="Anything else we should know?"></textarea></div>
      <div class="form-field full"><button class="button button-orange" type="submit">Place order on WhatsApp <span aria-hidden="true">↗</span></button><span class="form-hint">WhatsApp will open with your order ready to send. Your cart stays saved on this device.</span></div>
    </div></form><div><div class="summary-card"><h2>Order summary</h2><div class="checkout-summary">${lines.map((line) => `<div class="summary-row"><span>${escapeHTML(line.item.name)}${line.variantName ? ` · ${escapeHTML(line.variantName)}` : ""} × ${line.quantity}</span><span>${line.total == null ? "Price to confirm" : money(line.total)}</span></div>`).join("")}</div><div class="summary-row summary-total"><span>Estimated total</span><span>${money(lines.reduce((sum, line) => sum + (line.total || 0), 0))}</span></div><p class="summary-note">Products marked “Price to confirm” are excluded from the estimate. We will confirm their prices with you.</p></div></div></div>
  </section>`;
}

function renderContact() {
  return `${headerBreadcrumb("Contact")}<section class="container"><div class="page-title"><p class="eyebrow">We're here to help</p><h1>Let's talk building.</h1><p>Questions about a product or an order? Our team is happy to help.</p></div>
    <div class="contact-grid"><article class="contact-card"><span class="category-icon">☎</span><h2>Call our team</h2><p>Give us a call to check prices, availability and delivery options.</p><a class="contact-number" href="tel:+233244115408">0244 115408</a><a class="contact-number" href="tel:+233547269414">0547 269414</a></article>
    <article class="contact-card"><span class="category-icon">◉</span><h2>Message us on WhatsApp</h2><p>Send a message and we'll get back to you about your building supplies.</p><a class="button" href="https://wa.me/233244115408" target="_blank" rel="noopener">Chat on WhatsApp ↗</a></article>
    <article class="contact-card"><span class="category-icon">⌖</span><h2>Find us in Obuasi</h2><p>Box 395, Obuasi<br>Dunkwa-Junction, Ghana</p><a class="text-link" href="https://maps.google.com/?q=Obuasi+Dunkwa-Junction+Ghana" target="_blank" rel="noopener">Open directions</a></article>
    <article class="contact-card"><span class="category-icon">◷</span><h2>Need a product price?</h2><p>Some products change in price. Contact us and we'll confirm today's price before you order.</p><a class="button button-secondary" href="#/products">Browse products</a></article></div>
  </section>`;
}

function renderAdmin() {
  const visibleForAdmin = products.filter((item) => `${item.name} ${item.category}`.toLowerCase().includes(adminSearch.toLowerCase()));
  const edited = products.find((item) => item.id === editingId);
  const priceText = edited?.price == null ? "" : edited.price;
  const variantsText = edited?.variants?.map((variant) => `${variant.name}|${variant.price == null ? "call" : variant.price}`).join("\n") || "";
  return `${headerBreadcrumb("Admin preview")}<section class="container"><div class="page-title"><p class="eyebrow">Catalogue management</p><h1>Products admin.</h1><p>Manage this browser's saved catalogue.</p></div>
    <div class="admin-notice"><strong>Frontend preview only:</strong> product edits are stored on this device and are not shared with customers on other devices. This page has no login or server-side access control, and must not be used to manage a live store until a secure backend is connected. Pexels photo search also requires a server-side API key, so it is not available in this frontend-only version.</div>
    <div class="admin-layout"><form class="form-card" id="product-form"><h2>${edited ? "Edit product" : "Add a product"}</h2><input type="hidden" name="id" value="${escapeHTML(edited?.id || "")}">
      <div class="form-grid">
        <div class="form-field full"><label for="admin-name">Product name *</label><input id="admin-name" name="name" required maxlength="100" value="${escapeHTML(edited?.name || "")}" placeholder="e.g. Portland cement"></div>
        <div class="form-field"><label for="admin-category">Category *</label><select id="admin-category" name="category" required>${categories.map((category) => `<option ${edited?.category === category ? "selected" : ""}>${escapeHTML(category)}</option>`).join("")}</select></div>
        <div class="form-field"><label for="admin-unit">Unit *</label><input id="admin-unit" name="unit" required maxlength="40" value="${escapeHTML(edited?.unit || "")}" placeholder="bag, sheet, piece"></div>
        <div class="form-field"><label for="admin-price">Price (GH₵)</label><input id="admin-price" name="price" inputmode="decimal" value="${escapeHTML(priceText)}" placeholder="Leave blank for call for price"></div>
        <div class="form-field"><label for="admin-stock">Availability</label><select id="admin-stock" name="inStock"><option value="true" ${edited?.inStock !== false ? "selected" : ""}>In stock</option><option value="false" ${edited?.inStock === false ? "selected" : ""}>Unavailable</option></select></div>
        <div class="form-field full"><label for="admin-variants">Variants <span class="muted">(optional)</span></label><textarea id="admin-variants" name="variants" placeholder="Black|60&#10;Silver|45">${escapeHTML(variantsText)}</textarea><span class="form-hint">One per line: variant name|price. Write “call” for a price to confirm.</span></div>
        <div class="form-field full"><label for="admin-image-url">Product image URL</label><input id="admin-image-url" name="image" type="url" value="${escapeHTML(edited?.image || "")}" placeholder="https://..."></div>
        <div class="form-field full"><label class="upload-label">Or choose an image from this device<input id="admin-image-file" type="file" accept="image/*"><span>Choose image</span></label><span class="file-name">${selectedUpload ? "Image selected" : "No new image selected"}</span></div>
        <div class="form-field full"><label><input type="checkbox" name="popular" ${edited?.popular ? "checked" : ""}> Show in popular picks</label></div>
        <div class="form-field full"><div class="hero-actions"><button class="button" type="submit">${edited ? "Save changes" : "Add product"}</button>${edited ? `<button class="button button-secondary" type="button" data-cancel-edit>Cancel</button>` : ""}</div></div>
      </div>
    </form>
    <section><div class="admin-list-title"><h2>Product list (${products.length})</h2><input id="admin-search" type="search" value="${escapeHTML(adminSearch)}" placeholder="Search products" aria-label="Search admin products"></div><div class="admin-products">${visibleForAdmin.map((item) => `<article class="admin-product-row">${imageMarkup(item)}<div><strong>${escapeHTML(item.name)}${item.hidden ? " · Hidden" : ""}</strong><small>${escapeHTML(item.category)} · ${item.price == null ? "Price to confirm" : money(item.price)}</small></div><div class="admin-row-actions"><button type="button" data-edit="${escapeHTML(item.id)}">Edit</button><button type="button" data-toggle-hidden="${escapeHTML(item.id)}">${item.hidden ? "Show" : "Hide"}</button><button class="danger" type="button" data-delete="${escapeHTML(item.id)}">Delete</button></div></article>`).join("") || `<p class="muted">No matching products.</p>`}</div>
      <form class="form-card category-create" id="category-form"><h2>Manage categories</h2><div class="category-create-row"><input name="category" required maxlength="40" placeholder="New category name" aria-label="New category name"><button class="button button-small" type="submit">Add category</button></div></form>
      <div class="category-admin-list">${categories.map((category) => `<form class="category-admin-row" data-category-edit><input type="hidden" name="original" value="${escapeHTML(category)}"><input name="name" required maxlength="40" value="${escapeHTML(category)}" aria-label="Category name"><button class="button button-small button-secondary" type="submit">Save</button><button class="button button-small button-secondary danger" type="button" data-delete-category="${escapeHTML(category)}">Delete</button></form>`).join("")}</div>
    </section></div>
  </section>`;
}

function render() {
  const { path, params } = getRoute();
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${path}`);
  });
  if (path === "/products") app.innerHTML = renderProducts(params);
  else if (path === "/cart") app.innerHTML = renderCart();
  else if (path === "/checkout") app.innerHTML = renderCheckout();
  else if (path === "/contact") app.innerHTML = renderContact();
  else if (path === "/admin") app.innerHTML = renderAdmin();
  else app.innerHTML = renderHome();
  updateCartCount();
}

function addToCart(id, button) {
  const item = products.find((entry) => entry.id === id && !entry.hidden);
  if (!item || item.inStock === false) return;
  const qtyInput = document.querySelector(`[data-qty-for="${CSS.escape(id)}"]`);
  const quantity = Math.min(99, Math.max(1, parseInt(qtyInput?.value || "1", 10) || 1));
  const variant = document.querySelector(`[data-variant-for="${CSS.escape(id)}"]`)?.value || "";
  const key = `${id}::${variant}`;
  cart[key] = (Number(cart[key]) || 0) + quantity;
  if (persistCart()) {
    const original = button.textContent;
    button.textContent = "Added ✓";
    setTimeout(() => { if (button.isConnected) button.textContent = original; }, 1200);
    showToast(`${quantity} × ${item.name} added to your cart.`);
  }
}

function setQuantity(key, delta) {
  const next = (Number(cart[key]) || 0) + delta;
  if (next < 1) delete cart[key];
  else cart[key] = Math.min(99, next);
  persistCart();
  render();
}

function createWhatsAppMessage(form) {
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const fulfilment = String(data.get("fulfilment") || "");
  const locationValue = fulfilment === "Pickup"
    ? "Tawiah Ventures, Box 395, Obuasi Dunkwa-Junction"
    : String(data.get("location") || "").trim();
  const notes = String(data.get("notes") || "").trim();
  const lines = getCartLines();
  if (!name || !phone || !fulfilment || !lines.length || (fulfilment === "Delivery" && !locationValue)) {
    showToast("Please complete your name, phone, fulfilment and delivery location.", true);
    return;
  }
  const total = lines.reduce((sum, line) => sum + (line.total || 0), 0);
  const itemLines = lines.map((line) => {
    const variant = line.variantName ? `, ${line.variantName}` : "";
    if (line.price == null) return `${line.item.name}${variant}, ${line.quantity} x price to confirm = price to confirm`;
    return `${line.item.name}${variant}, ${line.quantity} x ${money(line.price)} = ${money(line.total)}`;
  }).join("\n");
  const message = `Hello Tawiah Ventures, I would like to order:\n\n${itemLines}\n\nEstimated total: ${money(total)}\n\nName: ${name}\nPhone: ${phone}\nDelivery/pickup: ${fulfilment}\nLocation: ${locationValue}\nNotes: ${notes || "None"}\n\nPlease confirm the total price of all my goods.`;
  window.open(`https://wa.me/233244115408?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

function parseVariants(raw) {
  return raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => {
    const [nameRaw, priceRaw, ...extra] = line.split("|");
    const name = nameRaw.trim();
    if (!name || extra.length) throw new Error("Enter each variant as name|price, one per line.");
    const price = priceRaw?.trim().toLowerCase();
    if (!price || price === "call" || price === "call for price") return { name, price: null };
    const parsed = Number(price);
    if (!Number.isFinite(parsed) || parsed < 0) throw new Error(`Enter a valid price for variant “${name}”.`);
    return { name, price: parsed };
  });
}

app.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.matches("[data-add]")) addToCart(target.dataset.add, target);
  else if (target.matches("[data-change]")) setQuantity(target.dataset.key, Number(target.dataset.change));
  else if (target.matches("[data-remove]")) {
    delete cart[target.dataset.remove];
    persistCart();
    render();
    showToast("Item removed from your cart.");
  } else if (target.matches("[data-reset-search]")) {
    productSearch = "";
    selectedCategory = "All categories";
    render();
  } else if (target.matches("[data-edit]")) {
    editingId = target.dataset.edit;
    selectedUpload = "";
    render();
    document.querySelector("#admin-name")?.focus();
  } else if (target.matches("[data-cancel-edit]")) {
    editingId = null;
    selectedUpload = "";
    render();
  } else if (target.matches("[data-toggle-hidden]")) {
    const item = products.find((entry) => entry.id === target.dataset.toggleHidden);
    if (item) {
      item.hidden = !item.hidden;
      if (persistProducts()) render();
    }
  } else if (target.matches("[data-delete]")) {
    const item = products.find((entry) => entry.id === target.dataset.delete);
    if (item && window.confirm(`Delete “${item.name}” from this browser's catalogue?`)) {
      products = products.filter((entry) => entry.id !== item.id);
      Object.keys(cart).filter((key) => key.startsWith(`${item.id}::`)).forEach((key) => delete cart[key]);
      persistProducts();
      persistCart();
      render();
      showToast("Product deleted.");
    }
  } else if (target.matches("[data-delete-category]")) {
    const category = target.dataset.deleteCategory;
    if (products.some((item) => item.category === category)) {
      showToast("Move or delete this category's products before removing it.", true);
      return;
    }
    if (window.confirm(`Delete the “${category}” category?`)) {
      categories = categories.filter((entry) => entry !== category);
      if (selectedCategory === category) selectedCategory = "All categories";
      if (persistCategories()) render();
    }
  }
});

app.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.classList.contains("catalog-image")) return;
  const placeholder = document.createElement("div");
  placeholder.className = "product-placeholder";
  const title = document.createElement("strong");
  title.textContent = image.alt;
  const subtitle = document.createElement("small");
  subtitle.textContent = "Product photo coming soon";
  placeholder.append(title, subtitle);
  image.replaceWith(placeholder);
}, true);

app.addEventListener("input", (event) => {
  if (event.target.id === "product-search") {
    const position = event.target.selectionStart;
    productSearch = event.target.value;
    const { params } = getRoute();
    render();
    const input = document.querySelector("#product-search");
    input.focus();
    input.setSelectionRange(position, position);
  } else if (event.target.id === "admin-search") {
    const position = event.target.selectionStart;
    adminSearch = event.target.value;
    render();
    const input = document.querySelector("#admin-search");
    input.focus();
    input.setSelectionRange(position, position);
  } else if (event.target.id === "admin-image-file") {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please choose an image file.", true);
      event.target.value = "";
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast("Choose an image under 2 MB for browser storage.", true);
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      selectedUpload = String(reader.result);
      document.querySelector(".file-name").textContent = file.name;
    };
    reader.onerror = () => showToast("Could not read that image. Try another file.", true);
    reader.readAsDataURL(file);
  }
});

app.addEventListener("change", (event) => {
  if (event.target.id === "category-filter") {
    selectedCategory = event.target.value;
    render();
  } else if (event.target.id === "fulfilment") {
    const locationField = document.querySelector("#location-field");
    const locationInput = document.querySelector("#customer-location");
    const isPickup = event.target.value === "Pickup";
    locationField.classList.toggle("hidden", isPickup);
    locationInput.required = !isPickup && event.target.value === "Delivery";
  }
});

app.addEventListener("submit", (event) => {
  if (!(event.target instanceof HTMLFormElement)) return;
  if (event.target.matches("#checkout-form")) {
    event.preventDefault();
    if (!event.target.reportValidity()) return;
    createWhatsAppMessage(event.target);
  } else if (event.target.matches("#product-form")) {
    event.preventDefault();
    const form = event.target;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const id = String(data.get("id") || "");
    const name = String(data.get("name") || "").trim();
    const category = String(data.get("category") || "");
    const unit = String(data.get("unit") || "").trim();
    const priceRaw = String(data.get("price") || "").trim();
    const variantsRaw = String(data.get("variants") || "");
    let price = null;
    if (priceRaw) {
      price = Number(priceRaw);
      if (!Number.isFinite(price) || price < 0) {
        showToast("Enter a valid price or leave it blank for price to confirm.", true);
        return;
      }
    }
    let variants;
    try {
      variants = parseVariants(variantsRaw);
    } catch (error) {
      showToast(error.message, true);
      return;
    }
    const existing = products.find((item) => item.id === id);
    const image = selectedUpload || String(data.get("image") || "").trim() || existing?.image || "";
    const record = {
      id: existing?.id || `product-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name, category, unit, price, variants, image,
      inStock: data.get("inStock") === "true",
      hidden: existing?.hidden || false,
      popular: data.get("popular") === "on"
    };
    if (existing) products = products.map((item) => item.id === id ? record : item);
    else products.unshift(record);
    if (persistProducts()) {
      editingId = null;
      selectedUpload = "";
      render();
      showToast(existing ? "Product changes saved on this device." : "Product added on this device.");
    }
  } else if (event.target.matches("#category-form")) {
    event.preventDefault();
    const name = String(new FormData(event.target).get("category") || "").trim();
    if (!name || categories.some((category) => category.toLowerCase() === name.toLowerCase())) {
      showToast("Enter a new category name that is not already in use.", true);
      return;
    }
    categories.push(name);
    if (persistCategories()) {
      render();
      showToast("Category added on this device.");
    }
  } else if (event.target.matches("[data-category-edit]")) {
    event.preventDefault();
    const data = new FormData(event.target);
    const original = String(data.get("original") || "");
    const name = String(data.get("name") || "").trim();
    if (!name || categories.some((category) => category !== original && category.toLowerCase() === name.toLowerCase())) {
      showToast("Enter a different category name.", true);
      return;
    }
    categories = categories.map((category) => category === original ? name : category);
    products = products.map((item) => item.category === original ? { ...item, category: name } : item);
    if (selectedCategory === original) selectedCategory = name;
    if (persistCategories() && persistProducts()) {
      render();
      showToast("Category updated on this device.");
    }
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("hashchange", () => {
  if (getRoute().path !== "/products") {
    productSearch = "";
    selectedCategory = "All categories";
  }
  if (getRoute().path !== "/admin") {
    editingId = null;
    adminSearch = "";
    selectedUpload = "";
  }
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelector("#year").textContent = new Date().getFullYear();
render();
