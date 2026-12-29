// ============================================================
// DARNA - Application Interactive, Éditeur Visuel & Admin
// ============================================================

const DEFAULT_SITE_CONFIG = {
  brandName: "DARNA",
  slogan: "Les saveurs du Maroc",
  heroTitle: "L'authenticité de la cuisine marocaine, faite maison",
  heroSubtitle: "Je prépare de magnifiques plats à domicile, cuisinés avec soin et générosité. Livraison ou retrait sur place • Paiements : espèces ou carte bancaire avec Wero.",
  heroImage: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=1400&q=80",
  aboutTitle: "Notre savoir-faire",
  aboutText: "Chez DARNA, chaque plat est préparé à la commande avec des produits frais, des épices sélectionnées et le respect des recettes traditionnelles marocaines.",
  primaryColor: "#C05A2B",
  secondaryColor: "#1B4D3E",
  goldColor: "#C9A24B",
  bgColor: "#FBF7F0",
  notificationEmail: (window.DARNA_CONFIG && window.DARNA_CONFIG.ORDER_NOTIFICATION_EMAIL) || "",
  customSections: []
};

const DEFAULT_MENU = [
  // PASTILLAS ET BRICKS
  { id: "p1", name: "Mini pastilla au poulet", category: "PASTILLAS ET BRICKS", price: 3.50, description: "Feuilleté croustillant au poulet épicé, amandes et touche sucrée-salée. Citron en accompagnement.", image: "", available: true, options: ["Citron inclus"] },
  { id: "p2", name: "Mini pastilla aux fruits de mer", category: "PASTILLAS ET BRICKS", price: 4.50, description: "Pastilla fine et dorée garnie aux fruits de mer et vermicelles parfumés. Citron en accompagnement.", image: "", available: true, options: ["Citron inclus"] },
  { id: "p3", name: "Bricks au thon", category: "PASTILLAS ET BRICKS", price: 2.50, description: "Brick croustillante farcie au thon et herbes fraîches. Citron en accompagnement.", image: "", available: true, options: ["Sans œuf", "Option œuf coulant (+0,50 €)"], extraPrice: { "Option œuf coulant (+0,50 €)": 0.50 } },
  { id: "p4", name: "Barquette de 3 bricks au thon", category: "PASTILLAS ET BRICKS", price: 5.00, description: "Trio de bricks croustillantes au thon servies avec citron.", image: "", available: true, options: ["Sans œuf", "Option œuf coulant (+0,50 €)"], extraPrice: { "Option œuf coulant (+0,50 €)": 0.50 } },
  // NEMS
  { id: "n1", name: "Barquette de 5 nems au poulet", category: "NEMS", price: 5.50, description: "Nems dorés au poulet avec sauce servie à côté et feuilles de salade en accompagnement.", image: "", available: true, options: [] },
  // PLATS MAROCAINS
  { id: "m1", name: "Barquette de poulet aux olives", category: "PLATS MAROCAINS", price: 10.00, description: "Poulet mijoté façon tajine avec olives vertes et citron confit.", image: "", available: true, options: [] },
  { id: "m2", name: "Barquette de tajine aux boulettes de viande", category: "PLATS MAROCAINS", price: 10.00, description: "Kefta maison en sauce tomate épicée.", image: "", available: true, options: ["Sans œuf", "Avec œuf"] },
  // ACCOMPAGNEMENTS
  { id: "a1", name: "Barquette de frites", category: "ACCOMPAGNEMENTS", price: 1.50, description: "Frites dorées et croustillantes.", image: "", available: true, options: [] },
  { id: "a2", name: "Quart de pain maison", category: "ACCOMPAGNEMENTS", price: 0.80, description: "Pain marocain moelleux fait maison.", image: "", available: true, options: [] },
  // SOUPES
  { id: "s1", name: "Harira, soupe marocaine", category: "SOUPES", price: 3.50, description: "Soupe traditionnelle riche et parfumée. Deux dattes incluses.", image: "", available: true, options: ["2 dattes incluses"] },
  // PLATS À BASE DE RIZ
  { id: "r1", name: "Barquette de riz au poulet avec une grande cuisse", category: "PLATS À BASE DE RIZ", price: 8.00, description: "Riz savoureux accompagné d'une grande cuisse de poulet, oignons frits et aubergines frites.", image: "", available: true, options: [] },
  // SAUCES MAISON
  { id: "sa1", name: "Sauce piquante maison", category: "SAUCES MAISON", price: 0.50, description: "Sauce relevée préparée maison.", image: "", available: true, options: [] },
  { id: "sa2", name: "Sauce verte non piquante", category: "SAUCES MAISON", price: 0.50, description: "Sauce fraîche aux herbes, douce et parfumée.", image: "", available: true, options: [] },
  { id: "sa3", name: "Sauce verte mayonnaise", category: "SAUCES MAISON", price: 0.50, description: "Onctueuse mayonnaise aux herbes maison.", image: "", available: true, options: [] },
  // SPÉCIALITÉS MAROCAINES
  { id: "sp1", name: "Msemen petit nature", category: "SPÉCIALITÉS MAROCAINES", price: 1.00, description: "Crêpe feuilletée marocaine moelleuse.", image: "", available: true, options: [] },
  { id: "sp2", name: "Msemen farci à la viande hachée", category: "SPÉCIALITÉS MAROCAINES", price: 1.50, description: "Msemen doré farci à la viande hachée épicée.", image: "", available: true, options: [] },
  { id: "sp3", name: "Batbout au poulet", category: "SPÉCIALITÉS MAROCAINES", price: 3.50, description: "Petit pain marocain moelleux garni au poulet savoureux.", image: "", available: true, options: [] },
  // BROCHETTES
  { id: "b1", name: "Barquette de 4 brochettes de blanc de poulet", category: "BROCHETTES", price: 5.50, description: "4 brochettes grillées de blanc de poulet mariné.", image: "", available: true, options: ["Sauce barbecue", "Sauce verte mayonnaise", "Mayonnaise", "Algérienne", "Ketchup"] },
  // SUCRÉ
  { id: "d1", name: "Cinnamon rolls", category: "SUCRÉ – PÂTISSERIES ET DESSERTS", price: 3.00, description: "Roulé moelleux à la cannelle avec glaçage gourmand.", image: "", available: true, options: [] },
  { id: "d2", name: "Cookies", category: "SUCRÉ – PÂTISSERIES ET DESSERTS", price: 2.50, description: "Cookie fondant aux pépites de chocolat.", image: "", available: true, options: [] },
  { id: "d3", name: "Tiramisu", category: "SUCRÉ – PÂTISSERIES ET DESSERTS", price: 3.50, description: "Dessert crémeux et léger fait maison.", image: "", available: true, options: [] }
];

