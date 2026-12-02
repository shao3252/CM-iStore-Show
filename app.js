const BUSINESS_PHONE = "255799178372";
const SUPABASE_URL = "https://ztavhrndhlkuanfmmgxe.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_sP4VyUqO0pj-EAW0s0fCnA_sQyPnyRL";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const translations = {
  sw: {
    announcement:"DUKA LA SIMU ZA KISASA ✦ TANZANIA",brandSub:"DUKA LA SIMU",navShop:"Simu zetu",navWhy:"Kwa nini sisi",navContact:"Mawasiliano",whatsappUs:"Wasiliana nasi",
    heroEyebrow:"SIMU UNAYOITAKA INAANZIA HAPA",heroTitle:"Chagua simu<br>inayoendana <em>na wewe.</em>",heroText:"Gundua simu mbalimbali, linganisha bei za mpya na used, kisha wasiliana nasi moja kwa moja kabla ya kununua.",explore:"Tazama simu",talkTeam:"Ongea nasi",heroNote:"Huduma nzuri · Bei wazi · Tanzania",collection:"MKUSANYIKO WETU",artCaption:"TEKNOLOJIA INAYOKUVUTIA",artSub:"Chaguo bora. Bei zilizo wazi.",
    trust1:"Simu mpya na used",trust2:"Bei kwa TSh",trust3:"Huduma kupitia WhatsApp",trust4:"Msaada wa kuchagua simu",showroom:"DUKA LETU",catalogTitle:"Gundua <em>mkusanyiko.</em>",catalogText:"Tafuta chapa unayoipenda, angalia hali ya simu na uliza kuhusu upatikanaji.",phonesListed:"SIMU ZILIZOORODHESHWA",searchPlaceholder:"Tafuta chapa au model...",allPhones:"Simu zote",new:"Mpya",used:"Used",allBrands:"Chapa zote",noPhones:"Hakuna simu iliyopatikana",trySearch:"Jaribu kutafuta jina jingine au badili kichujio.",priceNote:"Bei hizi ni mwongozo wa bajeti tu, si bei ya mwisho ya kuuza. Zinatofautiana kulingana na storage, hali ya simu, battery health na upatikanaji. Thibitisha bei nasi kabla ya kununua.",
    needHelp:"UNAHITAJI MSAADA?",contactTitle:"Tukusaidie kupata <em>simu yako.</em>",contactText:"Uliza kuhusu stock, bei za sasa, hali ya simu au model ambayo hujaiona kwenye orodha.",chatWhatsapp:"Tuandikie WhatsApp",rights:"Haki zote zimehifadhiwa.",storeManagement:"USIMAMIZI WA DUKA",adminAccess:"Ingia <em>msimamizi.</em>",adminIntro:"Ingia ili kusimamia orodha ya simu.",username:"Jina la mtumiaji",password:"Nenosiri",continue:"Endelea kwenye dashibodi →",forgot:"Umesahau nenosiri?",secureNote:"Ni akaunti zilizoidhinishwa pekee zinazoweza kusimamia bidhaa.",catalogManager:"Simamia <em>orodha ya simu.</em>",managerIntro:"Mabadiliko yanahifadhiwa Supabase.",brand:"Chapa ya simu",model:"Model ya simu",condition:"Hali ya simu",imageUrl:"Kiungo cha picha",newPrice:"Bajeti ya simu mpya (TSh)",usedPrice:"Bajeti ya simu used (TSh)",availability:"Upatikanaji",details:"Maelezo kamili ya simu",savePhone:"Hifadhi simu kwenye duka +",addPhoneTitle:"Ongeza simu",editingProduct:"Unahariri:",updatePhone:"Hifadhi mabadiliko",edit:"Hariri",updated:"Maelezo ya simu yamebadilishwa.",signOut:"Toka kwenye akaunti",
    askWhatsapp:"Uliza WhatsApp ↗",contact:"Wasiliana WhatsApp",viewPhone:"Tazama taarifa",newPriceShort:"Bei ya kuanzia · Mpya",usedPriceShort:"Bei ya kuanzia · Used",notListed:"Haijawekwa",inStock:"Ipo",outStock:"Imeisha",catalogueOnly:"Katalogi",catalogueStatus:"Katalogi (stock haijathibitishwa)",hiddenStatus:"Ficha bidhaa",newUsed:"Mpya na Used",specAsk:"Tazama maelezo ya simu",noImageYet:"Picha itaongezwa",deleteConfirm:"Una uhakika unataka kuondoa simu hii?",deleteFailed:"Imeshindikana kufuta. Jaribu tena.",loading:"Inapakia orodha ya simu…",loadFailed:"Orodha haijafunguka. Onyesha upya ukurasa au wasiliana nasi.",notFound:"Jina la mtumiaji au nenosiri si sahihi.",noAdmin:"Akaunti hii haina ruhusa ya msimamizi.",signingIn:"Inaingia…",passwordResetSent:"Maelekezo ya kubadili nenosiri yametumwa kwenye barua pepe ya msimamizi.",passwordResetFailed:"Imeshindikana kutuma barua pepe ya kurejesha nenosiri.",saved:"Simu imehifadhiwa.",saveFailed:"Imeshindikana kuhifadhi simu: ",delete:"Futa",noProducts:"Bado hakuna simu zilizoongezwa.",resetTitle:"Weka <em>nenosiri jipya.</em>",resetIntro:"Chagua nenosiri jipya la akaunti yako ya msimamizi.",newPassword:"Nenosiri jipya",confirmPassword:"Rudia nenosiri jipya",savePassword:"Hifadhi nenosiri jipya",resetHint:"Baada ya kuhifadhi, utaombwa kuingia tena.",passwordMismatch:"Nenosiri ulizoandika hazifanani.",passwordShort:"Nenosiri liwe na angalau herufi 8.",passwordUpdated:"Nenosiri limebadilishwa. Ingia tena kwa nenosiri lako jipya.",passwordUpdateFailed:"Imeshindikana kubadili nenosiri. Kiungo kinaweza kuwa kimeisha muda wake. Omba kiungo kipya."
  },
  en: {
    announcement:"PREMIUM SMARTPHONE SHOWROOM ✦ TANZANIA",brandSub:"PHONE SHOWROOM",navShop:"Shop phones",navWhy:"Why choose us",navContact:"Contact",whatsappUs:"WhatsApp us",
    heroEyebrow:"YOUR NEXT PHONE STARTS HERE",heroTitle:"Find the phone<br>that <em>fits your life.</em>",heroText:"Explore smartphones, compare new and used prices, then contact us directly before you buy.",explore:"Explore phones",talkTeam:"Talk to our team",heroNote:"Great service · Clear prices · Tanzania",collection:"OUR COLLECTION",artCaption:"TECHNOLOGY THAT INSPIRES",artSub:"Great choices. Clear prices.",
    trust1:"New and used phones",trust2:"Prices in TSh",trust3:"Direct WhatsApp support",trust4:"Help choosing your phone",showroom:"THE SHOWROOM",catalogTitle:"Explore the <em>collection.</em>",catalogText:"Find your preferred brand, check phone condition and ask about availability.",phonesListed:"PHONES LISTED",searchPlaceholder:"Search brand or model...",allPhones:"All phones",new:"New",used:"Used",allBrands:"All brands",noPhones:"No phones found",trySearch:"Try another search or choose a different filter.",priceNote:"These ranges are budget guidance, not final selling prices. They vary by storage, condition, battery health and availability. Please confirm the current price with us before buying.",
    needHelp:"NEED A HAND?",contactTitle:"Let’s find your <em>next phone.</em>",contactText:"Ask about stock, current prices, condition or a model you cannot find in the list.",chatWhatsapp:"Chat on WhatsApp",rights:"All rights reserved.",storeManagement:"STORE MANAGEMENT",adminAccess:"Admin <em>access.</em>",adminIntro:"Sign in to manage the phone catalogue.",username:"Username",password:"Password",continue:"Continue to dashboard →",forgot:"Forgot password?",secureNote:"Only approved accounts can manage products.",catalogManager:"Manage the <em>phone catalogue.</em>",managerIntro:"Changes are saved to Supabase.",brand:"Phone brand",model:"Phone model",condition:"Phone condition",imageUrl:"Image URL",newPrice:"New phone budget range (TSh)",usedPrice:"Used phone budget range (TSh)",availability:"Availability",details:"Full phone specifications",savePhone:"Save phone to showroom +",addPhoneTitle:"Add a phone",editingProduct:"Editing:",updatePhone:"Save changes",edit:"Edit",updated:"Phone details updated.",signOut:"Sign out",
    askWhatsapp:"Ask on WhatsApp ↗",contact:"Contact on WhatsApp",viewPhone:"View details",newPriceShort:"Starting price · New",usedPriceShort:"Starting price · Used",notListed:"Not listed",inStock:"In stock",outStock:"Out of stock",catalogueOnly:"Catalogue",catalogueStatus:"Catalogue (stock not confirmed)",hiddenStatus:"Hide product",newUsed:"New & Used",specAsk:"View phone details",noImageYet:"Photo will be added",deleteConfirm:"Are you sure you want to remove this phone?",deleteFailed:"Delete failed. Please try again.",loading:"Loading showroom catalogue…",loadFailed:"Could not load the catalogue. Refresh or contact the store.",notFound:"Username or password is incorrect.",noAdmin:"This account does not have store administrator access.",signingIn:"Signing in…",passwordResetSent:"Password reset instructions have been sent to the admin email.",passwordResetFailed:"Could not send the recovery email. Try again later.",saved:"Phone saved.",saveFailed:"Could not save phone: ",delete:"Delete",noProducts:"No phones have been added yet.",resetTitle:"Set a <em>new password.</em>",resetIntro:"Choose a new password for your store administrator account.",newPassword:"New password",confirmPassword:"Confirm new password",savePassword:"Save new password",resetHint:"After saving, you will be asked to sign in again.",passwordMismatch:"The passwords do not match.",passwordShort:"Password must be at least 8 characters.",passwordUpdated:"Password changed. Sign in again with your new password.",passwordUpdateFailed:"Could not change password. The link may have expired. Request a new link."
  }
};
let language = localStorage.getItem("cmistore-language") || "sw";
let products = [];
let activeCondition = "All";
const pageParams = new URLSearchParams(window.location.search);
const requestedProductCode = (pageParams.get("p") || "").trim().toUpperCase();
let sharedProductId = pageParams.get("product");
document.body.classList.toggle("shared-product-view", Boolean(sharedProductId || requestedProductCode));
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const emptyState = document.getElementById("emptyState");
const t = key => translations[language][key] || translations.en[key] || key;

