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
document.getElementById("adminClose").addEventListener("click", () => closeModal("adminModal"));
document.getElementById("dashboardClose").addEventListener("click", () => closeModal("dashboardModal"));

const ADMIN_USERNAME = "shaostore";
const ADMIN_EMAIL = "shaolindown2007@gmail.com";
let adminSession = null;

function showLoginError(message) {
  const error = document.getElementById("loginError");
  error.textContent = message;
  error.classList.remove("hidden");
}
async function loadAdminProducts() {
  const list = document.getElementById("adminList");
  list.innerHTML = '<p class="security-note">Loading products…</p>';
  const { data, error } = await db.from("products")
    .select("id,brand,model,condition,price_new,price_used,stock_status")
    .order("created_at", { ascending: false });
  if (error) {
    list.innerHTML = '<p class="form-error">Could not load products. Check Admin permissions.</p>';
    console.error(error);
    return;
  }
  list.innerHTML = (data || []).map(item =>
    '<div class="admin-row"><span><b>' + escapeHTML(item.brand) + ' ' + escapeHTML(item.model) +
    '</b><br><small>' + escapeHTML(item.condition) + ' · ' + escapeHTML(item.stock_status) +
    '</small></span><button class="delete-product" data-delete="' + escapeHTML(item.id) + '" type="button">Delete</button></div>'
  ).join("") || '<p class="security-note">No products have been added yet.</p>';
  list.querySelectorAll("[data-delete]").forEach(button => button.addEventListener("click", async () => {
    if (!confirm("Delete this phone from the showroom?")) return;
    const { error: deleteError } = await db.from("products").delete().eq("id", button.dataset.delete);
    if (deleteError) return alert("Delete failed. Please try again.");
    await loadAdminProducts();
    await loadProducts();
  }));
}
async function openAdminDashboard() {
  openModal("dashboardModal");
  await loadAdminProducts();
}

document.getElementById("loginForm").addEventListener("submit", async event => {
  event.preventDefault();
  const submit = event.currentTarget.querySelector('button[type="submit"]');
  const username = document.getElementById("adminUsername").value.trim().toLowerCase();
  const password = document.getElementById("adminPassword").value;
  document.getElementById("loginError").classList.add("hidden");
  if (username !== ADMIN_USERNAME) {
    showLoginError("Username or password is incorrect.");
    return;
  }
  submit.disabled = true;
  submit.textContent = "Signing in…";
  try {
    const { data, error } = await db.auth.signInWithPassword({ email: ADMIN_EMAIL, password });
    if (error || !data.user) throw new Error("Username or password is incorrect.");
    const { data: roleData, error: roleError } = await db.from("user_roles")
      .select("role").eq("user_id", data.user.id).maybeSingle();
    if (roleError || !roleData || roleData.role !== "admin") {
      await db.auth.signOut();
      throw new Error("This account does not have store administrator access.");
    }
    adminSession = data.session;
    document.getElementById("adminPassword").value = "";
    closeModal("adminModal");
    await openAdminDashboard();
  } catch (error) {
    showLoginError(error.message || "Could not sign in. Please try again.");
  } finally {
    submit.disabled = false;
    submit.textContent = "Continue to dashboard →";
  }
});

document.getElementById("forgotPassword").addEventListener("click", async () => {
  const { error } = await db.auth.resetPasswordForEmail(ADMIN_EMAIL, {
    redirectTo: window.location.origin + "/Storeadmin/"
  });
  if (error) showLoginError("Could not send the recovery email. Try again later.");
  else showLoginError("Password reset instructions have been sent to the admin email.");
});

document.getElementById("productForm").addEventListener("submit", async event => {
  event.preventDefault();
  const submit = event.currentTarget.querySelector('button[type="submit"]');
  submit.disabled = true;
  const newPrice = document.getElementById("pNew").value;
  const usedPrice = document.getElementById("pUsed").value;
  const condition = document.getElementById("pCondition").value;
  const stock = document.getElementById("pStock").value === "In Stock" ? "available" : "out_of_stock";
  const product = {
    brand: document.getElementById("pBrand").value.trim(),
    model: document.getElementById("pModel").value.trim(),
    condition,
    price_new: newPrice === "" ? null : Number(newPrice),
    price_used: usedPrice === "" ? null : Number(usedPrice),
    stock_status: stock,
    description: document.getElementById("pDetails").value.trim(),
    image_url: document.getElementById("pImage").value.trim() || null,
    is_active: true
  };
  try {
    const { error } = await db.from("products").insert(product);
    if (error) throw error;
    event.currentTarget.reset();
    await loadAdminProducts();
    await loadProducts();
  } catch (error) {
    alert("Could not save phone: " + (error.message || "Please check the details."));
    console.error(error);
  } finally {
    submit.disabled = false;
  }
});

document.getElementById("adminLogout").addEventListener("click", async () => {
  await db.auth.signOut();
  adminSession = null;
  closeModal("dashboardModal");
});
document.getElementById("dashboardClose").addEventListener("click", async () => {
  await db.auth.signOut();
  adminSession = null;
  closeModal("dashboardModal");
});

// GitHub Pages serves this path through the dedicated Storeadmin/index.html route.
if (window.location.searchParams?.get("admin") === "1" || new URLSearchParams(window.location.search).get("admin") === "1") {
  openModal("adminModal");
}

loadProducts();