// État global
let state = {
  route: "home",
  selectedCategory: "TOUT",
  editMode: false,
  isAdmin: false,
  adminTab: "orders",
  sitePublished: JSON.parse(localStorage.getItem("darna_site_published") || "null") || { ...DEFAULT_SITE_CONFIG },
  siteDraft: JSON.parse(localStorage.getItem("darna_site_draft") || "null") || { ...DEFAULT_SITE_CONFIG },
  menu: JSON.parse(localStorage.getItem("darna_menu") || "null") || [...DEFAULT_MENU],
  cart: JSON.parse(localStorage.getItem("darna_cart") || "[]"),
  orders: JSON.parse(localStorage.getItem("darna_orders") || "[]"),
  lastOrder: null
};

function currentSite() {
  return state.editMode ? state.siteDraft : state.sitePublished;
}

function applyTheme() {
  const s = currentSite();
  document.documentElement.style.setProperty("--primary", s.primaryColor || "#C05A2B");
  document.documentElement.style.setProperty("--secondary", s.secondaryColor || "#1B4D3E");
  document.documentElement.style.setProperty("--gold", s.goldColor || "#C9A24B");
  document.documentElement.style.setProperty("--bg", s.bgColor || "#FBF7F0");
  const nl = document.getElementById("nav-logo");
  const ns = document.getElementById("nav-slogan");
  if (nl) nl.textContent = s.brandName;
  if (ns) ns.textContent = s.slogan;
  document.body.classList.toggle("edit-mode", state.editMode);
  const et = document.getElementById("editor-topbar"); if (et) et.classList.toggle("hidden", !state.editMode);
}

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 2800);
}

function updateCartBadge() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const d = document.getElementById("cart-badge-desktop");
  const m = document.getElementById("cart-badge-mobile");
  if (d) d.textContent = count;
  if (m) m.textContent = count;
}

function saveData() {
  localStorage.setItem("darna_menu", JSON.stringify(state.menu));
  localStorage.setItem("darna_cart", JSON.stringify(state.cart));
  localStorage.setItem("darna_orders", JSON.stringify(state.orders));
  localStorage.setItem("darna_site_draft", JSON.stringify(state.siteDraft));
  localStorage.setItem("darna_site_published", JSON.stringify(state.sitePublished));
}