function applyLanguage() {
  document.documentElement.lang = language;
  document.getElementById("languageSelect").value = language;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = t(el.dataset.i18n);
    if (value.includes("<em>") || value.includes("<br>")) el.innerHTML = value;
    else el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => el.placeholder = t(el.dataset.i18nPlaceholder));
  document.getElementById("brandFilter").options[0].textContent = t("allBrands");
  renderProducts();
}
document.getElementById("languageSelect").addEventListener("change", event => {
  language = event.target.value;
  localStorage.setItem("cmistore-language", language);
  applyLanguage();
});
function money(value) {
  return value === null || value === undefined || value === "" ? null :
    new Intl.NumberFormat(language === "sw" ? "sw-TZ" : "en-TZ", { maximumFractionDigits: 0 }).format(Number(value));
}
function moneyRange(min, max) {
  if (min === null || min === undefined || min === "" || max === null || max === undefined || max === "") return null;
  return "TSh " + money(min) + " – " + money(max);
}
function displayBudget(min, max, previousValue) {
  const range = moneyRange(min, max);
  if (range) return { value: range, previous: false };
  if (previousValue !== null && previousValue !== undefined && previousValue !== "") {
    return { value: "TSh " + money(previousValue), previous: true };
  }
  return null;
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}
function waLink(product) {
  const message = encodeURIComponent((language === "sw" ? "Habari CM-iStore-Show, ninavutiwa na " : "Hello CM-iStore-Show, I am interested in ") + product.brand + " " + product.model + (language === "sw" ? ". Tafadhali thibitisha upatikanaji na bei ya sasa." : ". Please confirm availability and the latest price."));
  return "https://wa.me/" + BUSINESS_PHONE + "?text=" + message;
}
function productUrl(product) {
  return product && product.short_code
    ? "/?p=" + encodeURIComponent(String(product.short_code))
    : "/?product=" + encodeURIComponent(String(product.id));
}
function fallbackPhoneImage(product) {
  const brand = String(product.brand || "").toLowerCase();
  if (brand.includes("apple") || brand.includes("iphone")) return "https://mty.elnuevomundo.com/wp-content/uploads/2025/07/EL-Nuevo-Mundo-Monterrey-CELULARES-JUL-2025-824x1030.jpg";
  if (brand.includes("samsung")) return "https://i.c97.org/ai/611286/aux-1726733283-1726501628-2091.jpg";
  if (brand.includes("google") || brand.includes("pixel")) return "https://i.c97.org/ai/611286/aux-1726733283-1726501628-2091.jpg";
  return "https://prolinkgadgets.co.ke/images/hero-mobile-product.png";
}
function refreshBrands() {
  const selected = brandFilter.value || "All";
  const brands = [...new Set(products.map(p => p.brand).filter(Boolean))].sort();
  brandFilter.innerHTML = '<option value="All">' + escapeHTML(t("allBrands")) + '</option>' +
    brands.map(brand => '<option value="' + escapeHTML(brand) + '">' + escapeHTML(brand) + '</option>').join("");
  brandFilter.value = brands.includes(selected) ? selected : "All";
}
function formatProductSpecs(description) {
  const raw = String(description || "").trim();
  if (!raw) return '<p class="spec-empty">' + (language === "sw" ? "Maelezo ya simu hii yataongezwa hivi karibuni." : "Specifications for this phone will be added soon.") + '</p>';
  const lines = raw.includes("\n") ? raw.split(/\r?\n/) : raw.split(/\s+·\s+/);
  return lines.map(line => {
    const value = line.trim();
    if (!value) return "";
    const colon = value.indexOf(":");
    if (colon > 0) return '<div class="spec-line"><span class="spec-label">' + escapeHTML(value.slice(0, colon)) + '</span><span class="spec-value">' + escapeHTML(value.slice(colon + 1).trim()) + '</span></div>';
    return '<div class="spec-line spec-line-single">' + escapeHTML(value) + '</div>';
  }).join("");
}
function renderProducts() {
  if (!productGrid) return;
  const query = searchInput.value.trim().toLowerCase();
  const brand = brandFilter.value;
  const filtered = products.filter(product => {
    if (sharedProductId && String(product.id) !== String(sharedProductId)) return false;
    const text = [product.brand, product.model, product.description].join(" ").toLowerCase();
    const hasNewBudget = (product.price_new_min != null && product.price_new_max != null) || product.price_new != null;
    const hasUsedBudget = (product.price_used_min != null && product.price_used_max != null) || product.price_used != null;
    const conditionMatch = activeCondition === "All" ||
      activeCondition === "New" && hasNewBudget ||
      activeCondition === "Used" && hasUsedBudget;
    return text.includes(query) && conditionMatch && (brand === "All" || product.brand === brand);
  });
  document.getElementById("productCount").textContent = products.length;
  productGrid.innerHTML = filtered.map(product => {
    const newPrice = displayBudget(product.price_new_min, product.price_new_max, product.price_new), usedPrice = displayBudget(product.price_used_min, product.price_used_max, product.price_used);
    const imageUrl = product.image_url;
    const placeholder = '<div class="image-placeholder"><span>CM</span><small>' + t("noImageYet") + '</small></div>';
    const image = imageUrl
      ? '<img src="' + escapeHTML(imageUrl) + '" alt="' + escapeHTML(product.brand + " " + product.model) + '" loading="lazy" decoding="async" onerror="this.style.display=\'none\';this.nextElementSibling.classList.remove(\'hidden\')"><div class="image-placeholder hidden"><span>' + escapeHTML(String(product.brand || "CM").slice(0,2).toUpperCase()) + '</span><small>' + t("noImageYet") + '</small></div>'
      : placeholder;
    return '<article class="product-card"><div class="product-media"><a class="product-image product-open-link" href="' + productUrl(product) + '" aria-label="' + escapeHTML(t("viewPhone") + " " + product.brand + " " + product.model) + '">' + image + '</a><button class="product-share-button" type="button" data-share-product="' + escapeHTML(String(product.id)) + '" aria-label="' + (language === "sw" ? "Shiriki bidhaa hii" : "Share this product") + '"><span aria-hidden="true">↗</span><span>' + (language === "sw" ? "Shiriki" : "Share") + '</span></button></div>' +
      '<div class="product-info"><div class="product-heading"><h3><a class="product-title-link" href="' + productUrl(product) + '">' + escapeHTML(product.model) + '</a></h3><span class="product-brand">' + escapeHTML(product.brand) + '</span></div>' +
      '<details class="product-specs" ' + (sharedProductId ? "open" : "") + '><summary><span>' + t("specAsk") + '</span></summary><div class="spec-lines">' + formatProductSpecs(product.description) + '</div></details>' +
      '<div class="price-list">' +
      (newPrice ? '<div class="price-row"><span>' + (newPrice.previous ? (language === "sw" ? "Bei ya awali · Mpya" : "Previous price · New") : t("newPriceShort")) + '</span><strong>' + newPrice.value + '</strong></div>' : "") +
      (usedPrice ? '<div class="price-row"><span>' + (usedPrice.previous ? (language === "sw" ? "Bei ya awali · Used" : "Previous price · Used") : t("usedPriceShort")) + '</span><strong>' + usedPrice.value + '</strong></div>' : "") +
      (sharedProductId ? '<div class="price-row product-stock-row"><span>' + (language === "sw" ? "Upatikanaji" : "Availability") + '</span><strong>' + escapeHTML(product.stock_status === "available" ? t("inStock") : product.stock_status === "out_of_stock" ? t("outStock") : t("catalogueStatus")) + '</strong></div>' : "") +
      '</div>' +
      '<div class="card-actions"><a class="button button-view" href="' + productUrl(product) + '">' + t("viewPhone") + '</a><a class="button" href="' + waLink(product) + '" target="_blank" rel="noopener">' + t("contact") + ' ↗</a></div></div></article>';
  }).join("");
  emptyState.classList.toggle("hidden", filtered.length !== 0);
}
async function loadProducts() {
  productGrid.innerHTML = '<p class="security-note">' + t("loading") + '</p>';
  const { data, error } = await db.from("products").select("id,short_code,brand,model,condition,price_new,price_used,price_new_min,price_new_max,price_used_min,price_used_max,currency,stock_status,description,image_url").eq("is_active", true).neq("stock_status", "hidden").order("brand", { ascending: true }).order("model", { ascending: true });
  if (error) {
    productGrid.innerHTML = '<p class="security-note">' + t("loadFailed") + '</p>';
    console.error("Catalogue load failed:", error.message);
    return;
  }
  products = data || [];
  if (requestedProductCode) {
    const match = products.find(item => String(item.short_code || "").toUpperCase() === requestedProductCode);
    sharedProductId = match ? String(match.id) : "__short_code_not_found__";
  }
  if (sharedProductId || requestedProductCode) {
    document.body.classList.add("shared-product-view");
    if (sharedProductId && products.some(item => String(item.id) === String(sharedProductId))) trackSiteEvent("product_view", sharedProductId);
    const sharedProduct = products.find(item => String(item.id) === String(sharedProductId));
    const catalog = document.getElementById("catalog");
    let back = document.getElementById("productBackLink");
    if (!back && catalog) { back = document.createElement("a"); back.id = "productBackLink"; back.className = "product-back-link"; back.href = "/#catalog"; back.textContent = language === "sw" ? "← Rudi kwenye simu zote" : "← Back to all phones"; catalog.insertBefore(back, catalog.firstChild); }
    document.title = sharedProduct ? sharedProduct.brand + " " + sharedProduct.model + " | CM-iStore-Show" : "Simu haijapatikana | CM-iStore-Show";
  }
  refreshBrands();
  renderProducts();
  if (sharedProductId) {
    requestAnimationFrame(() => document.getElementById("catalog").scrollIntoView({ behavior: "smooth", block: "start" }));
  }
}
function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id).classList.add("hidden"); }
async function shareProduct(productId) {
  const product = products.find(item => String(item.id) === String(productId));
  if (!product) return;
  const productCode = String(product.short_code || "").trim().toUpperCase();
  const url = productCode
    ? "https://cmistore.co.tz/?p=" + encodeURIComponent(productCode)
    : "https://cmistore.co.tz/?product=" + encodeURIComponent(String(product.id));
  const title = product.brand + " " + product.model + " | CM-iStore";
  const priceParts = [];
  const newPrice = displayBudget(product.price_new_min, product.price_new_max, product.price_new), usedPrice = displayBudget(product.price_used_min, product.price_used_max, product.price_used);
  if (newPrice) priceParts.push((language === "sw" ? "Mpya" : "New") + ": " + newPrice.value);
  if (usedPrice) priceParts.push("Used: " + usedPrice.value);
  const text = [title, ...priceParts, language === "sw" ? "Tazama taarifa za simu hapa:" : "View phone details here:"].join("\n");
  if (navigator.share) {
    try { await navigator.share({ title, text, url }); }
    catch (error) { if (error && error.name !== "AbortError") console.error("Share failed:", error); }
  } else {
    try {
      await navigator.clipboard.writeText(url);
      alert(language === "sw" ? "Kiungo cha simu kimenakiliwa. Unaweza kukituma popote." : "Phone link copied. You can share it anywhere.");
    } catch (error) {
      window.prompt(language === "sw" ? "Nakili kiungo hiki:" : "Copy this link:", url);
    }
  }
}
productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-share-product]");
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  shareProduct(button.dataset.shareProduct);
});
searchInput.addEventListener("input", renderProducts);
brandFilter.addEventListener("change", renderProducts);
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  activeCondition = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  renderProducts();
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("adminClose").addEventListener("click", () => closeModal("adminModal"));
document.getElementById("dashboardClose").addEventListener("click", async () => {
  await db.auth.signOut(); adminSession = null; closeModal("dashboardModal");
});
const ADMIN_USERNAME = "shaostore";
const ADMIN_EMAIL = "shaolindown2007@gmail.com";
let adminSession = null;
function showLoginError(message) {
  const error = document.getElementById("loginError");
  error.textContent = message; error.classList.remove("hidden");
}
async function loadAdminProducts() {
  const list = document.getElementById("adminList");
  list.innerHTML = '<p class="security-note">' + t("loading") + '</p>';
  const { data, error } = await db.from("products").select("id,brand,model,condition,price_new,price_used,price_new_min,price_new_max,price_used_min,price_used_max,stock_status,description,image_url").order("created_at", { ascending: false });
  if (error) { list.innerHTML = '<p class="form-error">' + t("loadFailed") + '</p>'; console.error(error); return; }
  list.innerHTML = (data || []).map(item => {
    const thumb = item.image_url
      ? '<img src="' + escapeHTML(item.image_url) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">'
      : '<span>' + escapeHTML(String(item.brand || "CM").slice(0,2).toUpperCase()) + '</span>';
    const adminNewPrice = displayBudget(item.price_new_min, item.price_new_max, item.price_new);
    const adminUsedPrice = displayBudget(item.price_used_min, item.price_used_max, item.price_used);
    const priceLine = 'New: ' + (adminNewPrice ? adminNewPrice.value : t("notListed")) + ' · Used: ' + (adminUsedPrice ? adminUsedPrice.value : t("notListed"));
    return '<div class="admin-row"><div class="admin-product"><div class="admin-thumb">' + thumb + '</div><div class="admin-product-copy"><b>' + escapeHTML(item.brand) + ' ' + escapeHTML(item.model) + '</b><small>' + escapeHTML(item.condition) + ' · ' + escapeHTML(item.stock_status) + '</small><small>' + escapeHTML(priceLine) + '</small></div></div><span class="admin-actions"><button class="edit-product" data-edit="' + escapeHTML(item.id) + '" type="button">' + t("edit") + '</button><button class="delete-product" data-delete="' + escapeHTML(item.id) + '" type="button">' + t("delete") + '</button></span></div>';
  }).join("") || '<p class="security-note">' + t("noProducts") + '</p>';
  list.querySelectorAll("[data-edit]").forEach(button => button.addEventListener("click", () => {
    const item = data.find(row => String(row.id) === button.dataset.edit);
    if (!item) return;
    editingProductId = item.id;
    document.getElementById("pBrand").value = item.brand || "";
    document.getElementById("pModel").value = item.model || "";
    document.getElementById("pCondition").value = item.condition || "new";
    document.getElementById("pImage").value = item.image_url || "";
    document.getElementById("pNewMin").value = item.price_new_min ?? "";
    document.getElementById("pNewMax").value = item.price_new_max ?? "";
    document.getElementById("pUsedMin").value = item.price_used_min ?? "";
    document.getElementById("pUsedMax").value = item.price_used_max ?? "";

    document.getElementById("pStock").value = item.stock_status || "catalogue";
    document.getElementById("pDetails").value = item.description || "";
    document.getElementById("productFormTitle").textContent = t("editingProduct") + " " + item.brand + " " + item.model;
    document.getElementById("saveProductButton").textContent = t("updatePhone");
    document.getElementById("cancelEditButton").classList.remove("hidden");
    updateAdminImagePreview();
    document.getElementById("productForm").scrollIntoView({behavior:"smooth",block:"start"});
  }));
  list.querySelectorAll("[data-delete]").forEach(button => button.addEventListener("click", async () => {
    if (!confirm(t("deleteConfirm"))) return;
    const { error: deleteError } = await db.from("products").delete().eq("id", button.dataset.delete);
    if (deleteError) return alert(t("deleteFailed"));
    await loadAdminProducts(); await loadProducts();
  }));
}
let editingProductId = null;
const adminImageInput = document.getElementById("pImage");
const adminImagePreview = document.getElementById("adminImagePreview");
function updateAdminImagePreview() {
  if (!adminImagePreview) return;
  const url = adminImageInput.value.trim();
  if (!url) {
    adminImagePreview.innerHTML = '<span>Picha ya modeli itaonekana hapa</span>';
    return;
  }
  adminImagePreview.innerHTML = '<img src="' + escapeHTML(url) + '" alt="Muonekano wa picha ya simu" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'preview-error\')">';
}
adminImageInput.addEventListener("input", updateAdminImagePreview);
const adminSearchInput = document.getElementById("adminSearch");
adminSearchInput.addEventListener("input", () => {
  const term = adminSearchInput.value.trim().toLowerCase();
  document.querySelectorAll("#adminList .admin-row").forEach(row => {
    row.classList.toggle("hidden", !row.textContent.toLowerCase().includes(term));
  });
});
function resetProductEditor() {
  editingProductId=null;
  document.getElementById("productForm").reset();
  document.getElementById("productFormTitle").textContent=t("addPhoneTitle");
  document.getElementById("saveProductButton").textContent=t("savePhone");
  document.getElementById("cancelEditButton").classList.add("hidden");
  updateAdminImagePreview();
}
let analyticsRefreshTimer = null;
async function openAdminDashboard() {
  openModal("dashboardModal");
  await Promise.all([loadAdminProducts(), loadAnalyticsDashboard()]);
  if (analyticsRefreshTimer) clearInterval(analyticsRefreshTimer);
  analyticsRefreshTimer = window.setInterval(() => {
    if (!document.getElementById("dashboardModal").classList.contains("hidden")) loadAnalyticsDashboard();
  }, 30000);
}
document.getElementById("loginForm").addEventListener("submit", async event => {
  event.preventDefault();
  const submit = event.currentTarget.querySelector('button[type="submit"]');
  const username = document.getElementById("adminUsername").value.trim().toLowerCase();
  const password = document.getElementById("adminPassword").value;
  document.getElementById("loginError").classList.add("hidden");
  if (username !== ADMIN_USERNAME) { showLoginError(t("notFound")); return; }
  submit.disabled = true; submit.textContent = t("signingIn");
  try {
    const { data, error } = await db.auth.signInWithPassword({ email: ADMIN_EMAIL, password });
    if (error || !data.user) {
      console.error("Admin sign-in failed:", error?.message || "No user returned");
      throw new Error(t("notFound"));
    }
    const { data: roleData, error: roleError } = await db.from("user_roles")
      .select("role").eq("user_id", data.user.id).maybeSingle();
    if (roleError) {
      console.error("Admin role check failed:", roleError.message);
      await db.auth.signOut();
      throw new Error("Imeshindikana kuthibitisha ruhusa za admin. Tafadhali jaribu tena.");
    }
    if (!roleData || roleData.role !== "admin") {
      await db.auth.signOut();
      throw new Error(t("noAdmin"));
    }
    adminSession = data.session; document.getElementById("adminPassword").value = "";
    closeModal("adminModal"); await openAdminDashboard();
  } catch (error) { showLoginError(error.message || t("notFound")); }
  finally { submit.disabled = false; submit.textContent = t("continue"); }
});
document.getElementById("forgotPassword").addEventListener("click", async () => {
  const redirectTo = "https://shao3252.github.io/CM-iStore-Show/?reset=1";
  const { error } = await db.auth.resetPasswordForEmail(ADMIN_EMAIL, { redirectTo });
  showLoginError(error ? t("passwordResetFailed") : t("passwordResetSent"));
});
document.getElementById("productForm").addEventListener("submit", async event => {
  event.preventDefault();
  const submit = event.currentTarget.querySelector('button[type="submit"]'); submit.disabled = true;
  const newMin = document.getElementById("pNewMin").value, newMax = document.getElementById("pNewMax").value;
  const usedMin = document.getElementById("pUsedMin").value, usedMax = document.getElementById("pUsedMax").value;
  const condition = document.getElementById("pCondition").value;
  const stock = document.getElementById("pStock").value;
  const pairValid = (min, max) => (min === "" && max === "") || (min !== "" && max !== "" && Number(min) <= Number(max));
  if (!pairValid(newMin, newMax) || !pairValid(usedMin, usedMax)) {
    alert(language === "sw" ? "Jaza bei ya chini na ya juu kwa kila kundi, na bei ya chini isiwe kubwa kuliko ya juu." : "Enter both minimum and maximum for each range; minimum cannot exceed maximum.");
    submit.disabled = false;
    return;
  }
  if (newMin !== "" && usedMin !== "" && Number(newMin) <= Number(usedMin)) {
    alert(language === "sw" ? "Kwa kawaida bei ya simu mpya inapaswa kuwa juu kuliko bei ya used. Hakiki viwango hivyo." : "New phone budget should normally be higher than used. Please review the ranges.");
    submit.disabled = false;
    return;
  }
  const product = {
    brand: document.getElementById("pBrand").value.trim(), model: document.getElementById("pModel").value.trim(), condition,
    price_new_min: newMin === "" ? null : Number(newMin), price_new_max: newMax === "" ? null : Number(newMax),
    price_used_min: usedMin === "" ? null : Number(usedMin), price_used_max: usedMax === "" ? null : Number(usedMax),
    stock_status: stock, description: document.getElementById("pDetails").value.trim(),
    image_url: document.getElementById("pImage").value.trim() || null, is_active: true
  };
  try {
    const wasEditing = Boolean(editingProductId);
    const result = wasEditing ? await db.from("products").update(product).eq("id", editingProductId) : await db.from("products").insert(product);
    if (result.error) throw result.error;
    resetProductEditor(); alert(t(wasEditing ? "updated" : "saved")); await loadAdminProducts(); await loadProducts();
  } catch (error) { alert(t("saveFailed") + (error.message || "Please check the details.")); console.error(error); }
  finally { submit.disabled = false; }
});
document.getElementById("cancelEditButton").addEventListener("click", resetProductEditor);
document.getElementById("adminLogout").addEventListener("click", async () => {
  await db.auth.signOut(); adminSession = null; closeModal("dashboardModal");
});
const adminRequested = new URLSearchParams(window.location.search).get("admin") === "1";
const normalizedPath = window.location.pathname.toLowerCase();
const isStoreAdminPath = normalizedPath.includes("/storeadmin/") || normalizedPath.endsWith("/storeadmin");
const ADMIN_ENTRY_URL = "https://shao3252.github.io/CM-iStore-Show/?admin=1";

