const BUSINESS_PHONE = "255799178372";

// Public Supabase credentials only. Never place a service-role key in browser code.
const SUPABASE_URL = "https://ztavhrndhlkuanfmmgxe.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_sP4VyUqO0pj-EAW0s0fCnA_sQyPnyRL";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

let products = [];
let activeCondition = "All";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const emptyState = document.getElementById("emptyState");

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
    const text = [product.brand, product.model, product.description].join(" ").toLowerCase();
    const conditionMatch = activeCondition === "All" ||
      activeCondition === "New" && (product.condition === "new" || product.condition === "both") ||
      activeCondition === "Used" && (product.condition === "used" || product.condition === "both");
    return text.includes(query) && conditionMatch && (brand === "All" || product.brand === brand);
  });

  document.getElementById("productCount").textContent = products.length;
  productGrid.innerHTML = filtered.map(product => {
    const newPrice = money(product.price_new);
    const usedPrice = money(product.price_used);
    const image = product.image_url
      ? '<img src="' + escapeHTML(product.image_url) + '" alt="' + escapeHTML(product.brand + " " + product.model) + '" loading="lazy" onerror="this.remove()">'
      : '<span class="image-placeholder">' + escapeHTML(product.brand.slice(0, 2).toUpperCase()) + '</span>';
    const condition = product.condition === "both" ? "New & Used" : product.condition;
    const stockLabel = product.stock_status === "available" ? "In Stock" :
      product.stock_status === "out_of_stock" ? "Out of Stock" : "Catalogue Only";
    const stockClass = product.stock_status === "out_of_stock" ? "out" : "";
    return '<article class="product-card"><div class="product-image">' + image +
      '<span class="condition-tag">' + escapeHTML(String(condition).toUpperCase()) + '</span>' +
      '<span class="stock-tag ' + stockClass + '">' + stockLabel + '</span></div>' +
      '<div class="product-info"><div class="product-brand">' + escapeHTML(product.brand) + '</div><h3>' + escapeHTML(product.model) + '</h3>' +
      '<div class="product-details">' + escapeHTML(product.description || "Ask us for full specifications") + '</div>' +
      '<div class="price-list"><div class="price-row"><span>New price</span><strong class="' + (newPrice ? "" : "missing") + '">' + (newPrice ? "TSh " + newPrice : "Not listed") + '</strong></div>' +
      '<div class="price-row"><span>Used price</span><strong class="' + (usedPrice ? "" : "missing") + '">' + (usedPrice ? "TSh " + usedPrice : "Not listed") + '</strong></div></div>' +
      '<div class="card-actions"><a class="button" href="' + waLink(product) + '" target="_blank" rel="noopener">Ask on WhatsApp ↗</a></div></div></article>';
  }).join("");
  emptyState.classList.toggle("hidden", filtered.length !== 0);
}
async function loadProducts() {
  productGrid.innerHTML = '<p class="security-note">Loading showroom catalogue…</p>';
  const { data, error } = await db.from("products")
    .select("id,brand,model,condition,price_new,price_used,currency,stock_status,description,image_url")
    .eq("is_active", true)
    .neq("stock_status", "hidden")
    .order("brand", { ascending: true })
    .order("model", { ascending: true });

  if (error) {
    productGrid.innerHTML = '<p class="security-note">Could not load the catalogue. Please refresh or contact the store.</p>';
    console.error("Catalogue load failed:", error.message);
    return;
  }
  products = data || [];
  refreshBrands();
  renderProducts();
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

// Admin authentication and write controls stay disabled until the secure Auth flow is added.
document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const error = document.getElementById("loginError");
  error.textContent = "Admin sign-in is being connected securely. The public catalogue is already connected.";
  error.classList.remove("hidden");
});
document.getElementById("adminLogout").addEventListener("click", () => closeModal("dashboardModal"));

loadProducts();