function navigate(route) {
  state.route = route;
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

// ---------- RENDU PRINCIPAL ----------
function render() {
  applyTheme();
  updateCartBadge();
  const app = document.getElementById("app");
  if (state.route === "home") app.innerHTML = renderHome();
  else if (state.route === "menu") app.innerHTML = renderMenu();
  else if (state.route === "cart") app.innerHTML = renderCart();
  else if (state.route === "confirm") app.innerHTML = renderConfirm();
  else if (state.route === "admin") app.innerHTML = renderAdmin();
  attachEditableHandlers();
}

// ---------- PAGE ACCUEIL ----------
function renderHome() {
  const s = currentSite();
  const featured = state.menu.filter(i => i.available).slice(0, 4);
  return `
    <section class="relative min-h-[75vh] flex items-center justify-center text-white overflow-hidden">
      <img src="${s.heroImage}" alt="Cuisine marocaine" data-editable="site.heroImage" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/30"></div>
      <div class="relative z-10 max-w-2xl mx-auto px-5 py-16 text-center space-y-5">
        <div class="inline-block px-4 py-1 rounded-full border border-[var(--gold)] bg-black/30 text-[var(--gold)] text-xs uppercase tracking-[0.2em]" data-editable="site.slogan">${s.slogan}</div>
        <h1 class="font-heading text-4xl sm:text-6xl font-bold leading-tight" data-editable="site.brandName">${s.brandName}</h1>
        <h2 class="text-lg sm:text-2xl font-heading italic text-[#FBF7F0]/95" data-editable="site.heroTitle">${s.heroTitle}</h2>
        <p class="text-sm sm:text-base text-[#FBF7F0]/85 max-w-xl mx-auto" data-editable="site.heroSubtitle">${s.heroSubtitle}</p>
        <div class="flex flex-wrap justify-center gap-3 pt-2">
          <button onclick="navigate('menu')" class="px-6 py-3 rounded-full bg-[var(--primary)] hover:opacity-95 text-white font-semibold text-sm shadow-lg">Découvrir notre menu</button>
          <button onclick="navigate('cart')" class="px-6 py-3 rounded-full bg-white/15 backdrop-blur border border-white/40 hover:bg-white/25 text-white font-semibold text-sm">Commander</button>
        </div>
      </div>
    </section>

    <section class="max-w-5xl mx-auto px-4 py-14 text-center space-y-4">
      <h2 class="font-heading text-3xl text-[var(--secondary)]" data-editable="site.aboutTitle">${s.aboutTitle}</h2>
      <div class="w-16 h-0.5 bg-[var(--gold)] mx-auto"></div>
      <p class="text-sm sm:text-base max-w-2xl mx-auto opacity-85 leading-relaxed" data-editable="site.aboutText">${s.aboutText}</p>
    </section>

    <section class="zellige-bg py-12 px-4">
      <div class="max-w-6xl mx-auto space-y-6">
        <div class="flex items-end justify-between">
          <h2 class="font-heading text-2xl sm:text-3xl text-[var(--secondary)]">Nos incontournables</h2>
          <button onclick="navigate('menu')" class="text-xs font-semibold text-[var(--primary)] hover:underline">Voir toute la carte →</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          ${featured.map(item => `
            <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#C9A24B]/20 flex flex-col">
              <div class="h-44 bg-[#EDE3D2] relative overflow-hidden">
                ${item.image ? `<img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" />` : `<div class="w-full h-full flex items-center justify-center text-4xl">🍲</div>`}
              </div>
              <div class="p-4 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <h3 class="font-heading font-bold text-base text-[var(--secondary)]">${item.name}</h3>
                  <p class="text-xs opacity-75 mt-1 line-clamp-2">${item.description}</p>
                </div>
                <div class="flex items-center justify-between pt-2">
                  <span class="font-bold text-[var(--primary)]">${item.price.toFixed(2).replace('.', ',')} €</span>
                  <button onclick="addToCart('${item.id}')" class="px-3 py-1.5 rounded-full bg-[var(--secondary)] text-white text-xs font-medium">+ Ajouter</button>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    ${(s.customSections || []).map((sec, idx) => `
      <section class="max-w-5xl mx-auto px-4 py-10 text-center space-y-3 border-t border-[#C9A24B]/20">
        <h3 class="font-heading text-2xl text-[var(--secondary)]">${sec.title}</h3>
        <p class="text-sm opacity-85 max-w-2xl mx-auto">${sec.text}</p>
        ${state.editMode ? `<button onclick="deleteCustomSection(${idx})" class="text-xs text-rose-600 underline">Supprimer cette section</button>` : ""}
      </section>
    `).join("")}

    ${state.editMode ? `
      <div class="text-center py-6 bg-amber-50 border-t border-amber-200">
        <button onclick="addCustomSection()" class="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-semibold">+ Ajouter une section à l'accueil</button>
      </div>
    ` : ""}
  `;
}

// ---------- PAGE MENU ----------
function renderMenu() {
  const categories = ["TOUT", ...new Set(state.menu.map(i => i.category))];
  const filtered = state.menu.filter(i => i.available && (state.selectedCategory === "TOUT" || i.category === state.selectedCategory));
  return `
    <section class="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div class="text-center space-y-2">
        <h1 class="font-heading text-3xl sm:text-4xl text-[var(--secondary)]">Notre Carte</h1>
        <p class="text-xs sm:text-sm opacity-75">Tous nos plats sont préparés maison à la commande.</p>
      </div>

      <div class="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        ${categories.map(cat => `
          <button onclick="state.selectedCategory='${cat}'; render();" class="shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition ${state.selectedCategory === cat ? 'bg-[var(--secondary)] text-white' : 'bg-white border border-[#C9A24B]/40 text-[var(--text)]'}">${cat}</button>
        `).join("")}
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        ${filtered.map(item => `
          <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#C9A24B]/20 flex flex-col">
            <div class="h-48 bg-[#EDE3D2] relative overflow-hidden">
              ${item.image ? `<img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" />` : `<div class="w-full h-full flex items-center justify-center text-5xl">🍽️</div>`}
              <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-bold text-[var(--secondary)]">${item.category}</span>
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div class="flex justify-between items-start gap-2">
                  <h3 class="font-heading font-bold text-lg text-[var(--secondary)]">${item.name}</h3>
                  <span class="font-bold text-[var(--primary)] whitespace-nowrap">${item.price.toFixed(2).replace('.', ',')} €</span>
                </div>
                <p class="text-xs opacity-75 mt-1">${item.description}</p>
              </div>
              <div class="space-y-2">
                ${item.options && item.options.length > 0 ? `
                  <select id="opt-${item.id}" class="w-full text-xs border border-slate-300 rounded-xl px-3 py-2 bg-slate-50">
                    ${item.options.map(o => `<option value="${o}">${o}</option>`).join("")}
                  </select>
                ` : ""}
                <button onclick="addToCart('${item.id}')" class="w-full py-2.5 rounded-xl bg-[var(--primary)] hover:opacity-95 text-white text-xs font-semibold">Ajouter au panier</button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

// ---------- PANIER & COMMANDE ----------
function addToCart(id) {
  const item = state.menu.find(i => i.id === id);
  if (!item) return;
  const optEl = document.getElementById(`opt-${id}`);
  const option = optEl ? optEl.value : (item.options && item.options[0] ? item.options[0] : "");
  const extra = (item.extraPrice && item.extraPrice[option]) ? item.extraPrice[option] : 0;
  const unitPrice = item.price + extra;

  const existing = state.cart.find(c => c.id === id && c.option === option);
  if (existing) existing.qty += 1;
  else state.cart.push({ id, name: item.name, option, unitPrice, qty: 1 });

  saveData();
  updateCartBadge();
  showToast(`« ${item.name} » ajouté au panier`);
}

function updateQty(idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveData();
  render();
}

function removeCartItem(idx) {
  state.cart.splice(idx, 1);
  saveData();
  render();
}

function renderCart() {
  const total = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  if (state.cart.length === 0) {
    return `
      <section class="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <div class="text-5xl">🧺</div>
        <h2 class="font-heading text-2xl text-[var(--secondary)]">Votre panier est vide</h2>
        <p class="text-sm opacity-75">Découvrez nos pastillas, tajines, brochettes et pâtisseries maison.</p>
        <button onclick="navigate('menu')" class="px-6 py-3 rounded-full bg-[var(--primary)] text-white text-sm font-semibold">Voir le menu</button>
      </section>
    `;
  }
  return `
    <section class="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <h1 class="font-heading text-3xl text-[var(--secondary)]">Votre commande</h1>
      <div class="bg-white rounded-2xl border border-[#C9A24B]/20 divide-y divide-slate-100">
        ${state.cart.map((c, idx) => `
          <div class="p-4 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <div class="font-semibold text-sm text-[var(--secondary)]">${c.name}</div>
              ${c.option ? `<div class="text-xs text-slate-500">Option : ${c.option}</div>` : ""}
              <div class="text-xs font-bold text-[var(--primary)] mt-0.5">${(c.unitPrice * c.qty).toFixed(2).replace('.', ',')} €</div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button onclick="updateQty(${idx}, -1)" class="w-7 h-7 rounded-full border border-slate-300 text-sm">−</button>
              <span class="text-sm font-semibold w-5 text-center">${c.qty}</span>
              <button onclick="updateQty(${idx}, 1)" class="w-7 h-7 rounded-full border border-slate-300 text-sm">+</button>
              <button onclick="removeCartItem(${idx})" class="ml-1 text-rose-500 text-sm">🗑</button>
            </div>
          </div>
        `).join("")}
        <div class="p-4 flex justify-between items-center bg-[#FBF7F0]">
          <span class="font-bold text-sm">Total à payer</span>
          <span class="font-heading font-bold text-xl text-[var(--primary)]">${total.toFixed(2).replace('.', ',')} €</span>
        </div>
      </div>

      <form onsubmit="submitOrder(event)" class="bg-white rounded-2xl border border-[#C9A24B]/20 p-5 space-y-4">
        <h2 class="font-heading text-xl text-[var(--secondary)]">Vos coordonnées</h2>
        
      <div class="bg-white rounded-2xl p-3.5 border border-slate-200 space-y-2 text-xs">
        <div class="font-semibold text-slate-800">Catégories du menu (créer ou renommer)</div>
        <div class="flex gap-2">
          <input id="new-category-name" type="text" placeholder="Nouvelle catégorie (ex : GRILLADES)" class="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-sm" />
          <button type="button" onclick="addCategoryQuick()" class="px-3.5 py-2 rounded-xl bg-[var(--secondary)] text-white font-semibold">+ Catégorie</button>
        </div>
        <div class="flex flex-wrap gap-1.5 pt-1">
          ${Array.from(new Set([...(state.customCategories || []), ...state.menu.map(m => m.category).filter(Boolean)])).map(cat => `
            <button type="button" onclick="renameCategoryQuick('${cat.replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 font-medium">${cat} ✎</button>
          `).join("")}
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold mb-1">Nom et prénom *</label>
            <input required id="ord-name" type="text" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" placeholder="Ex : Sarah Benali" />
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1">Téléphone *</label>
            <input required id="ord-phone" type="tel" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" placeholder="06 00 00 00 00" />
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold mb-1">Mode de réception</label>
            <select id="ord-mode" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm">
              <option>Livraison</option>
              <option>Retrait sur place</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold mb-1">Moyen de paiement (aucun paiement en ligne)</label>
            <select id="ord-pay" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm">
              <option>Espèces</option>
              <option>Carte bancaire avec Wero</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">Informations complémentaires (adresse, heure souhaitée, allergies...)</label>
          <textarea id="ord-notes" rows="3" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" placeholder="Précisez tout détail utile pour votre commande..."></textarea>
        </div>
        <button type="submit" class="w-full py-3 rounded-xl bg-[var(--secondary)] hover:opacity-95 text-white font-semibold text-sm">Valider ma commande</button>
      </form>
    </section>
  `;
}

async function submitOrder(e) {
  e.preventDefault();
  const total = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const order = {
    id: "CMD-" + Math.floor(1000 + Math.random() * 9000),
    date: new Date().toLocaleString("fr-FR"),
    customerName: document.getElementById("ord-name").value.trim(),
    customerPhone: document.getElementById("ord-phone").value.trim(),
    deliveryMode: document.getElementById("ord-mode").value,
    paymentMethod: document.getElementById("ord-pay").value,
    notes: document.getElementById("ord-notes").value.trim(),
    items: [...state.cart],
    total,
    status: "En attente"
  };

  state.orders.unshift(order);
  state.lastOrder = order;
  state.cart = [];
  saveData();
  const ordersEp = (window.DARNA_CONFIG && window.DARNA_CONFIG.ORDERS_ENDPOINT || "").trim();
  if (ordersEp) {
    fetch(ordersEp, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order })
    }).catch(() => {});
  }

  // Notification automatique par e-mail via FormSubmit si une adresse est configurée
  const email = (state.sitePublished.notificationEmail || (window.DARNA_CONFIG && window.DARNA_CONFIG.ORDER_NOTIFICATION_EMAIL) || "").trim();
  if (email) {
    const itemsText = order.items.map(i => `- ${i.qty}x ${i.name}${i.option ? " (" + i.option + ")" : ""} : ${(i.unitPrice * i.qty).toFixed(2)} €`).join("\n");
    try {
      await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          _subject: `Nouvelle commande DARNA ${order.id} - ${order.customerName}`,
          "Commande": order.id,
          "Client": order.customerName,
          "Téléphone": order.customerPhone,
          "Réception": order.deliveryMode,
          "Paiement": order.paymentMethod,
          "Plats": itemsText,
          "Total": `${order.total.toFixed(2)} €`,
          "Informations": order.notes || "Aucune"
        })
      });
    } catch (err) {
      console.warn("Erreur notification e-mail :", err);
    }
  }

  navigate("confirm");
}