async function restoreAdminSession() {
  const { data: sessionData } = await db.auth.getSession();
  const session = sessionData?.session;
  if (!session) return;
  const { data: roleData, error } = await db.from("user_roles")
    .select("role").eq("user_id", session.user.id).maybeSingle();
  if (!error && roleData?.role === "admin") {
    adminSession = session;
    closeModal("adminModal");
    await openAdminDashboard();
  }
}

if (isStoreAdminPath && !adminRequested) {
  window.location.replace(ADMIN_ENTRY_URL);
} else if (adminRequested) {
  openModal("adminModal");
  restoreAdminSession().catch(error => console.error("Admin session restore failed:", error));
}

const resetForm = document.getElementById("passwordResetForm");
const resetError = document.getElementById("passwordResetError");
function showPasswordReset() {
  openModal("passwordResetModal");
  closeModal("adminModal");
}
function showResetError(message) {
  resetError.textContent = message;
  resetError.classList.remove("hidden");
}
db.auth.onAuthStateChange((event, session) => {
  if (event === "PASSWORD_RECOVERY" && session) {
    setTimeout(showPasswordReset, 0);
  }
});
if (new URLSearchParams(window.location.search).get("reset") === "1" ||
    new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery") {
  db.auth.getSession().then(({ data }) => {
    if (data.session) showPasswordReset();
    else showResetError(t("passwordUpdateFailed"));
  });
}
resetForm.addEventListener("submit", async event => {
  event.preventDefault();
  resetError.classList.add("hidden");
  const password = document.getElementById("newAdminPassword").value;
  const confirmation = document.getElementById("confirmAdminPassword").value;
  if (password.length < 8) return showResetError(t("passwordShort"));
  if (password !== confirmation) return showResetError(t("passwordMismatch"));
  const submit = resetForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  try {
    const { error } = await db.auth.updateUser({ password });
    if (error) throw error;
    await db.auth.signOut({ scope: "global" });
    history.replaceState(null, document.title, window.location.pathname);
    closeModal("passwordResetModal");
    openModal("adminModal");
    alert(t("passwordUpdated"));
  } catch (error) {
    showResetError(t("passwordUpdateFailed"));
    console.error("Password update failed:", error.message);
  } finally {
    submit.disabled = false;
  }
});


