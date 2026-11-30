const BUSINESS_PHONE = "255799178372";
const STORAGE_KEY = "cm-istore-show-products-v1";

// Starter catalogue is intentionally empty: add only phones you actually have and confirm their prices.
const starterProducts = [];

let products = loadProducts();
let activeCondition = "All";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const emptyState = document.getElementById("emptyState");

function loadProducts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : starterProducts;
  } catch {
    return starterProducts;
  }
}
function saveProducts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}
function money(value) {
  return value === null || value === undefined || value === "" ? null :
    new Intl.NumberFormat("en-TZ", { maximumFractionDigits: 0 }).format(Number(value));
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}
function waLink(product) {
  const message = encodeURIComponent("Hello CM-iStore-Show, I am interested in " + product.brand + " " + product.model + ". Please confirm availability and the latest price.");
  return "https://wa.me/" + BUSINESS_PHONE + "?text=" + message;
}
function refreshBrands() {
  const selected = brandFilter.value || "All";
  const brands = [...new Set(products.map(p => p.brand).filter(Boolean))].sort();
  brandFilter.innerHTML = '<option value="All">All brands</option>' +
    brands.map(brand => '<option value="' + escapeHTML(brand) + '">' + escapeHTML(brand) + '</option>').join("");
  brandFilter.value = brands.includes(selected) ? selected : "All";
}
function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const brand = brandFilter.value;
  const filtered = products.filter(product => {
    const text = [product.brand, product.model, product.details].join(" ").toLowerCase();
    const conditionMatch = activeCondition === "All" || product.condition === activeCondition || product.condition === "Both";
    return text.includes(query) && conditionMatch && (brand === "All" || product.brand === brand);
  });
  document.getElementById("productCount").textContent = products.length;
  productGrid.innerHTML = filtered.map(product => {
    const newPrice = money(product.newPrice);
    const usedPrice = money(product.usedPrice);
    const image = product.image ? '<img src="' + escapeHTML(product.image) + '" alt="' + escapeHTML(product.brand + " " + product.model) + '" loading="lazy" onerror="this.remove()">' :
      '<span class="image-placeholder">' + escapeHTML(product.brand.slice(0, 2).toUpperCase()) + '</span>';
    const condition = product.condition || (newPrice && usedPrice ? "New & Used" : newPrice ? "New" : "Used");
    return '<article class="product-card"><div class="product-image">' + image +
      '<span class="condition-tag">' + escapeHTML(condition.toUpperCase()) + '</span>' +
      '<span class="stock-tag ' + (product.stock === "Out of Stock" ? "out" : "") + '">' + escapeHTML(product.stock || "In Stock") + '</span></div>' +
      '<div class="product-info"><div class="product-brand">' + escapeHTML(product.brand) + '</div><h3>' + escapeHTML(product.model) + '</h3>' +
      '<div class="product-details">' + escapeHTML(product.details || "Ask us for full specifications") + '</div>' +
      '<div class="price-list"><div class="price-row"><span>New price</span><strong class="' + (newPrice ? "" : "missing") + '">' + (newPrice ? "TSh " + newPrice : "Not listed") + '</strong></div>' +
      '<div class="price-row"><span>Used price</span><strong class="' + (usedPrice ? "" : "missing") + '">' + (usedPrice ? "TSh " + usedPrice : "Not listed") + '</strong></div></div>' +
      '<div class="card-actions"><a class="button" href="' + waLink(product) + '" target="_blank" rel="noopener">Ask on WhatsApp ↗</a></div></div></article>';
  }).join("");
  emptyState.classList.toggle("hidden", filtered.length !== 0);
}
function renderAdminList() {
  const list = document.getElementById("adminList");
  list.innerHTML = products.length ? products.map((p, index) =>
    '<div class="admin-row"><span><b>' + escapeHTML(p.brand + " " + p.model) + '</b><br>New: ' + (money(p.newPrice) ? "TSh " + money(p.newPrice) : "—") + ' · Used: ' + (money(p.usedPrice) ? "TSh " + money(p.usedPrice) : "—") + '</span><button class="delete-product" data-delete="' + index + '">Remove</button></div>'
  ).join("") : '<p class="security-note">No products added yet.</p>';
}
function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id).classList.add("hidden"); }

searchInput.addEventListener("input", renderProducts);
brandFilter.addEventListener("change", renderProducts);
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  activeCondition = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderProducts();
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("adminOpen").addEventListener("click", () => openModal("adminModal"));
document.getElementById("adminClose").addEventListener("click", () => closeModal("adminModal"));
document.getElementById("dashboardClose").addEventListener("click", () => closeModal("dashboardModal"));

// Secure admin authentication is intentionally not faked in a public, browser-only site.
// Connect Supabase/Firebase Auth and a database role before enabling admin access.
document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const error = document.getElementById("loginError");
  error.textContent = "Admin login is not connected yet. A secure database/auth setup is required before accounts can sign in.";
  error.classList.remove("hidden");
});
document.getElementById("productForm").addEventListener("submit", event => {
  event.preventDefault();
  const newPrice = document.getElementById("pNew").value;
  const usedPrice = document.getElementById("pUsed").value;
  if (!newPrice && !usedPrice) {
    alert("Enter at least one price: New or Used.");
    return;
  }
  const brand = document.getElementById("pBrand").value.trim();
  const model = document.getElementById("pModel").value.trim();
  products.unshift({
    brand, model,
    image: document.getElementById("pImage").value.trim(),
    newPrice: newPrice ? Number(newPrice) : null,
    usedPrice: usedPrice ? Number(usedPrice) : null,
    stock: document.getElementById("pStock").value,
    details: document.getElementById("pDetails").value.trim(),
    condition: newPrice && usedPrice ? "New & Used" : newPrice ? "New" : "Used"
  });
  saveProducts();
  refreshBrands();
  renderProducts();
  renderAdminList();
  event.target.reset();
});
document.getElementById("adminList").addEventListener("click", event => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;
  products.splice(Number(button.dataset.delete), 1);
  saveProducts();
  refreshBrands();
  renderProducts();
  renderAdminList();
});
document.getElementById("adminLogout").addEventListener("click", () => closeModal("dashboardModal"));

refreshBrands();
renderProducts();