function renderConfirm() {
  const o = state.lastOrder;
  return `
    <section class="max-w-lg mx-auto px-4 py-16 text-center space-y-5">
      <div class="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-3xl">✓</div>
      <h1 class="font-heading text-3xl text-[var(--secondary)]">Commande enregistrée !</h1>
      <p class="text-sm opacity-80">Merci <strong>${o ? o.customerName : ""}</strong>. Votre commande <strong>${o ? o.id : ""}</strong> a bien été transmise à DARNA.</p>
      ${o ? `
        <div class="bg-white rounded-2xl p-4 text-left text-xs border border-[#C9A24B]/20 space-y-1">
          <div><strong>Réception :</strong> ${o.deliveryMode}</div>
          <div><strong>Paiement :</strong> ${o.paymentMethod}</div>
          <div><strong>Montant total :</strong> ${o.total.toFixed(2).replace('.', ',')} €</div>
        </div>
      ` : ""}
      <button onclick="navigate('home')" class="px-6 py-3 rounded-full bg-[var(--primary)] text-white text-sm font-semibold">Retour à l'accueil</button>
    </section>
  `;
}

// ---------- ADMIN & ÉDITEUR VISUEL ----------
function openAdminGate() {
  if (state.isAdmin) { navigate("admin"); return; }
  document.getElementById("admin-modal").classList.remove("hidden");
  document.getElementById("admin-error").classList.add("hidden");
  document.getElementById("admin-password-input").value = "";
}
function closeAdminGate() { document.getElementById("admin-modal").classList.add("hidden"); }
function submitAdminPassword() {
  const pw = document.getElementById("admin-password-input").value;
  const expected = (window.DARNA_CONFIG && window.DARNA_CONFIG.ADMIN_PASSWORD) || "darna2026";
  if (pw === expected) {
    state.isAdmin = true;
    closeAdminGate();
    navigate("admin");
  } else {
    document.getElementById("admin-error").classList.remove("hidden");
  }
}