const ANALYTICS_ENDPOINT = SUPABASE_URL + "/functions/v1/site-analytics";
function getVisitorId() {
  let id = sessionStorage.getItem("cmistore-visitor-id");
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, ch => {
      const n = Math.random() * 16 | 0; return (ch === "x" ? n : (n & 3 | 8)).toString(16);
    });
    sessionStorage.setItem("cmistore-visitor-id", id);
  }
  return id;
}
async function trackSiteEvent(eventType, productId = null) {
  try {
    await fetch(ANALYTICS_ENDPOINT, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        visitor_id: getVisitorId(), event_type: eventType,
        page_path: window.location.pathname + window.location.hash,
        product_id: productId
      }), keepalive: true
    });
  } catch (error) { console.debug("Site analytics unavailable:", error); }
}
function startSiteAnalytics() {
  if (adminRequested || isStoreAdminPath || new URLSearchParams(location.search).has("reset")) return;
  trackSiteEvent("page_view");
  window.setInterval(() => {
    if (document.visibilityState === "visible") trackSiteEvent("heartbeat");
  }, 30000);
}
async function loadAnalyticsDashboard() {
  const liveEl = document.getElementById("analyticsLive");
  const todayEl = document.getElementById("analyticsToday");
  const viewsEl = document.getElementById("analyticsViews");
  const monthEl = document.getElementById("analyticsMonth");
  const popularEl = document.getElementById("analyticsPopular");
  const updatedEl = document.getElementById("analyticsUpdated");
  const trendEl = document.getElementById("analyticsTrend");
  if (!liveEl) return;
  [liveEl,todayEl,viewsEl,monthEl].forEach(el => el.textContent = "…");
  popularEl.textContent = "Inapakia…";
  const now = new Date();
  const twoMinutesAgo = new Date(now.getTime() - 2 * 60 * 1000).toISOString();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
  const monthStart = new Date(now.getTime() - 30 * 86400000).toISOString();
  const [activeResult, eventsResult] = await Promise.all([
    db.from("site_active_visitors").select("visitor_id").gte("last_seen", twoMinutesAgo),
    db.from("site_analytics_events").select("event_type,product_id,created_at").gte("created_at", monthStart).order("created_at", {ascending:false}).limit(5000)
  ]);
  if (activeResult.error || eventsResult.error) {
    [liveEl,todayEl,viewsEl,monthEl].forEach(el => el.textContent = "—");
    popularEl.textContent = "Imeshindikana kupakia takwimu. Hakiki ruhusa za admin.";
    console.error("Analytics load failed:", activeResult.error || eventsResult.error);
    return;
  }
  const events = eventsResult.data || [];
  const todayEvents = events.filter(item => item.created_at >= todayStart);
  liveEl.textContent = new Set((activeResult.data || []).map(item => item.visitor_id)).size;
  todayEl.textContent = new Set(todayEvents.map(item => item.visitor_id)).size;
  viewsEl.textContent = todayEvents.filter(item => item.event_type === "page_view").length;
  monthEl.textContent = new Set(events.map(item => item.visitor_id)).size;
  if (trendEl) {
    const days = Array.from({length:7}, (_,i) => { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (6-i)); return d; });
    const dayCounts = days.map(day => {
      const key = day.toLocaleDateString("en-CA");
      const ids = new Set(events.filter(item => new Date(item.created_at).toLocaleDateString("en-CA") === key).map(item => item.visitor_id));
      return {label: day.toLocaleDateString("sw-TZ", {weekday:"short"}), count: ids.size};
    });
    const maxCount = Math.max(1, ...dayCounts.map(item => item.count));
    trendEl.innerHTML = dayCounts.map(item => '<div class="analytics-day"><span>'+item.label+'</span><div class="analytics-bar-track"><i style="width:'+Math.max(item.count ? 5 : 0, item.count/maxCount*100)+'%"></i></div><b>'+item.count+'</b></div>').join("");
  }
  const counts = {};
  events.filter(item => item.event_type === "product_view" && item.product_id).forEach(item => {
    counts[item.product_id] = (counts[item.product_id] || 0) + 1;
  });
  const top = Object.entries(counts).sort((x,y) => y[1]-x[1]).slice(0,5);
  const { data: phoneRows } = top.length ? await db.from("products").select("id,brand,model").in("id", top.map(row => row[0])) : {data:[]};
  const phoneMap = new Map((phoneRows || []).map(phone => [phone.id, phone]));
  popularEl.innerHTML = top.length ? top.map(([id,count],index) => {
    const phone = phoneMap.get(id);
    return '<div class="analytics-popular-row"><span>'+(index+1)+'. '+escapeHTML(phone ? phone.brand+" "+phone.model : "Simu iliyoondolewa")+'</span><b>'+count+'</b></div>';
  }).join("") : "Bado hakuna simu zilizotazamwa kupitia link zake.";
  updatedEl.textContent = "Imesasishwa: " + now.toLocaleTimeString("sw-TZ", {hour:"2-digit",minute:"2-digit"});
}

applyLanguage();
startSiteAnalytics();
loadProducts();