function enterVisualEditor() {
  state.editMode = true;
  state.siteDraft = JSON.parse(JSON.stringify(state.sitePublished));
  navigate("home");
  showToast("Cliquez sur n'importe quel texte ou image entouré pour le modifier !");
}

function exitVisualEditor() {
  state.editMode = false;
  closeInspector();
  navigate("admin");
}

function saveDraftAndPreview() {
  saveData();
  state.editMode = false;
  closeInspector();
  render();
  showToast("Brouillon enregistré ! Vous prévisualisez vos modifications.");
}

function publishSite() {
  state.sitePublished = JSON.parse(JSON.stringify(state.siteDraft));
  saveData();
  state.editMode = false;
  closeInspector();
  render();
  showToast("🚀 Modifications publiées sur le site !");
}

function attachEditableHandlers() {
  if (!state.editMode) return;
  document.querySelectorAll("[data-editable]").forEach(el => {
    el.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      document.querySelectorAll(".selected-el").forEach(x => x.classList.remove("selected-el"));
      el.classList.add("selected-el");
      const key = el.getAttribute("data-editable").replace("site.", "");
      openInspector(key);
    };
  });
}

function openInspector(key) {
  const panel = document.getElementById("visual-inspector");
  const title = document.getElementById("inspector-title");
  const body = document.getElementById("inspector-body");
  panel.classList.remove("hidden");
  const isImage = key === "heroImage";
  title.textContent = isImage ? "Modifier l'image de fond" : "Modifier le texte & le style";

  if (isImage) {
    body.innerHTML = `
      <div>
        <label class="block text-xs font-semibold mb-1">Importer depuis ma galerie :</label>
        <input type="file" accept="image/*" onchange="uploadDraftHero(event)" class="w-full text-xs" />
      </div>
      <div>
        <label class="block text-xs font-semibold mb-1">Ou coller un lien d'image (URL) :</label>
        <input type="text" value="${state.siteDraft.heroImage}" oninput="state.siteDraft.heroImage=this.value; render();" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs" />
      </div>
    `;
  } else {
    body.innerHTML = `
      <div>
        <label class="block text-xs font-semibold mb-1">Texte :</label>
        <textarea rows="3" oninput="state.siteDraft['${key}']=this.value; render();" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm">${state.siteDraft[key] || ""}</textarea>
      </div>
      <div class="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
        <div>
          <label class="block text-xs font-semibold mb-1">Couleur principale</label>
          <input type="color" value="${state.siteDraft.primaryColor}" oninput="state.siteDraft.primaryColor=this.value; applyTheme();" class="w-full h-9 rounded-lg border" />
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">Couleur secondaire</label>
          <input type="color" value="${state.siteDraft.secondaryColor}" oninput="state.siteDraft.secondaryColor=this.value; applyTheme();" class="w-full h-9 rounded-lg border" />
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">Couleur dorée</label>
          <input type="color" value="${state.siteDraft.goldColor}" oninput="state.siteDraft.goldColor=this.value; applyTheme();" class="w-full h-9 rounded-lg border" />
        </div>
        <div>
          <label class="block text-xs font-semibold mb-1">Couleur de fond</label>
          <input type="color" value="${state.siteDraft.bgColor}" oninput="state.siteDraft.bgColor=this.value; applyTheme();" class="w-full h-9 rounded-lg border" />
        </div>
      </div>
    `;
  }
}

function closeInspector() {
  document.getElementById("visual-inspector").classList.add("hidden");
  document.querySelectorAll(".selected-el").forEach(x => x.classList.remove("selected-el"));
}

function uploadDraftHero(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    state.siteDraft.heroImage = ev.target.result;
    render();
    showToast("Image mise à jour (pensez à Publier)");
  };
  reader.readAsDataURL(file);
}

function addCustomSection() {
  const title = prompt("Titre de la nouvelle section :", "Nos horaires & livraisons");
  if (!title) return;
  const text = prompt("Texte de la section :", "Ouvert du mardi au dimanche. Livraison rapide ou retrait sur place.");
  state.siteDraft.customSections = state.siteDraft.customSections || [];
  state.siteDraft.customSections.push({ title, text: text || "" });
  render();
}
function deleteCustomSection(idx) {
  state.siteDraft.customSections.splice(idx, 1);
  render();
}

// ---------- TABLEAU DE BORD ADMIN ----------
function renderAdmin() {
  return `
    <section class="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="font-heading text-3xl text-[var(--secondary)]">Administration DARNA</h1>
          <p class="text-xs opacity-75">Gérez vos commandes, votre carte et le design du site depuis votre téléphone.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="triggerImportJson()" class="px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold shadow">📥 Importer JSON</button>
          <button type="button" onclick="saveDraftLocal()" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold shadow">💾 Enregistrer</button>
          <button type="button" onclick="publishToNetlify()" class="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow">🚀 Publier sur Netlify</button>
          <button type="button" onclick="enterVisualEditor()" class="px-3.5 py-2.5 rounded-xl bg-[var(--primary)] text-white text-xs font-semibold shadow">✨ Éditeur visuel</button>
        </div>
      </div>

      <div class="flex gap-2 overflow-x-auto no-scrollbar border-b border-slate-200 pb-2">
        <button onclick="state.adminTab='orders'; render();" class="px-4 py-2 rounded-xl text-xs font-semibold ${state.adminTab==='orders'?'bg-[var(--secondary)] text-white':'bg-white'}">📦 Commandes (${state.orders.length})</button>
        <button onclick="state.adminTab='menu'; render();" class="px-4 py-2 rounded-xl text-xs font-semibold ${state.adminTab==='menu'?'bg-[var(--secondary)] text-white':'bg-white'}">🍽️ Menu (${state.menu.length})</button>
        <button onclick="state.adminTab='settings'; render();" class="px-4 py-2 rounded-xl text-xs font-semibold ${state.adminTab==='settings'?'bg-[var(--secondary)] text-white':'bg-white'}">📧 E-mail & Config</button>
      </div>

      ${state.adminTab === "orders" ? renderAdminOrders() : state.adminTab === "menu" ? renderAdminMenu() : renderAdminSettings()}
    </section>
  `;
}

function renderAdminOrders() {
  if (state.orders.length === 0) {
    return `<div class="bg-white rounded-2xl p-8 text-center text-sm opacity-75 border">Aucune commande reçue pour le moment.</div>`;
  }
  return `
    <div class="space-y-4">
      ${state.orders.map((o, idx) => `
        <div class="bg-white rounded-2xl p-4 border border-slate-200 space-y-2 text-xs">
          <div class="flex flex-wrap justify-between items-center gap-2">
            <span class="font-bold text-sm text-[var(--secondary)]">${o.id} — ${o.customerName}</span>
            <div class="flex flex-wrap items-center gap-1.5"><button type="button" onclick="setOrderStatus(${idx}, 'Acceptée')" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold">Accepter</button><button type="button" onclick="setOrderStatus(${idx}, 'Refusée')" class="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-semibold">Refuser</button><select onchange="setOrderStatus(${idx}, this.value)" class="border rounded-lg px-2 py-1 text-xs font-semibold bg-slate-50">
              ${["En attente", "Acceptée", "En préparation", "Prête", "Livrée", "Refusée", "Annulée"].map(st => `<option ${o.status===st?"selected":""}>${st}</option>`).join("")}
            </select></div>
          </div>
          <div class="text-slate-600">📞 ${o.customerPhone} • ${o.deliveryMode} • ${o.paymentMethod} • ${o.date}</div>
          <ul class="list-disc list-inside text-slate-700 pt-1">
            ${o.items.map(i => `<li>${i.qty}x ${i.name} ${i.option ? "("+i.option+")" : ""} — ${(i.unitPrice*i.qty).toFixed(2).replace('.',',')} €</li>`).join("")}
          </ul>
          ${o.notes ? `<div class="bg-amber-50 p-2 rounded-lg text-amber-900">Note : ${o.notes}</div>` : ""}
          <div class="font-bold text-sm text-[var(--primary)] text-right">Total : ${o.total.toFixed(2).replace('.', ',')} €</div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderAdminMenu() {
  return `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <button type="button" onclick="addNewDish()" class="px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-semibold shadow">+ Ajouter un plat</button>
        <span class="text-xs text-slate-500">Appuyez sur <strong>Modifier</strong> pour changer nom, prix, description, catégorie ou photo.</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        ${state.menu.map((item, idx) => `
          <div class="bg-white rounded-2xl p-3.5 border border-slate-200 flex gap-3 items-start text-xs">
            <div class="w-16 h-16 rounded-xl bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center">
              ${item.image ? `<img src="${item.image}" class="w-full h-full object-cover" />` : "🍽️"}
            </div>
            <div class="flex-1 min-w-0 space-y-1">
              <div class="font-bold text-sm text-[var(--secondary)] truncate">${item.name}</div>
              <div class="text-[var(--primary)] font-semibold">${Number(item.price || 0).toFixed(2).replace('.', ',')} € • ${item.category}</div>
              ${item.description ? `<p class="text-[11px] text-slate-600 line-clamp-2">${item.description}</p>` : ""}
              <div class="flex flex-wrap gap-2 pt-1.5">
                <button type="button" onclick="editDish(${idx})" class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold">Modifier</button>
                <label class="cursor-pointer px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 font-semibold">
                  Photo <input type="file" accept="image/*" class="hidden" onchange="uploadDishPhoto(event, ${idx})" />
                </label>
                <button type="button" onclick="state.menu[${idx}].available=!state.menu[${idx}].available; saveData(); render();" class="px-2.5 py-1 rounded-lg font-semibold ${item.available?'bg-emerald-50 text-emerald-700':'bg-amber-50 text-amber-700'}">${item.available?'Dispo':'Épuisé'}</button>
                ${item.image ? `<button type="button" onclick="deleteDishPhoto(${idx})" class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">Retirer photo</button>` : ""}<button type="button" onclick="if(confirm('Supprimer ce plat ?')){state.menu.splice(${idx},1); saveData(); render();}" class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 font-semibold">Suppr.</button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function uploadDishPhoto(e, idx) {
  const file = e.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = (ev) => { state.menu[idx].image = ev.target.result; saveData(); render(); showToast("Photo importée !"); };
  r.readAsDataURL(file);
}


function openDishModal(idx = -1) {
  const modal = document.getElementById("dish-modal");
  const title = document.getElementById("dish-modal-title");
  const dl = document.getElementById("darna-categories-list");
  if (dl) {
    const cats = Array.from(new Set([
      "PASTILLAS ET BRICKS",
      "NEMS",
      "PLATS MAROCAINS",
      "ACCOMPAGNEMENTS",
      "SOUPES",
      "PLATS À BASE DE RIZ",
      "SAUCES MAISON",
      "SPÉCIALITÉS MAROCAINES",
      "BROCHETTES",
      "SUCRÉ – PÂTISSERIES ET DESSERTS",
      ...state.menu.map(m => m.category).filter(Boolean)
    ]));
    dl.innerHTML = cats.map(c => `<option value="${c.replace(/"/g, '&quot;')}"></option>`).join("");
  }
  document.getElementById("dish-edit-idx").value = String(idx);
  if (idx >= 0 && state.menu[idx]) {
    const item = state.menu[idx];
    title.textContent = "Modifier : " + item.name;
    document.getElementById("dish-name").value = item.name || "";
    document.getElementById("dish-price").value = item.price ?? 0;
    document.getElementById("dish-category").value = item.category || "PLATS MAROCAINS";
    document.getElementById("dish-desc").value = item.description || "";
    document.getElementById("dish-image").value = item.image || "";
    document.getElementById("dish-available").checked = item.available !== false;
  } else {
    title.textContent = "Ajouter un plat";
    document.getElementById("dish-name").value = "";
    document.getElementById("dish-price").value = "5.00";
    document.getElementById("dish-category").value = "PLATS MAROCAINS";
    document.getElementById("dish-desc").value = "";
    document.getElementById("dish-image").value = "";
    document.getElementById("dish-available").checked = true;
  }
  if (modal) modal.classList.remove("hidden");
}

function closeDishModal() {
  const modal = document.getElementById("dish-modal");
  if (modal) modal.classList.add("hidden");
}

function uploadDishModalPhoto(e) {
  const file = e && e.target && e.target.files && e.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = (ev) => {
    const inp = document.getElementById("dish-image");
    if (inp) inp.value = ev.target.result;
    showToast("Photo prête pour le plat.");
  };
  r.readAsDataURL(file);
}

function saveDishModal() {
  const idx = parseInt(document.getElementById("dish-edit-idx").value, 10);
  const name = (document.getElementById("dish-name").value || "").trim();
  if (!name) {
    showToast("Veuillez saisir un nom de plat.");
    return;
  }
  const rawPrice = String(document.getElementById("dish-price").value || "0").replace(",", ".");
  const price = parseFloat(rawPrice);
  const category = (document.getElementById("dish-category").value || "PLATS MAROCAINS").trim();
  const description = (document.getElementById("dish-desc").value || "").trim();
  const image = (document.getElementById("dish-image").value || "").trim();
  const available = Boolean(document.getElementById("dish-available").checked);

  if (idx >= 0 && state.menu[idx]) {
    state.menu[idx] = {
      ...state.menu[idx],
      name,
      price: Number.isFinite(price) && price >= 0 ? price : 0,
      category,
      description,
      image,
      available
    };
  } else {
    state.menu.unshift({
      id: "u" + Date.now(),
      name,
      price: Number.isFinite(price) && price >= 0 ? price : 0,
      category,
      description,
      image,
      available,
      options: []
    });
  }
  saveData();
  closeDishModal();
  render();
  showToast("✅ Plat enregistré.");
}

function editDish(idx) {
  openDishModal(idx);
}

function addNewDish() {
  openDishModal(-1);
}


function normalizeImportedPayload(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  const siteCandidate = data.site || data.sitePublished || data.site_config || data.config || {};
  const menuCandidate = Array.isArray(data.menu) ? data.menu
    : Array.isArray(data.menu_items) ? data.menu_items
    : Array.isArray(data.items) ? data.items
    : state.menu;
  const ordersCandidate = Array.isArray(data.orders) ? data.orders : state.orders;

  const mergedSite = {
    ...DEFAULT_SITE_CONFIG,
    ...state.sitePublished,
    ...siteCandidate,
    heroImage: siteCandidate.heroImage || siteCandidate.hero_image || state.sitePublished.heroImage || DEFAULT_SITE_CONFIG.heroImage,
    notificationEmail: siteCandidate.notificationEmail || siteCandidate.notification_email || state.sitePublished.notificationEmail || ""
  };

  const normalizedMenu = (menuCandidate || []).map((item, i) => ({
    id: item.id || ("imp_" + i + "_" + Date.now()),
    name: item.name || item.title || "Plat sans nom",
    category: item.category || "PLATS MAROCAINS",
    price: Number.isFinite(Number(item.price)) ? Number(item.price) : 0,
    description: item.description || item.desc || "",
    image: item.image || item.image_url || item.photo || "",
    available: item.available !== undefined ? Boolean(item.available) : true,
    options: Array.isArray(item.options) ? item.options : [],
    extraPrice: item.extraPrice && typeof item.extraPrice === "object" ? item.extraPrice : undefined
  }));

  return { site: mergedSite, menu: normalizedMenu, orders: ordersCandidate };
}

function triggerImportJson() {
  const inp = document.getElementById("json-import-input");
  if (inp) {
    inp.value = "";
    inp.click();
  }
}

function handleImportJsonFile(event) {
  const file = event && event.target && event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      const normalized = normalizeImportedPayload(parsed);
      state.siteDraft = JSON.parse(JSON.stringify(normalized.site));
      state.sitePublished = JSON.parse(JSON.stringify(normalized.site));
      state.menu = normalized.menu;
      state.orders = normalized.orders;
      saveData();
      render();
      showToast("✅ Données JSON importées (" + state.menu.length + " plats).");
    } catch (err) {
      showToast("❌ Fichier JSON invalide : " + err.message);
    }
  };
  reader.readAsText(file);
}


async function setOrderStatus(idx, status) {
  if (!state.orders[idx]) return;
  const order = state.orders[idx];
  order.status = status;
  saveData();
  render();
  showToast(`Commande ${order.id} : ${status}`);

  const endpoint = (window.DARNA_CONFIG && window.DARNA_CONFIG.ORDERS_ENDPOINT || "").trim();
  if (endpoint) {
    const pw = (window.DARNA_CONFIG && window.DARNA_CONFIG.ADMIN_PASSWORD) || "";
    fetch(endpoint, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "X-Admin-Password": pw },
      body: JSON.stringify({ orderId: order.id, status, adminPassword: pw })
    }).catch(() => {});
  }
}

function deleteDishPhoto(idx) {
  if (!state.menu[idx]) return;
  state.menu[idx].image = "";
  saveData();
  render();
  showToast("Photo supprimée.");
}

function addCategoryQuick() {
  const inp = document.getElementById("new-category-name");
  const cat = (inp && inp.value || "").trim().toUpperCase();
  if (!cat) {
    showToast("Entrez un nom de catégorie.");
    return;
  }
  state.customCategories = Array.from(new Set([...(state.customCategories || []), cat]));
  localStorage.setItem("darna_categories", JSON.stringify(state.customCategories));
  if (inp) inp.value = "";
  render();
  showToast(`Catégorie « ${cat} » ajoutée.`);
}

function renameCategoryQuick(oldCat) {
  const next = prompt("Nouveau nom de catégorie :", oldCat);
  if (!next) return;
  const clean = next.trim().toUpperCase();
  if (!clean || clean === oldCat) return;
  state.menu = state.menu.map(item => item.category === oldCat ? { ...item, category: clean } : item);
  state.customCategories = (state.customCategories || []).map(c => c === oldCat ? clean : c);
  localStorage.setItem("darna_categories", JSON.stringify(state.customCategories));
  saveData();
  render();
  showToast(`Catégorie renommée en « ${clean} ».`);
}

function saveDraftLocal() {
  state.siteDraft = JSON.parse(JSON.stringify(currentSite()));
  saveData();
  showToast("💾 Modifications enregistrées sur cet appareil.");
}

async 
function getPublishedJsonUrl() {
  const cfg = window.DARNA_CONFIG || {};
  const path = (cfg.PUBLISHED_DATA_PATH || "data/published.json").replace(/^\/+/, "");
  return `${path}?t=${Date.now()}`;
}

async function loadPublicPublishedData() {
  try {
    const res = await fetch(getPublishedJsonUrl(), { cache: "no-store" });
    if (!res.ok) return;
    const raw = await res.json();
    if (!raw || typeof raw !== "object") return;
    const normalized = normalizeImportedPayload(raw);
    if (raw.site) {
      state.sitePublished = normalized.site;
      state.siteDraft = JSON.parse(JSON.stringify(normalized.site));
    }
    if (Array.isArray(raw.menu) && raw.menu.length > 0) {
      state.menu = normalized.menu;
    }
    saveData();
    render();
  } catch (err) {
    console.warn("Chargement data/published.json ignoré (repli local):", err.message);
  }
}

async function publishToNetlify() {
  state.sitePublished = JSON.parse(JSON.stringify(state.siteDraft));
  saveData();
  state.editMode = false;
  if (typeof closeInspector === "function") closeInspector();

  const cfg = window.DARNA_CONFIG || {};
  const endpoint = (cfg.PUBLISH_ENDPOINT || "/.netlify/functions/publish").trim();
  const payload = {
    publishedAt: new Date().toISOString(),
    site: state.sitePublished,
    menu: state.menu
  };

  try {
    const adminPw = document.getElementById("admin-password-input")?.value || cfg.ADMIN_PASSWORD || "";
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Admin-Password": adminPw
      },
      body: JSON.stringify({ payload, adminPassword: adminPw })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }
    render();
    showToast("🚀 Publié sur GitHub via Netlify ! Les visiteurs verront les changements après déploiement.");
  } catch (err) {
    console.error(err);
    render();
    showToast("❌ Publication sécurisée impossible : " + err.message);
  }
}

function renderAdminSettings() {
  const hasHook = Boolean((window.DARNA_CONFIG && window.DARNA_CONFIG.NETLIFY_BUILD_HOOK_URL || "").trim());
  return `
    <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-5 text-sm">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="font-heading text-lg font-bold text-[var(--secondary)]">Publication sécurisée Netlify Function → GitHub (sans jeton côté client)</h3>
          <p class="text-xs text-slate-600">Mode : <strong class="text-emerald-700">Fonction Netlify sécurisée (/.netlify/functions/publish)</strong></p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="triggerImportJson()" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold">📥 Importer JSON</button>
          <button type="button" onclick="saveDraftLocal()" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold">💾 Enregistrer</button>
          <button type="button" onclick="publishToNetlify()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold">🚀 Publier sur Netlify</button>
        </div>
      </div>

      <div class="pt-3 border-t border-slate-100 space-y-2">
        <h4 class="font-semibold text-slate-800 text-xs uppercase tracking-wider">Notifications par e-mail des commandes</h4>
        <div class="flex flex-col sm:flex-row gap-2">
          <input id="cfg-email" type="email" value="${state.sitePublished.notificationEmail || ""}" placeholder="votre-email@exemple.fr" class="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-sm" />
          <button type="button" onclick="saveNotifEmail()" class="px-4 py-2 rounded-xl bg-[var(--secondary)] text-white text-xs font-semibold">Enregistrer l'e-mail</button>
        </div>
      </div>

      <div class="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
        <button type="button" onclick="exportProjectData()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold">⬇ Exporter mes données (JSON)</button>
        <button type="button" onclick="state.isAdmin=false; navigate('home');" class="px-4 py-2 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold">Se déconnecter</button>
      </div>
    </div>
  `;
}

function saveNotifEmail() {
  const v = document.getElementById("cfg-email").value.trim();
  state.sitePublished.notificationEmail = v;
  state.siteDraft.notificationEmail = v;
  saveData();
  showToast("Adresse e-mail enregistrée !");
}

function exportProjectData() {
  const blob = new Blob([JSON.stringify({ site: state.sitePublished, menu: state.menu, orders: state.orders }, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "darna-sauvegarde.json";
  a.click();
}



// Initialisation
render();
loadPublicPublishedData();
