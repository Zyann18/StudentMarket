
const icons = {
  home: '<svg viewBox="0 0 24 24" fill="none"><path d="m3.5 10 8.5-7 8.5 7v10a1 1 0 0 1-1 1h-5.3v-6.4H9.8V21H4.5a1 1 0 0 1-1-1V10Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  explore: '<svg viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="7.2" stroke="currentColor"/><path d="m16 16 4.5 4.5M13.5 8.1l-1.6 3.8-3.8 1.6 1.6-3.8 3.8-1.6Z" stroke="currentColor" stroke-linejoin="round"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none"><path d="M20.4 8.7c0 5.3-8.4 10.1-8.4 10.1S3.6 14 3.6 8.7A4.2 4.2 0 0 1 12 7.9a4.2 4.2 0 0 1 8.4.8Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  orders: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 7.5h14l1.1 13H3.9L5 7.5ZM8.5 8V6a3.5 3.5 0 1 1 7 0v2" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  profile: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3.5" stroke="currentColor"/><path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" stroke-linecap="round"/></svg>',
  products: '<svg viewBox="0 0 24 24" fill="none"><path d="m3 7 9-4 9 4-9 4-9-4Z" stroke="currentColor" stroke-linejoin="round"/><path d="M3 7v10l9 4 9-4V7M12 11v10" stroke="currentColor" stroke-linejoin="round"/></svg>',
  messages: '<svg viewBox="0 0 24 24" fill="none"><path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.7 8.7 0 0 1-3.2-.6L4 20l1.2-3.8A7.2 7.2 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z" stroke="currentColor" stroke-linejoin="round"/><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 10v10h16V10M3 5h18l1 5a3 3 0 0 1-5.5 1.7A3 3 0 0 1 12 12a3 3 0 0 1-4.5-.3A3 3 0 0 1 2 10l1-5ZM9 20v-5h6v5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.3" stroke="currentColor"/><path d="M2.8 20a6.2 6.2 0 0 1 12.4 0M16 5.2a3.3 3.3 0 0 1 0 6.4M17.3 14.2a5.8 5.8 0 0 1 4 5.8" stroke="currentColor" stroke-linecap="round"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 20V10m5 10V4m5 16v-7m5 7V7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="7.2" stroke="currentColor" stroke-width="1.7"/><path d="m16 16 4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10" r="2.3" stroke="currentColor" stroke-width="1.7"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M7 12h10m-7 5h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="9" cy="7" r="1.6" fill="white" stroke="currentColor" stroke-width="1.5"/><circle cx="15" cy="12" r="1.6" fill="white" stroke="currentColor" stroke-width="1.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none"><path d="m15 18-6-6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  heartFill: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 8.7c0 5.3-8.4 10.1-8.4 10.1S3.6 14 3.6 8.7A4.2 4.2 0 0 1 12 7.9a4.2 4.2 0 0 1 8.4.8Z"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="none"><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none"><path d="m21 3-7.5 18-3.8-7.7L2 9.5 21 3Zm0 0L9.7 13.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3 20 6v5.5c0 4.6-3.3 7.8-8 9.5-4.7-1.7-8-4.9-8-9.5V6l8-3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m8.7 12 2.2 2.2 4.5-4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5ZM4 18.5A2.5 2.5 0 0 1 6.5 16H20" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  coffee: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 9h13v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9Zm13 1h2a2 2 0 0 1 0 4h-2M7 4v2m4-2v2m4-2v2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  electronics: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="4" width="17" height="12" rx="1.8" stroke="currentColor" stroke-width="1.7"/><path d="M8 20h8m-4-4v4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  lamp: '<svg viewBox="0 0 24 24" fill="none"><path d="m8 4-5 8h18l-5-8H8Zm4 8v7m-4 2h8m-6-2h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  shirt: '<svg viewBox="0 0 24 24" fill="none"><path d="m8 4 4 2 4-2 5 3-2 4-3-1v11H8V10l-3 1-2-4 5-3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  other: '<svg viewBox="0 0 24 24" fill="none"><circle cx="5" cy="12" r="1.5" stroke="currentColor"/><circle cx="12" cy="12" r="1.5" stroke="currentColor"/><circle cx="19" cy="12" r="1.5" stroke="currentColor"/></svg>'
};

const products = [
  { id: 1, title: "Calculus, 9th Edition", price: 18, category: "Books", tag: "Like new", image: "photo-1544947950-fa07a98d237f", seller: "Maya Chen", avatar: "photo-1534528741775-53994a69daeb", rating: "4.9", time: "2h ago", description: "Barely used calculus textbook with clean pages and no highlighting. Includes the original access code card (unused). Happy to meet at the library between classes.", stock: 2 },
  { id: 2, title: "Ceramic pour-over set", price: 24, category: "Others", tag: "Handmade", image: "photo-1495474472287-4d71bcdd2085", seller: "Leo Martinez", avatar: "photo-1500648767791-00dcc994a43e", rating: "5.0", time: "4h ago", description: "A handmade ceramic dripper and matching cup, made right here in the campus studio. Makes a lovely slow morning coffee. Pickup near Arts Hall.", stock: 5 },
  { id: 3, title: "Desk lamp · warm glow", price: 16, category: "Others", tag: "Great condition", image: "photo-1507473885765-e6ed057f782c", seller: "Ivy Brooks", avatar: "photo-1531123897727-8f129e1688ce", rating: "4.8", time: "Yesterday", description: "Simple, adjustable desk lamp with a soft warm bulb included. Perfect for late-night study sessions. Works perfectly; just moving out of the dorm.", stock: 0 },
  { id: 4, title: "Canvas tote · terracotta", price: 12, category: "Fashion", tag: "Campus favorite", image: "photo-1544816155-12df9643f363", seller: "Noah Kim", avatar: "photo-1500648767791-00dcc994a43e", rating: "4.9", time: "Yesterday", description: "Durable canvas tote with roomy straps and a deep inside pocket. Made by a student designer. One of a small batch, pickup on campus.", stock: 5 },
  { id: 5, title: "Film camera · Olympus", price: 45, category: "Electronics", tag: "Tested", image: "photo-1516035069371-29a1b244cc32", seller: "Sam Rivera", avatar: "photo-1506794778202-cad84cf45f1d", rating: "5.0", time: "2 days ago", description: "A lovely Olympus point-and-shoot, tested and ready for your next weekend trip. Comes with its case and strap. Can show you how it works at pickup.", stock: 1 },
  { id: 6, title: "Plant cuttings · pothos", price: 5, category: "Others", tag: "Easy care", image: "photo-1485955900006-10f4d324d411", seller: "Ava Patel", avatar: "photo-1544005313-94ddf0286df2", rating: "4.9", time: "2 days ago", description: "Rooted golden pothos cuttings in a small glass jar. Great for a dorm windowsill and happy in low light. I have a few available.", stock: 6 },
  { id: 7, title: "Campus study planner", price: 9, category: "Books", tag: "Student-made", image: "photo-1517842645767-c639042777db", seller: "Maya Chen", avatar: "photo-1534528741775-53994a69daeb", rating: "4.9", time: "3 days ago", description: "Undated weekly planner with room for class notes, deadlines, and little wins. Designed by a Northbridge student.", stock: 4 },
  { id: 8, title: "Mini herb starter kit", price: 14, category: "Others", tag: "Grown on campus", image: "photo-1466692476868-aef1dfb1e735", seller: "Maya Chen", avatar: "photo-1534528741775-53994a69daeb", rating: "4.9", time: "4 days ago", description: "A small windowsill herb starter kit with basil, mint, and easy care tips. Grown in the campus greenhouse.", stock: 3 },
  { id: 9, title: "Matcha cookies · 4 pack", price: 6, category: "Food", tag: "Baked today", image: "photo-1499636136210-6f4ee915583e", seller: "Priya Nair", avatar: "photo-1544005313-94ddf0286df2", rating: "5.0", time: "1h ago", description: "Soft matcha cookies with white chocolate chips, baked fresh in a student kitchen. Four to a box; pickup at the Student Union.", stock: 8 },
  { id: 10, title: "Canvas laptop sleeve", price: 19, category: "Accessories", tag: "Handmade", image: "photo-1544816155-12df9643f363", seller: "Jordan Lee", avatar: "photo-1506794778202-cad84cf45f1d", rating: "4.9", time: "3h ago", description: "Padded canvas sleeve sized for a 13-inch laptop, with a front pocket for your charger. Handmade by a Northbridge design student.", stock: 2 }
];

const persistedProducts = JSON.parse(localStorage.getItem("sm_products") || "null");
if (Array.isArray(persistedProducts)) {
  products.splice(0, products.length, ...persistedProducts);
}

const people = {
  Maya: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80",
  Leo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
  Ivy: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=100&h=100&q=80",
  Noah: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
  Sam: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80",
  Ava: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80",
  Priya: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80",
  Jordan: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80"
};

const sellerRecords = [
  { id: "ava-patel", name: "Ava Patel", studentId: "NBU-24-4821", registered: "Oct 20, 2026", status: "Pending", store: "Ava’s green corner", email: "ava.patel@northbridge.edu", listings: 0, photo: people.Ava, note: "I’m a second-year biology student and I’d love to share plant cuttings from my collection with other students!" },
  { id: "leo-martinez", name: "Leo Martinez", studentId: "NBU-23-1093", registered: "Oct 19, 2026", status: "Pending", store: "Clay & coffee", email: "leo.martinez@northbridge.edu", listings: 0, photo: people.Leo, note: "I make small-batch ceramics in the campus art studio and would love to share them with the community." },
  { id: "maya-chen", name: "Maya Chen", studentId: "NBU-24-2038", registered: "Oct 12, 2026", status: "Verified", store: "Maya’s study nook", email: "maya.chen@northbridge.edu", listings: 14, photo: people.Maya, note: "Thoughtful finds for studying, slow mornings, and small spaces." },
  { id: "noah-kim", name: "Noah Kim", studentId: "NBU-22-6740", registered: "Oct 10, 2026", status: "Verified", store: "Everyday carry", email: "noah.kim@northbridge.edu", listings: 8, photo: people.Noah, note: "Campus essentials and useful things, made to last." },
  { id: "taylor-green", name: "Taylor Green", studentId: "NBU-24-5512", registered: "Sep 28, 2026", status: "Rejected", store: "Taylor’s finds", email: "taylor.green@northbridge.edu", listings: 0, photo: people.Priya, note: "Registration did not meet the campus identity verification requirements." }
];

const sellerTotals = { total: 184, verified: 172, pending: 10, rejected: 2 };

const img = (id, w = 500) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${Math.round(w * .75)}&q=85`;

const productById = id => products.find(product => product.id === Number(id));

const state = {
  role: "Buyer",
  page: "Home",
  category: "All",
  query: "",
  searchCategory: "All items",
  favorites: new Set(JSON.parse(localStorage.getItem("sm_favorites") || "[3]")),
  selectedProduct: 1,
  selectedSellerId: "ava-patel",
  sellerQuery: "",
  sellerFilter: "All",
  previousPage: "Home",
  chatWith: "Maya Chen",
  chatRole: "buyer",
  chatReturnPage: "Home",
  sellerVerified: localStorage.getItem("sm_seller_verified") !== "false",
  galleryIndex: 0,
  toastTimer: null,
  authTab: "login",
  accounts: JSON.parse(localStorage.getItem("sm_accounts") || "[]"),
  currentUser: JSON.parse(localStorage.getItem("sm_current_user") || "null"),
  buyerOrders: JSON.parse(localStorage.getItem("sm_buyer_orders") || "[]"),
  buyerReviews: JSON.parse(localStorage.getItem("sm_buyer_reviews") || "[]"),
  buyerMessages: JSON.parse(localStorage.getItem("sm_buyer_messages") || "{}"),
  sellerApplication: JSON.parse(localStorage.getItem("sm_seller_application") || "null"),
  maxPrice: Number(localStorage.getItem("sm_max_price") || "100"),
  availability: "All",
  sortBy: "Newest"
};

const content = document.querySelector("#view-content");
const nav = document.querySelector("#bottom-nav");

const buyerNav = [
  ["Home", "home"],
  ["Explore", "explore"],
  ["Wishlist", "heart"],
  ["Orders", "orders"],
  ["Profile", "profile"]
];

const sellerNav = [
  ["Dashboard", "chart"],
  ["Products", "products"],
  ["Orders", "orders"],
  ["Messages", "messages"],
  ["Store", "store"]
];

const adminNav = [
  ["Dashboard", "chart"],
  ["Sellers", "users"],
  ["Products", "products"],
  ["Users", "profile"],
  ["Reports", "shield"]
];

const categories = [
  ["Food", "coffee"],
  ["Fashion", "shirt"],
  ["Electronics", "electronics"],
  ["Books", "book"],
  ["Accessories", "lamp"],
  ["Others", "other"]
];

function icon(name) {
  return icons[name] || icons.other;
}

function button(text, action, className = "primary-button", extra = "") {
  return `<button type="button" class="${className}" data-action="${action}" ${extra}>${text}</button>`;
}

function setPage(page) {
  state.page = page;
  render();
}

function toast(message) {
  const el = document.querySelector("#toast");
  el.textContent = message;
  el.classList.add("visible");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => el.classList.remove("visible"), 2300);
}

function productCard(product) {
  const saved = state.favorites.has(product.id);

  return `<article class="product-card" data-action="product" data-id="${product.id}" tabindex="0" aria-label="${product.title}, $${product.price}">
    <div class="product-image-wrap">
      <img class="product-image" src="${img(product.image)}" alt="${product.title}" loading="lazy" />
      <span class="product-tag">${product.tag}</span>
      <button class="favorite-button ${saved ? "is-favorite" : ""}" type="button" data-action="favorite" data-id="${product.id}" aria-label="${saved ? "Remove from" : "Add to"} wishlist">${icon(saved ? "heartFill" : "heart")}</button>
    </div>
    <div class="product-info">
      <p class="product-title">${product.title}</p>
      <p class="product-price">$${product.price}</p>
      <div class="seller-line"><img class="seller-avatar" src="${people[product.seller.split(" ")[0]]}" alt="" /><span>${product.seller}</span><span class="seller-check" title="Verified student">✓</span><span class="seller-meta">★ ${product.rating} · ${product.time}</span></div>
    </div>
  </article>`;
}

function sectionHeading(title, actionText, action) {
  return `<div class="section-heading"><h3>${title}</h3>${actionText ? `<button class="text-link" type="button" data-action="${action}">${actionText} ${icon("arrow")}</button>` : ""}</div>`;
}

function searchBox(value = "", placeholder = "Search books, decor, and more…") {
  return `<div class="search-box">${icon("search")}<input type="search" data-input="search" value="${escapeHtml(value)}" placeholder="${placeholder}" aria-label="Search marketplace" /><button class="search-filter" type="button" data-action="filters" aria-label="Filter products">${icon("filter")}</button></div>`;
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function saveBuyerData() {
  localStorage.setItem("sm_accounts", JSON.stringify(state.accounts));
  localStorage.setItem("sm_current_user", JSON.stringify(state.currentUser));
  localStorage.setItem("sm_buyer_orders", JSON.stringify(state.buyerOrders));
  localStorage.setItem("sm_buyer_reviews", JSON.stringify(state.buyerReviews));
  localStorage.setItem("sm_buyer_messages", JSON.stringify(state.buyerMessages));
}

function saveMarketplaceData() {
  localStorage.setItem("sm_products", JSON.stringify(products));
  localStorage.setItem("sm_favorites", JSON.stringify([...state.favorites]));
  localStorage.setItem("sm_seller_application", JSON.stringify(state.sellerApplication));
}

function buyerName() {
  return state.currentUser?.name || "Alex Morgan";
}

function buyerAvatar() {
  return state.currentUser?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80";
}

function getBuyerMessages(sellerName) {
  if (!Array.isArray(state.buyerMessages[sellerName])) {
    state.buyerMessages[sellerName] = [];
  }
  return state.buyerMessages[sellerName];
}

function renderExplore() {
  const query = state.query.toLowerCase();
  let selected = products.filter(product =>
    (state.searchCategory === "All items" || product.category === state.searchCategory) &&
    product.price <= state.maxPrice &&
    (state.availability === "All" || (state.availability === "Available" ? product.stock > 0 : product.stock === 0)) &&
    (!query || `${product.title} ${product.category} ${product.seller} ${product.description}`.toLowerCase().includes(query))
  );
  selected = [...selected].sort((a, b) => {
    if (state.sortBy === "Price: low to high") return a.price - b.price;
    if (state.sortBy === "Price: high to low") return b.price - a.price;
    if (state.sortBy === "Name") return a.title.localeCompare(b.title);
    return b.id - a.id;
  });
  return `<div class="screen"><h2 class="page-title">Explore</h2><p class="page-subtitle">A little bit of everything, right around campus.</p>
    ${searchBox(state.query, "What are you looking for?")}
    <div class="filter-row">${["All items", "Food", "Fashion", "Electronics", "Books", "Accessories", "Others"].map(category => `<button class="filter-chip ${state.searchCategory === category ? "selected" : ""}" type="button" data-filter="${category}">${category}</button>`).join("")}</div>
    <div class="explore-toolbar">
      <label>Max price <span>$${state.maxPrice}</span><input type="range" data-input="max-price" min="5" max="100" step="1" value="${state.maxPrice}" /></label>
      <label>Availability<select data-input="availability"><option ${state.availability === "All" ? "selected" : ""}>All</option><option ${state.availability === "Available" ? "selected" : ""}>Available</option><option ${state.availability === "Unavailable" ? "selected" : ""}>Unavailable</option></select></label>
      <label>Sort<select data-input="sort"><option ${state.sortBy === "Newest" ? "selected" : ""}>Newest</option><option ${state.sortBy === "Price: low to high" ? "selected" : ""}>Price: low to high</option><option ${state.sortBy === "Price: high to low" ? "selected" : ""}>Price: high to low</option><option ${state.sortBy === "Name" ? "selected" : ""}>Name</option></select></label>
    </div>
    <p class="result-count">${selected.length} ${selected.length === 1 ? "find" : "finds"} around Northbridge</p>
    ${selected.length ? `<div class="product-grid">${selected.map(productCard).join("")}</div>` : `<div class="empty-state"><div class="empty-illustration">${icon("explore")}</div><h3>No finds just yet</h3><p>Try another search or category. Your next favorite thing is out there.</p><button class="secondary-button" type="button" data-action="clear-search">Clear search</button></div>`}
  </div>`;
}

function renderWishlist() {
  const saved = products.filter(product => state.favorites.has(product.id));
  return `<div class="screen"><h2 class="page-title">Your wishlist</h2><p class="page-subtitle">Keep the good ones close while you decide.</p>
    ${saved.length ? `<div class="product-grid">${saved.map(productCard).join("")}</div>` : `<div class="empty-state"><div class="empty-illustration">${icon("heart")}</div><h3>Save a little something</h3><p>Tap the heart on a find you love and it’ll be waiting here.</p><button class="primary-button" type="button" data-action="Explore">Explore the market</button></div>`}
  </div>`;
}

function renderOrders() {
  const orders = state.buyerOrders;
  return `<div class="screen"><h2 class="page-title">Your orders</h2><p class="page-subtitle">All your campus pickups, in one place.</p>
    ${orders.length ? orders.map(order => {
      const product = productById(order.productId);
      if (!product) return "";
      const reviewed = state.buyerReviews.some(review => review.orderId === order.id);
      return `<div class="order-history-card"><img src="${img(product.image, 140)}" alt="${escapeHtml(product.title)}" /><div class="order-history-copy"><strong>${escapeHtml(product.title)}</strong><small>${escapeHtml(order.date)} · ${escapeHtml(order.pickup || productPickupLocation(product))}</small><div class="order-history-bottom"><b>$${product.price}</b><span class="status-badge ${order.status === "Completed" ? "green" : ""}">${escapeHtml(order.status)}</span></div>${order.status === "Ready for pickup" ? `<button class="text-link" type="button" data-action="confirm-received" data-id="${order.id}">Confirm item received ${icon("arrow")}</button>` : ""}${order.status === "Completed" && !reviewed ? `<button class="text-link" type="button" data-action="rate-product" data-id="${product.id}" data-order-id="${order.id}">Rate this product ${icon("arrow")}</button>` : reviewed ? `<small class="rating-stars">Your review submitted ✓</small>` : ""}</div></div>`;
    }).join("") : `<div class="empty-state"><div class="empty-illustration">${icon("orders")}</div><h3>No orders yet</h3><p>When you reserve a product, your order and pickup status will appear here.</p><button class="primary-button" type="button" data-action="Explore">Explore the market ${icon("arrow")}</button></div>`}
    <div class="verification-card" style="margin-top:18px"><h3>Picking up your order?</h3><p>Message your seller to find a convenient spot on campus. Remember to meet in a public place.</p></div>
  </div>`;
}

function menuRow(label, sub, glyph, action) {
  return `<button class="menu-row" type="button" data-action="${action}"><span class="menu-icon">${icon(glyph)}</span><strong>${label}</strong><small>${sub}</small><span class="chevron">›</span></button>`;
}

function roleControl() {
  return `<div class="role-control"><label for="role-select">Preview workspace</label><select id="role-select" data-input="role"><option ${state.role === "Buyer" ? "selected" : ""}>Buyer</option><option ${state.role === "Seller" ? "selected" : ""}>Seller</option><option ${state.role === "Admin" ? "selected" : ""}>Admin</option></select></div>`;
}

function renderProfile() {
  const user = state.currentUser;
  return `<div class="screen"><h2 class="page-title">Your profile</h2><p class="page-subtitle">Your campus community, all in one place.</p>
    <div class="profile-head"><img src="${buyerAvatar()}" alt="${escapeHtml(buyerName())}" /><div><h2>${escapeHtml(buyerName())} <span class="seller-check">✓</span></h2><p>${escapeHtml(user?.email || "Northbridge University · Student community")}</p><p style="margin-top:5px;color:var(--green)">✓ ${user ? "Buyer account" : "Preview profile"}</p></div></div>
    <div class="profile-stats"><div><strong>${state.buyerOrders.length}</strong><span>Purchases</span></div><div><strong>${state.buyerReviews.length}</strong><span>Reviews</span></div><div><strong>${state.favorites.size}</strong><span>Saved finds</span></div></div>
    ${roleControl()}
    <div class="menu-list">${menuRow("My orders", "Track your pickups", "orders", "Orders")}${menuRow("Saved finds", `${state.favorites.size} items`, "heart", "Wishlist")}${menuRow("Messages", "Chat with sellers", "messages", "Messages")}${menuRow("Become a seller", "Set up your campus store", "store", "Seller registration")}${menuRow(user ? "Sign out" : "Sign in / create account", user ? "Sign out of this buyer account" : "Buyer registration", "profile", user ? "buyer-logout" : "Authentication")}${menuRow("Admin sign in", "University administrators", "shield", "Admin login")}${menuRow("About StudentMarket", "How campus trading works", "book", "Welcome")}${menuRow("Help & support", "We’re happy to help", "shield", "help")}</div>
  </div>`;
}

function renderRating() {
  const product = productById(state.selectedProduct);
  if (!product) return renderOrders();
  return `<div class="screen"><button class="detail-back" type="button" data-action="back">${icon("back")} Back to orders</button><h2 class="page-title">Rate this product</h2><p class="page-subtitle">Share an honest review to help other students shop with confidence.</p>
    <div class="seller-card"><img src="${img(product.image, 140)}" alt="${escapeHtml(product.title)}"/><div class="seller-card-copy"><strong>${escapeHtml(product.title)}</strong><small>$${product.price} · ${escapeHtml(product.seller)}</small></div></div>
    <form data-form="buyer-rating"><input type="hidden" name="orderId" value="${escapeHtml(state.selectedOrderId || "")}"/><div class="form-field"><label for="buyer-rating-score">Your rating</label><select id="buyer-rating-score" name="rating" required><option value="5">★★★★★ - Excellent</option><option value="4">★★★★ - Good</option><option value="3">★★★ - Okay</option><option value="2">★★ - Not great</option><option value="1">★ - Poor</option></select></div><div class="form-field"><label for="buyer-rating-comment">Your review</label><textarea id="buyer-rating-comment" name="comment" placeholder="How was the product and your experience with the seller?" required minlength="5"></textarea></div><button class="primary-button full-button" type="submit">Submit review ${icon("arrow")}</button></form>
  </div>`;
}

function renderWelcome() {
  return `<div class="screen"><div class="empty-state" style="padding-top:35px"><span class="brand-mark" style="width:66px;height:66px;margin:0 auto 17px"><svg viewBox="0 0 32 32" fill="none"><path d="M5 11.5 16 6l11 5.5v13L16 30 5 24.5v-13Z" fill="currentColor"/><path d="M10 15h12M10 19h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg></span><span class="eyebrow">NORTHBRIDGE UNIVERSITY</span><h2 style="margin:9px auto 8px;font:800 24px var(--font-heading)">Good finds, good neighbors.</h2><p>Meet the campus marketplace made for students. Discover thoughtful finds, chat with student sellers, and keep it all local.</p><div style="width:100%;margin-top:22px"><button class="primary-button full-button" type="button" data-action="Onboarding">See how it works ${icon("arrow")}</button><button class="secondary-button full-button" style="margin-top:9px" type="button" data-action="Authentication">I already have an account</button></div></div></div>`;
}

function renderOnboarding() {
  return `<div class="screen"><button class="detail-back" type="button" data-action="back">${icon("back")} Back</button><div class="promo-card" style="height:195px;margin-top:8px"><div class="promo-copy"><span class="promo-pill">MADE FOR YOUR CAMPUS</span><h3>Good things,<br/>closer together.</h3><p>Find a new favorite from a neighbor.</p></div><div class="promo-art"><img src="${img("photo-1524995997946-a1c2e315a42f", 240)}" alt="Books ready to be discovered" /></div></div>
    <span class="eyebrow">A BETTER WAY TO BUY AND SELL ON CAMPUS</span><h2 class="page-title" style="margin-top:8px">Your campus community, in one place.</h2><p class="page-subtitle">A trusted little marketplace for the things students need, make, and pass along.</p>
    <div class="dashboard-card"><div class="listing-row"><span class="menu-icon">${icon("explore")}</span><div class="listing-copy"><strong>Find your next favorite</strong><small>Explore student-made goods and pre-loved finds nearby.</small></div></div><div class="listing-row"><span class="menu-icon">${icon("shield")}</span><div class="listing-copy"><strong>Know who you’re buying from</strong><small>Every seller is verified with their campus credentials.</small></div></div><div class="listing-row"><span class="menu-icon">${icon("messages")}</span><div class="listing-copy"><strong>Meet up, right on campus</strong><small>Chat directly and choose a public pickup spot.</small></div></div></div>
    <button class="primary-button full-button" type="button" data-action="Authentication">Create your free account ${icon("arrow")}</button>
  </div>`;
}

function renderAuthentication() {
  return `<div class="screen"><button class="detail-back" type="button" data-action="back">${icon("back")} Back</button><div style="text-align:center;padding:11px 0 17px"><span class="brand-mark" style="display:inline-grid;width:48px;height:48px"><svg viewBox="0 0 32 32" fill="none"><path d="M5 11.5 16 6l11 5.5v13L16 30 5 24.5v-13Z" fill="currentColor"/><path d="M10 15h12M10 19h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg></span><h2 class="page-title" style="margin-top:10px">Welcome to your campus market</h2><p class="page-subtitle" style="margin-bottom:0">A Northbridge student email gets you started.</p></div>
    <div class="filter-row" style="margin-top:8px"><button class="filter-chip ${state.authTab !== "register" ? "selected" : ""}" type="button" data-action="auth-login">Log in</button><button class="filter-chip ${state.authTab === "register" ? "selected" : ""}" type="button" data-action="auth-register">Create account</button></div>
    <form data-form="authentication"><div class="form-field"><label for="auth-email">University email</label><input id="auth-email" name="email" type="email" placeholder="you@northbridge.edu" required /></div><div class="form-field"><label for="auth-password">Password</label><input id="auth-password" name="password" type="password" placeholder="At least 8 characters" minlength="8" required /></div>${state.authTab === "register" ? `<div class="form-field"><label for="auth-name">Full name</label><input id="auth-name" name="name" placeholder="First and last name" required /></div><div class="form-field"><label for="auth-student-id">Student ID</label><input id="auth-student-id" name="studentId" placeholder="NBU-24-0000" required /></div><div class="form-field"><label for="auth-program">Study program</label><input id="auth-program" name="studyProgram" placeholder="e.g. Computer Science" required /></div><div class="form-field"><label for="auth-confirm-password">Confirm password</label><input id="auth-confirm-password" type="password" name="confirmPassword" placeholder="Re-enter your password" minlength="8" required /></div>` : `<button class="text-link" style="margin:0 0 13px" type="button" data-action="forgot-password">Forgot password?</button>`}<button class="primary-button full-button" type="submit">${state.authTab === "register" ? "Create student account" : "Log in"}</button></form>
    <div class="verification-card" style="margin-top:17px"><p>🔒 Your university email is only used to verify your campus membership. Your details stay private.</p></div>
  </div>`;
}

function productGallery(product) {
  const supportingImages = {
    Books: ["photo-1512820790803-83ca734da794", "photo-1495446815901-a7297e633e8d", "photo-1507842217343-583bb7270b66"],
    Fashion: ["photo-1483985988355-763728e1935b", "photo-1490481651871-ab68de25d43d", "photo-1529139574466-a303027c1d8b"],
    Electronics: ["photo-1516035069371-29a1b244cc32", "photo-1525547719571-a2d4ac8945e2", "photo-1498049794561-7780e7231661"],
    Food: ["photo-1499636136210-6f4ee915583e", "photo-1509440159596-0249088772ff", "photo-1555507036-ab1f4038808a"],
    Accessories: ["photo-1544816155-12df9643f363", "photo-1553062407-98eeb64c6a62", "photo-1553062407-98eeb64c6a62"],
    Others: ["photo-1495474472287-4d71bcdd2085", "photo-1485955900006-10f4d324d411", "photo-1507473885765-e6ed057f782c"]
  };
  return [product.image, ...(supportingImages[product.category] || supportingImages.Others)].slice(0, 4);
}

function productPickupLocation(product) {
  const locations = {
    1: "Northbridge Library · Main entrance",
    2: "Arts Hall · Studio lobby",
    3: "Student Union · East entrance",
    4: "Bookstore plaza",
    5: "Media Lab · Front desk",
    6: "Biology Greenhouse · Lobby",
    7: "Northbridge Library · Study commons",
    8: "Campus greenhouse",
    9: "Student Union · Coffee counter",
    10: "Design Building · Atrium"
  };
  return locations[product.id] || "Northbridge Student Union";
}

function renderAdminLogin() {
  return `<div class="screen"><button class="detail-back" type="button" data-action="back">${icon("back")} Back</button><div style="padding:18px 0 12px"><span class="menu-icon" style="width:42px;height:42px">${icon("shield")}</span><h2 class="page-title" style="margin-top:12px">Marketplace admin</h2><p class="page-subtitle">Sign in with your university administrator account.</p></div>
    <form data-form="admin-login"><div class="form-field"><label for="admin-email">Administrator email</label><input id="admin-email" type="email" placeholder="name@northbridge.edu" required /></div><div class="form-field"><label for="admin-password">Password</label><input id="admin-password" type="password" placeholder="Enter your password" required /></div><div class="verification-card"><p>Admin access is restricted to authorized Northbridge University staff. All actions are logged.</p></div><button class="primary-button full-button" type="submit">Secure sign in ${icon("arrow")}</button></form>
  </div>`;
}

function renderProductDetail() {
  const product = productById(state.selectedProduct) || products[0];
  const images = productGallery(product);
  const galleryIndex = ((state.galleryIndex % images.length) + images.length) % images.length;
  const saved = state.favorites.has(product.id);
  return `<div class="screen"><button class="detail-back" type="button" data-action="back">${icon("back")} Back to ${state.previousPage === "Home" ? "home" : "explore"}</button>
    <div class="detail-gallery">
      <div class="gallery-main"><img class="gallery-main-image" src="${img(images[galleryIndex], 900)}" alt="${product.title} photo ${galleryIndex + 1}" /><span class="gallery-count">${String(galleryIndex + 1).padStart(2, "0")} <i>/</i> ${String(images.length).padStart(2, "0")}</span><button class="gallery-arrow gallery-previous" type="button" data-action="gallery-previous" aria-label="Previous product photo">${icon("back")}</button><button class="gallery-arrow gallery-next" type="button" data-action="gallery-next" aria-label="Next product photo">${icon("arrow")}</button></div>
      <div class="gallery-thumbnails" aria-label="Product photos">${images.map((image, index) => `<button class="gallery-thumbnail ${index === galleryIndex ? "active" : ""}" type="button" data-gallery-index="${index}" aria-label="Show product photo ${index + 1}" aria-pressed="${index === galleryIndex}"><img src="${img(image, 150)}" alt="" /></button>`).join("")}</div>
    </div>
    <div class="detail-top"><h1>${product.title}</h1><span class="detail-price">$${product.price}</span></div>
    <div class="detail-meta"><span class="detail-condition">${product.tag}</span><span>·</span><span>Listed ${product.time}</span><span class="status-badge ${product.stock === 0 ? "red" : "green"}" style="margin-left:auto">${product.stock === 0 ? "Sold out" : "Available"}</span></div>
    <div class="detail-rating-line"><span class="rating-stars">★</span><strong>${product.rating}</strong><span>Seller rating · ${state.buyerReviews.filter(review => review.productId === product.id).length + 12} reviews</span></div>
    <h3 class="detail-label">About this item</h3><p class="detail-copy">${product.description}</p>
    <div class="pickup-card"><span class="pickup-icon">${icon("pin")}</span><div><strong>Campus pickup</strong><small>${productPickupLocation(product)}</small></div><span class="pickup-chevron">›</span></div>
    <h3 class="detail-label seller-section-label">Seller</h3><div class="seller-card"><img src="${people[product.seller.split(" ")[0]] || people.Maya}" alt="" /><div class="seller-card-copy"><strong>${product.seller} <span class="seller-check">✓</span></strong><small>Verified student seller · ★ ${product.rating} rating</small></div><button class="text-link" type="button" data-action="seller-profile">Profile ${icon("arrow")}</button></div>
    <div class="detail-actions"><button class="primary-button" type="button" data-action="place-order" data-id="${product.id}" ${product.stock === 0 ? "disabled" : ""}>${icon("orders")} ${product.stock === 0 ? "Sold out" : "Reserve item"}</button><button class="secondary-button" type="button" data-action="contact">${icon("messages")} Contact seller</button><button class="secondary-button wishlist-action ${saved ? "saved" : ""}" type="button" data-action="favorite" data-id="${product.id}">${icon(saved ? "heartFill" : "heart")} ${saved ? "Saved" : "Add to wishlist"}</button></div>
    ${state.buyerReviews.some(review => review.productId === product.id) ? `<h3 class="detail-label">Buyer reviews</h3>${state.buyerReviews.filter(review => review.productId === product.id).map(review => `<div class="verification-card"><span class="rating-stars">${"★".repeat(review.rating)}${"☆".repeat(5-review.rating)}</span><p>${escapeHtml(review.comment)}</p><small>${escapeHtml(review.name)} · ${escapeHtml(review.date)}</small></div>`).join("")}` : ""}
  </div>`;
}

function renderSellerProfile() {
  const product = productById(state.selectedProduct) || products[0];
  const sellerName = product.seller;
  return `<div class="screen"><button class="detail-back" type="button" data-action="back">${icon("back")} Back to listing</button>
    <div class="profile-head"><img src="${people[sellerName.split(" ")[0]]}" alt="" /><div><h2>${sellerName} <span class="seller-check">✓</span></h2><p>Northbridge student seller</p><p class="rating-stars" style="margin-top:5px">★★★★★ <span style="color:#85807b"> 4.9 · 12 reviews</span></p></div></div>
    <div class="profile-stats"><div><strong>18</strong><span>Items sold</span></div><div><strong>4.9</strong><span>Rating</span></div><div><strong>1h</strong><span>Response time</span></div></div>
    <div class="store-banner"><span class="menu-icon">${icon("shield")}</span><div class="store-banner-copy"><strong>Verified Northbridge student</strong><small>Campus pickup · Friendly, reliable seller</small></div></div>
    ${sectionHeading(`Things from ${sellerName.split(" ")[0]}`, "", "")}<div class="product-grid seller-profile-products">${products.filter(item => item.seller === sellerName).map(productCard).join("") || productCard(product)}</div>
    <button class="primary-button full-button" style="margin-top:16px" type="button" data-action="contact">${icon("messages")} Message ${sellerName.split(" ")[0]}</button>
  </div>`;
}

function renderChat() {
  const sellerMode = state.role === "Seller";
  if (state.page === "Messages" && !state.chatWith) return renderMessages();
  const otherName = state.chatWith || (sellerMode ? "Jamie Wilson" : "Maya Chen");
  const otherAvatar = people[otherName.split(" ")[0]] || people.Maya;
  const returnLabel = state.chatReturnPage === "Product detail" ? "Back to product" : `Back to ${state.chatReturnPage.toLowerCase()}`;
  return `<div class="screen"><div class="chat-header"><button type="button" data-action="back" aria-label="${returnLabel}">${icon("back")}</button><img src="${otherAvatar}" alt="" /><div class="chat-header-copy"><strong>${otherName}</strong><small>● Active now</small></div><button class="icon-button" style="margin-left:auto" type="button" data-action="chat-info" aria-label="Conversation details">${icon("more")}</button></div>
    <div class="chat-messages"><span class="chat-date">YOUR CONVERSATION</span>${getBuyerMessages(otherName).length ? getBuyerMessages(otherName).map(message => `<div class="bubble ${message.sender === "buyer" ? "outgoing" : "incoming"}">${escapeHtml(message.text)}<time>${escapeHtml(message.time)}</time></div>`).join("") : `<div class="empty-state" style="padding:16px 8px"><p>Start a conversation with ${escapeHtml(otherName)} about the product or campus pickup.</p></div>`}</div>
    <form class="chat-input" data-form="chat"><input name="message" placeholder="Write a message…" aria-label="Message" autocomplete="off" /><button type="submit" aria-label="Send message">${icon("send")}</button></form>
  </div>`;
}

function renderMessages() {
  const conversations = [
    ["Maya Chen", "photo-1534528741775-53994a69daeb", "That works perfectly. See you there!", "11:28 AM", "2"],
    ["Leo Martinez", "photo-1500648767791-00dcc994a43e", "Thanks! I can meet you by the studio.", "Yesterday", ""],
    ["Ivy Brooks", "photo-1531123897727-8f129e1688ce", "Is the lamp still available?", "Yesterday", ""]
  ];
  return `<div class="screen"><h2 class="page-title">Messages</h2><p class="page-subtitle">${state.role === "Seller" ? "Keep in touch with your campus community." : "Easy conversations, easy campus pickups."}</p>
    ${conversations.map(([name, photo, message, time, count]) => `<div class="conversation" data-action="open-chat" data-name="${name}"><img src="${img(photo, 120)}" alt="" /><div class="conversation-copy"><strong>${name} <span class="seller-check">✓</span></strong><p>${message}</p></div><div class="conversation-meta">${time}${count ? `<b>${count}</b>` : ""}</div></div>`).join("")}
  </div>`;
}

function renderDashboard() {
  const admin = state.role === "Admin";
  const sellerListings = products.filter(product => product.seller === "Maya Chen");
  const activeProducts = sellerListings.filter(product => product.stock > 0);
  const lowStock = sellerListings.filter(product => product.stock > 0 && product.stock <= 2).length;
  const stockCount = sellerListings.reduce((total, product) => total + product.stock, 0);
  const stats = admin
    ? [["Students", "2,486", "+8.2%", "users"], ["Active sellers", "184", "+12.4%", "store"], ["Live listings", "936", "+6.1%", "products"], ["To review", "10", "Needs attention", "shield"]]
    : [["Active products", activeProducts.length, "Across your store", "products"], ["Incoming orders", "2", "1 needs attention", "orders"], ["Low stock", lowStock, "Restock soon", "shield"], ["Units in stock", stockCount, "Ready to sell", "products"]];
  const sectionName = admin ? "Needs your review" : "Incoming orders";
  const sellerGreeting = `<div class="dash-greeting seller-dash-greeting"><div><span class="eyebrow">SELLER DASHBOARD</span><h2>Good afternoon, Maya</h2><button class="dash-store-link" type="button" data-action="Store"><span class="seller-check">✓</span> Maya’s study nook <span class="status-badge ${state.sellerVerified ? "green" : ""}">${state.sellerVerified ? "Verified seller" : "Pending verification"}</span></button></div><img class="welcome-avatar" src="${people.Maya}" alt="Maya Chen" /></div>`;
  return `<div class="screen">
    ${admin ? roleControl() : ""}
    ${admin ? `<div class="dash-greeting"><div><span class="eyebrow">Northbridge marketplace</span><h2>Admin overview</h2><p>Here’s what’s happening across campus.</p></div><span class="dash-date">MON, OCT 21</span></div>` : sellerGreeting}
    ${!admin && !state.sellerVerified ? `<div class="verification-card"><h3>Seller verification in progress</h3><p>Your listings can’t be published until a campus admin verifies your student account.</p><button class="text-link" type="button" data-action="Verification status">View application status ${icon("arrow")}</button></div>` : ""}
    <div class="stat-grid">${stats.map(stat => `<div class="stat-card"><div class="stat-top"><span>${stat[0]}</span><span class="stat-icon">${icon(stat[3])}</span></div><div class="stat-value">${stat[1]}<span class="${admin ? "stat-change" : "stat-note"}">${stat[2]}</span></div></div>`).join("")}</div>
    ${admin ? "" : `<div class="quick-actions" aria-label="Seller quick actions"><button class="quick-action quick-action-primary" type="button" data-action="add-product"><span class="quick-action-icon">${icon("plus")}</span><span>Add product</span></button><button class="quick-action" type="button" data-nav="Products"><span class="quick-action-icon">${icon("products")}</span><span>Manage products</span></button><button class="quick-action" type="button" data-nav="Orders"><span class="quick-action-icon">${icon("orders")}</span><span>Manage orders</span></button></div>
    <div class="dashboard-card stock-summary"><div class="section-heading"><h3>Product stock summary</h3><button class="text-link" type="button" data-action="Inventory">Manage stock ${icon("arrow")}</button></div><div class="stock-summary-content"><span class="stock-summary-mark">${icon("products")}</span><div class="stock-summary-copy"><strong>${stockCount} units ready to sell</strong><small>${lowStock} ${lowStock === 1 ? "product needs" : "products need"} a restock</small></div><span class="status-badge ${lowStock ? "" : "green"}">${lowStock ? "Check stock" : "Healthy"}</span></div></div>`}
    <div class="dashboard-card">${sectionHeading(admin ? sectionName : "Recent order activity", admin ? "Review all" : "Manage orders", admin ? "Sellers" : "Orders")}
      ${admin
        ? `<div class="order-row"><img class="order-thumb" src="${people.Ava}" alt="" /><div class="order-row-copy"><strong>10 seller applications</strong><small>Awaiting review · Seller verification</small></div><span class="status-badge">Review</span></div><div class="order-row"><img class="order-thumb" src="${img(products[4].image, 100)}" alt="" /><div class="order-row-copy"><strong>2 product reports</strong><small>Flagged by students · Moderation</small></div><span class="status-badge red">Action</span></div>`
        : `<div class="order-row"><img class="order-thumb" src="${img(productById(1).image, 100)}" alt="" /><div class="order-row-copy"><strong>Calculus, 9th Edition</strong><small>Jamie Wilson · Pickup requested</small></div><span class="status-badge">New</span></div><div class="order-row"><img class="order-thumb" src="${img(productById(7).image, 100)}" alt="" /><div class="order-row-copy"><strong>Campus study planner</strong><small>Riley Park · Paid · Pickup today</small></div><span class="status-badge green">Ready</span></div>`}
    </div>
    <div class="dashboard-card">${sectionHeading(admin ? "Seller applications" : "Recent product listings", admin ? "Manage" : "Manage products", admin ? "Sellers" : "Products")}
      ${admin
        ? `<div class="listing-row"><img src="${people.Ava}" alt="" /><div class="listing-copy"><strong>Ava Patel</strong><small>Student ID ending in 4821</small></div><span class="status-badge">Pending</span></div><div class="listing-row"><img src="${people.Leo}" alt="" /><div class="listing-copy"><strong>Leo Martinez</strong><small>Student ID ending in 1093</small></div><span class="status-badge">Pending</span></div>`
        : sellerListings.slice(0, 3).map(product => `<div class="listing-row"><img src="${img(product.image, 100)}" alt="" /><div class="listing-copy"><strong>${product.title}</strong><small>$${product.price} · ${product.stock} in stock</small></div><span class="status-badge ${product.stock <= 2 ? "" : "green"}">${product.stock <= 2 ? "Low stock" : "Active"}</span></div>`).join("")}
    </div>
  </div>`;
}

function renderSellerRegistration() {
  return `<div class="screen"><button class="detail-back" type="button" data-action="back">${icon("back")} Back to profile</button><h2 class="page-title">Open your campus shop</h2><p class="page-subtitle">A few details, a quick student check, and you’re on your way.</p>
    <div class="verification-card"><div class="verification-mark">${icon("shield")}</div><h3>Student sellers, verified</h3><p>We verify every seller with their university email and student ID. It keeps our marketplace friendly, safe, and just for campus.</p></div>
    <form data-form="seller-registration">
    <div class="form-field"><label for="store-name">Store name</label><input id="store-name" name="storeName" placeholder="e.g. Maya’s study nook" required /></div>
    <div class="form-field"><label for="store-description">Store description</label><textarea id="store-description" name="storeDescription" placeholder="Tell buyers what you make or sell" required minlength="10"></textarea></div>
    <div class="form-field"><label for="student-email">University email</label><input id="student-email" name="email" type="email" placeholder="you@northbridge.edu" required /><span class="form-hint">Use your active Northbridge student email</span></div>
    <div class="form-field"><label for="student-id">Student ID</label><input id="student-id" name="studentId" placeholder="Your university ID number" required /></div>
    <div class="form-field"><label for="seller-contact">Contact number</label><input id="seller-contact" name="contact" type="tel" placeholder="+1..." required /></div>
    <div class="upload-box">＋<div><strong>Add verification documents</strong>Student ID or official enrollment proof · Never shown publicly</div></div>
    <button class="primary-button full-button" type="submit">Submit for verification ${icon("arrow")}</button>
    </form>
    <p style="text-align:center;color:#8f8983;font-size:9px;line-height:1.6">Verification usually takes 1–2 university days.</p>
  </div>`;
}
function renderVerification() {
  return `<div class="screen"><h2 class="page-title">Seller verification</h2><p class="page-subtitle">We’re making sure every shop is a real Northbridge student.</p>
    <div class="verification-card"><div class="verification-mark">${icon("shield")}</div><h3>Application in review</h3><p>Your details are with our campus team. We’ll send you a notification as soon as your shop is ready to go.</p></div>
    <div class="dashboard-card"><div class="section-heading"><h3>Your application</h3><span class="status-badge">In review</span></div><div class="listing-row"><span class="step-number">✓</span><div class="listing-copy"><strong>Store details received</strong><small>Maya’s study nook</small></div><span class="status-badge green">Done</span></div><div class="listing-row"><span class="step-number">✓</span><div class="listing-copy"><strong>Student ID submitted</strong><small>Submitted Oct 21</small></div><span class="status-badge green">Done</span></div><div class="listing-row"><span class="step-number">3</span><div class="listing-copy"><strong>Campus team review</strong><small>Usually 1–2 university days</small></div><span class="status-badge">In progress</span></div></div>
    <div class="verification-card"><h3>What happens next?</h3><p>Once approved, you can publish products and start chatting with buyers. Products can’t be published before seller verification.</p></div>
    ${button("Back to dashboard", "Dashboard", "secondary-button full-button")}
  </div>`;
}
function renderSellerProducts() {
  const listings = products.filter(product => product.seller === "Maya Chen");
  return `<div class="screen"><div class="section-heading"><div><h2 class="page-title" style="font-size:21px">Your products</h2><p class="page-subtitle" style="margin:5px 0 0">Keep your little shop up to date.</p></div><div style="display:flex;align-items:center;gap:10px"><button class="text-link" type="button" data-action="Inventory">Inventory</button>${button(`${icon("plus")} Add`, "add-product", "primary-button")}</div></div>
    <div class="filter-row" style="margin-top:17px"><button class="filter-chip selected">All · 14</button><button class="filter-chip">Active · 12</button><button class="filter-chip">Drafts · 2</button><button class="filter-chip">Sold · 8</button></div>
    <div class="table-list"><div class="table-header"><span>PRODUCT</span><span>STATUS</span></div>
      ${listings.map(product => `<div class="listing-row"><img src="${img(product.image, 120)}" alt="" /><div class="listing-copy"><strong>${product.title}</strong><small>$${product.price} · ${product.stock} in stock</small></div><div style="display:flex;gap:5px"><button class="status-badge ${product.stock === 0 ? "red" : product.stock <= 2 ? "" : "green"}" type="button" data-action="edit-product" data-id="${product.id}">${product.stock === 0 ? "Sold out" : product.stock <= 2 ? "Low stock" : "Edit"}</button><button class="seller-reject-button" type="button" data-action="delete-product" data-id="${product.id}" aria-label="Delete ${escapeHtml(product.title)}">Delete</button></div></div>`).join("")}
    </div>
  </div>`;
}
function renderInventory() {
  const listings = products.filter(product => product.seller === "Maya Chen");
  return `<div class="screen"><button class="detail-back" type="button" data-action="back">${icon("back")} Back to products</button><h2 class="page-title">Inventory</h2><p class="page-subtitle">Update availability as things sell or come back in stock.</p>
    ${listings.map(product => `<div class="listing-row"><img src="${img(product.image, 120)}" alt="" /><div class="listing-copy"><strong>${product.title}</strong><small>${product.stock === 0 ? "Currently unavailable" : `$${product.price} · ${product.stock} available`}</small></div><div class="quantity-control"><button type="button" data-action="decrease-stock" data-id="${product.id}" aria-label="Decrease ${product.title} stock">−</button><span>${product.stock}</span><button type="button" data-action="increase-stock" data-id="${product.id}" aria-label="Increase ${product.title} stock">+</button></div></div>`).join("")}
  </div>`;
}
function renderAddProduct(edit = false) {
  const product = edit ? productById(state.selectedProduct) || products[0] : null;
  return `<div class="screen"><button class="detail-back" type="button" data-action="back">${icon("back")} Back to products</button><h2 class="page-title">${edit ? "Edit your listing" : "Add a new find"}</h2><p class="page-subtitle">${edit ? "A quick update keeps your shop looking its best." : "Good photos and honest details help your find stand out."}</p>
    <form data-form="product">
    <div class="upload-box">＋<div><strong>Add up to 5 photos</strong>Clear, well-lit photos work best · JPG or PNG</div></div>
    <div class="form-field"><label for="product-name">What are you selling?</label><input id="product-name" name="title" value="${product ? escapeHtml(product.title) : ""}" placeholder="e.g. Vintage desk lamp" required /></div>
    <div class="form-field"><label for="product-category">Category</label><select id="product-category" name="category">${["Food", "Fashion", "Electronics", "Books", "Accessories", "Others"].map(category => `<option ${product && product.category === category ? "selected" : ""}>${category}</option>`).join("")}</select></div>
    <div class="form-field"><label for="product-price">Price ($)</label><input id="product-price" name="price" type="number" min="0.01" step="0.01" value="${product ? product.price : ""}" placeholder="0.00" required /></div>
    <div class="form-field"><label for="product-stock">Available quantity</label><input id="product-stock" name="stock" type="number" min="0" value="${product ? product.stock : 1}" required /></div>
    <div class="form-field"><label for="product-description">Description</label><textarea id="product-description" name="description" placeholder="Share a little about your find, its condition, and pickup details…">${product ? escapeHtml(product.description) : ""}</textarea></div>
    <button class="primary-button full-button" type="submit">${edit ? "Save changes" : "Publish listing"}</button>
    ${state.sellerVerified ? "" : `<p style="text-align:center;color:#8f8983;font-size:9px">Only verified sellers can publish listings.</p>`}
    </form>
  </div>`;
}
function renderOrdersManage() {
  return `<div class="screen"><h2 class="page-title">Orders</h2><p class="page-subtitle">A smooth pickup makes a happy neighbor.</p>
    <div class="filter-row"><button class="filter-chip selected">Needs attention · 2</button><button class="filter-chip">Ready for pickup · 3</button><button class="filter-chip">Completed</button></div>
    <div class="dashboard-card"><div class="section-heading"><h3>Needs attention</h3><span class="status-badge">2 new</span></div>
      <div class="order-row"><img class="order-thumb" src="${img(products[0].image, 100)}" alt="" /><div class="order-row-copy"><strong>Calculus, 9th Edition</strong><small>Jamie Wilson · Pickup requested</small></div><span class="status-badge">New</span></div>
      <p style="color:#79736d;font-size:9px;line-height:1.6">“Hi! Could we meet by the library around 2pm?”</p><button class="primary-button full-button" type="button" data-action="confirm-order">Confirm pickup</button>
      <div class="order-row" style="margin-top:12px"><img class="order-thumb" src="${img(products[6].image, 100)}" alt="" /><div class="order-row-copy"><strong>Campus study planner</strong><small>Taylor Green · Pickup requested</small></div><span class="status-badge">New</span></div>
      <button class="secondary-button full-button" type="button" style="margin-top:4px" data-action="contact">Message buyer</button>
    </div>
  </div>`;
}
function renderStore() {
  return `<div class="screen"><h2 class="page-title">Your store</h2><p class="page-subtitle">Make your shop feel like you.</p>${roleControl()}
    <div class="store-banner"><img src="${people.Maya}" alt="" /><div class="store-banner-copy"><strong>Maya’s study nook <span class="seller-check">✓</span></strong><small>Verified seller · Northbridge University</small><span class="rating-stars">★★★★★ <span style="color:#85807b">4.9 · 12 reviews</span></span></div></div>
    <div class="form-field"><label for="store-about">About your store</label><textarea id="store-about">Thoughtful finds for studying, slow mornings, and small spaces. Always happy to meet on campus!</textarea></div>
    <div class="form-field"><label for="pickup">Preferred pickup spot</label><input id="pickup" value="Northbridge Library, main entrance" /></div>
    <div class="form-field"><label for="availability">Availability</label><select id="availability"><option>Available for campus pickup</option><option>Temporarily away</option></select></div>
    <button class="primary-button full-button" type="button" data-action="save-store">Save store profile</button>
    <div class="menu-list">${menuRow("Sales history", "Recent earnings and completed orders", "chart", "Sales history")}${menuRow("Verification status", "Verified Northbridge student", "shield", "Verification status")}</div>
  </div>`;
}
function renderSellerRegistrationDone() {
  return `<div class="screen"><h2 class="page-title">Your seller profile</h2><p class="page-subtitle">Manage the details that build trust with buyers.</p><div class="profile-head"><img src="${people.Maya}" alt="" /><div><h2>Maya Chen <span class="seller-check">✓</span></h2><p>Verified Northbridge student</p><p class="rating-stars" style="margin-top:5px">★★★★★ <span style="color:#85807b">4.9 seller rating</span></p></div></div>${roleControl()}<div class="menu-list">${menuRow("Store information", "Name, bio, pickup", "store", "Store")}${menuRow("Verification status", "Verified student", "shield", "Verification status")}${menuRow("Sales history", "Your recent earnings", "chart", "Sales history")}</div></div>`;
}
function renderSalesHistory() {
  return `<div class="screen"><h2 class="page-title">Sales history</h2><p class="page-subtitle">Little sales add up to something good.</p><div class="verification-card" style="background:var(--orange-pale);border-color:#f8dfcb"><span class="eyebrow">TOTAL EARNED THIS MONTH</span><h2 style="margin:6px 0 0;font:800 28px var(--font-heading)">$1,248.00</h2><p style="margin-top:5px">↑ 18.4% compared to last month</p></div>
    ${sectionHeading("Recent sales", "", "")}
    ${["Calculus, 9th Edition|$18|Oct 20 · Jamie Wilson", "Ceramic pour-over set|$24|Oct 19 · Taylor Green", "Canvas tote · terracotta|$12|Oct 18 · Riley Park", "Desk lamp · warm glow|$16|Oct 16 · Jordan Lee"].map((item, index) => { const [title, price, buyer] = item.split("|"); return `<div class="order-history-card"><img src="${img(products[index].image, 130)}" alt="" /><div class="order-history-copy"><strong>${title}</strong><small>${buyer}</small><div class="order-history-bottom"><b>${price}</b><span class="status-badge green">Completed</span></div></div></div>`; }).join("")}
  </div>`;
}

function renderAdminList(page) {
  if (page === "Sellers") {
    const metrics = [
      ["Total registered", sellerTotals.total, "users", "All"],
      ["Verified sellers", sellerTotals.verified, "shield", "Verified"],
      ["Pending requests", sellerTotals.pending, "orders", "Pending"],
      ["Rejected", sellerTotals.rejected, "products", "Rejected"]
    ];
    const query = state.sellerQuery.trim().toLowerCase();
    const visibleSellers = sellerRecords.filter(seller =>
      (state.sellerFilter === "All" || seller.status === state.sellerFilter) &&
      (!query || `${seller.name} ${seller.studentId} ${seller.store} ${seller.email}`.toLowerCase().includes(query))
    );
    return `<div class="screen admin-seller-screen">${roleControl()}
      <div class="admin-page-heading"><div><span class="eyebrow">ADMIN DASHBOARD</span><h2 class="page-title">Seller management</h2><p class="page-subtitle">Review student registrations and keep the campus marketplace trusted.</p></div><span class="admin-page-icon">${icon("users")}</span></div>
      <div class="admin-seller-metrics">${metrics.map(([label, value, glyph, filter]) => `<button class="admin-metric ${state.sellerFilter === filter ? "active" : ""}" type="button" data-seller-filter="${filter}"><span class="admin-metric-top"><span>${label}</span><span class="stat-icon">${icon(glyph)}</span></span><strong>${value.toLocaleString()}</strong></button>`).join("")}</div>
      <div class="seller-search">${icon("search")}<input type="search" data-input="seller-search" value="${escapeHtml(state.sellerQuery)}" placeholder="Search name, student ID, or store…" aria-label="Search sellers" /><button class="search-filter" type="button" data-action="seller-filters" aria-label="Seller status filters">${icon("filter")}</button></div>
      <div class="filter-row seller-filter-row">${["All", "Pending", "Verified", "Rejected"].map(filter => `<button class="filter-chip ${state.sellerFilter === filter ? "selected" : ""}" type="button" data-seller-filter="${filter}">${filter === "Pending" ? `Pending · ${sellerTotals.pending}` : filter === "Verified" ? `Verified · ${sellerTotals.verified}` : filter === "Rejected" ? `Rejected · ${sellerTotals.rejected}` : "All sellers"}</button>`).join("")}</div>
      <div class="seller-results-line"><strong>Seller registrations</strong><span>Showing ${visibleSellers.length} of ${sellerTotals.total.toLocaleString()}</span></div>
      <div class="seller-admin-list">${visibleSellers.length ? visibleSellers.map(seller => `<article class="seller-admin-card">
        <div class="seller-admin-main-row"><img class="seller-admin-avatar" src="${seller.photo}" alt="${seller.name}" /><div class="seller-admin-identity"><div class="seller-name-line"><strong>${seller.name}</strong><span class="status-badge ${seller.status === "Verified" ? "green" : seller.status === "Rejected" ? "red" : ""}">${seller.status}</span></div><span class="seller-id">${seller.studentId}</span><span class="seller-registered">Registered ${seller.registered}</span></div><button class="seller-detail-icon" type="button" data-action="seller-admin" data-id="${seller.id}" aria-label="View ${seller.name} details">${icon("arrow")}</button></div>
        <div class="seller-admin-store"><span class="menu-icon">${icon("store")}</span><span>${seller.store}</span><span>${seller.listings} listings</span></div>
        <div class="seller-admin-actions"><button class="secondary-button" type="button" data-action="seller-admin" data-id="${seller.id}">View details</button>${seller.status === "Pending" ? `<button class="seller-reject-button" type="button" data-action="reject-seller" data-id="${seller.id}">Reject</button><button class="primary-button" type="button" data-action="approve-seller" data-id="${seller.id}">Approve</button>` : ""}</div>
      </article>`).join("") : `<div class="empty-state"><div class="empty-illustration">${icon("users")}</div><h3>No matching sellers</h3><p>Try a different name, student ID, or status filter.</p><button class="secondary-button" type="button" data-action="clear-seller-search">Clear search</button></div>`}</div>
    </div>`;
  }
  if (page === "Users") {
    return `<div class="screen">${roleControl()}<h2 class="page-title">Student accounts</h2><p class="page-subtitle">Keep Northbridge’s student community safe and in good standing.</p>${searchBox("", "Search students…")}<div class="filter-row"><button class="filter-chip selected">All · 2,486</button><button class="filter-chip">Active</button><button class="filter-chip">Flagged · 4</button></div><div class="table-list">${[["Alex Morgan","Buyer · Joined Sep 2024","Active"],["Maya Chen","Seller · 14 listings","Active"],["Sam Rivera","Buyer · Joined Oct 2024","Active"],["Taylor Green","Buyer · 2 reports received","Flagged"]].map(item => `<div class="conversation"><span class="menu-icon">${icon("profile")}</span><div class="conversation-copy"><strong>${item[0]}</strong><p>${item[1]}</p></div><span class="status-badge ${item[2] === "Active" ? "green" : "red"}">${item[2]}</span></div>`).join("")}</div></div>`;
  }
  if (page === "Reports") {
    return `<div class="screen">${roleControl()}<h2 class="page-title">Community reports</h2><p class="page-subtitle">A thoughtful marketplace is a team effort.</p><div class="filter-row"><button class="filter-chip selected">Open · 4</button><button class="filter-chip">Resolved · 18</button></div>
      ${[["Listing report · Vintage camera","Reported by Jordan Lee · 2h ago","“Item description doesn’t match the photos.”"],["Seller conduct · Sam Rivera","Reported by Taylor Green · Yesterday","“Seller hasn’t responded after payment.”"],["Listing report · Study notes","Reported by Alex Morgan · Yesterday","“This listing appears to be a duplicate.”"]].map((item, i) => `<div class="report-card"><div class="report-card-head"><strong>${item[0]}</strong><span class="status-badge ${i === 0 ? "red" : ""}">${i === 0 ? "Urgent" : "Open"}</span></div><p>${item[1]}<br />${item[2]}</p><div class="report-actions"><button data-action="resolve-report">Mark resolved</button><button data-action="moderate-product">Review listing</button></div></div>`).join("")}
    </div>`;
  }
  return renderAdminProducts();
}
function renderAdminProducts() {
  return `<div class="screen">${roleControl()}<h2 class="page-title">Product moderation</h2><p class="page-subtitle">Everything listed in the Northbridge community.</p>${searchBox("", "Search products…")}<div class="filter-row"><button class="filter-chip selected">All · 936</button><button class="filter-chip">Reported · 2</button><button class="filter-chip">Removed · 8</button></div>
    ${products.slice(0, 4).map((product, i) => `<div class="listing-row"><img src="${img(product.image, 120)}" alt="" /><div class="listing-copy"><strong>${product.title}</strong><small>${product.seller} · ${product.category}</small></div><button class="status-badge ${i === 2 ? "red" : "green"}" data-action="${i === 2 ? "moderate-product" : "product-action"}">${i === 2 ? "Reported" : "Live"}</button></div>`).join("")}
  </div>`;
}
function renderSellerAdminDetail() {
  const seller = sellerRecords.find(record => record.id === state.selectedSellerId) || sellerRecords[0];
  const statusClass = seller.status === "Verified" ? "green" : seller.status === "Rejected" ? "red" : "";
  return `<div class="screen"><button class="detail-back" type="button" data-action="back">${icon("back")} Back to seller management</button><h2 class="page-title">${seller.status === "Pending" ? "Review seller application" : "Seller details"}</h2><p class="page-subtitle">Review student identity and registration information.</p>
    <div class="profile-head"><img src="${seller.photo}" alt="${seller.name}" /><div><h2>${seller.name}</h2><p>${seller.store} · Northbridge University</p><span class="status-badge ${statusClass}" style="display:inline-block;margin-top:6px">${seller.status}</span></div></div>
    <div class="dashboard-card" style="margin-top:16px"><div class="section-heading"><h3>Student identity</h3>${icon("shield")}</div>
      <div class="listing-row"><span class="menu-icon">${icon("profile")}</span><div class="listing-copy"><strong>University email</strong><small>${seller.email}</small></div><span class="status-badge green">Verified</span></div>
      <div class="listing-row"><span class="menu-icon">${icon("book")}</span><div class="listing-copy"><strong>Student ID</strong><small>${seller.studentId}</small></div><button class="text-link" type="button" data-action="view-id">View ID</button></div>
      <div class="listing-row"><span class="menu-icon">${icon("store")}</span><div class="listing-copy"><strong>Store name</strong><small>${seller.store}</small></div></div>
      <div class="listing-row"><span class="menu-icon">${icon("orders")}</span><div class="listing-copy"><strong>Registration date</strong><small>${seller.registered}</small></div></div>
    </div>
    <div class="verification-card"><h3>Seller’s note</h3><p>“${seller.note}”</p></div>
    ${seller.status === "Pending" ? `<button class="primary-button full-button" type="button" data-action="approve-seller" data-id="${seller.id}">${icon("shield")} Approve seller</button><button class="seller-reject-button full-button" style="margin-top:9px" type="button" data-action="reject-seller" data-id="${seller.id}">Reject registration</button>` : ""}
  </div>`;
}
function updateSellerStatus(id, nextStatus) {
  const seller = sellerRecords.find(record => record.id === id);
  if (!seller || seller.status !== "Pending") return null;
  seller.status = nextStatus;
  sellerTotals.pending -= 1;
  sellerTotals[nextStatus.toLowerCase()] += 1;
  return seller;
}
function render() {
  const page = state.page;
  const views = {
    Home: renderHome,
    Explore: renderExplore,
    Wishlist: renderWishlist,
    Orders: state.role === "Seller" ? renderOrdersManage : renderOrders,
    Profile: renderProfile,
    Dashboard: renderDashboard,
    Products: state.role === "Seller" ? renderSellerProducts : renderAdminProducts,
    Messages: renderMessages,
    Store: renderStore,
    "Product detail": renderProductDetail,
    "Seller profile": renderSellerProfile,
    "Rate product": renderRating,
    Chat: renderChat,
    "Seller registration": renderSellerRegistration,
    "Verification status": renderVerification,
    "Add product": () => renderAddProduct(false),
    "Edit product": () => renderAddProduct(true),
    Inventory: renderInventory,
    "Sales history": renderSalesHistory,
    "Seller detail": renderSellerAdminDetail,
    Welcome: renderWelcome,
    Onboarding: renderOnboarding,
    Authentication: renderAuthentication,
    "Admin login": renderAdminLogin
  };
  if (state.role === "Admin" && ["Sellers", "Users", "Reports", "Products"].includes(page)) {
    content.innerHTML = renderAdminList(page);
  } else {
    content.innerHTML = (views[page] || renderHome)();
  }
  renderNav();
  content.scrollTop = 0;
}

function changeRole(role) {
  state.role = role;
  state.page = "Dashboard";
  state.chatWith = "";
  render();
  toast(`${role} workspace`);
}
function openProduct(id) {
  state.selectedProduct = id;
  state.galleryIndex = 0;
  state.previousPage = state.page;
  setPage("Product detail");
}
function toggleFavorite(id) {
  const productId = Number(id);
  if (state.favorites.has(productId)) {
    state.favorites.delete(productId);
    toast("Removed from your wishlist");
  } else {
    state.favorites.add(productId);
    toast("Saved to your wishlist");
  }
  localStorage.setItem("sm_favorites", JSON.stringify([...state.favorites]));
  render();
}
function onAction(target) {
  const action = target.dataset.action;
  const id = target.dataset.id;
  if (!action) return;
  if (action === "favorite") { toggleFavorite(id); return; }
  if (action === "product") { openProduct(id); return; }
  if (action === "gallery-next" || action === "gallery-previous") {
    const product = productById(state.selectedProduct) || products[0];
    const galleryLength = productGallery(product).length;
    const direction = action === "gallery-next" ? 1 : -1;
    state.galleryIndex = (state.galleryIndex + direction + galleryLength) % galleryLength;
    render();
    return;
  }
  if (action === "back") {
    if (state.page === "Seller profile") setPage("Product detail");
    else if (state.page === "Rate product") setPage("Orders");
    else if (state.page === "Chat") setPage(state.chatReturnPage || (state.chatRole === "seller" ? "Messages" : state.previousPage));
    else if (state.page === "Seller detail") setPage("Sellers");
    else if (state.page === "Add product" || state.page === "Edit product" || state.page === "Inventory") setPage("Products");
    else setPage(state.previousPage);
    return;
  }
  if (action === "Explore") { state.category = "All"; state.query = ""; state.searchCategory = "All items"; setPage("Explore"); return; }
  if (action === "place-order") {
    const product = productById(id);
    if (!product || product.stock < 1) { toast("This product is currently unavailable"); return; }
    if (!state.currentUser) { state.authTab = "login"; state.previousPage = "Product detail"; setPage("Authentication"); toast("Please sign in before reserving an item"); return; }
    const order = { id: `order-${Date.now()}`, productId: product.id, status: "Ready for pickup", date: new Date().toLocaleDateString(), pickup: productPickupLocation(product) };
    state.buyerOrders.unshift(order);
    product.stock = Math.max(0, product.stock - 1);
    saveBuyerData();
    saveMarketplaceData();
    toast("Item reserved. Contact the seller to arrange pickup.");
    setPage("Orders");
    return;
  }
  if (action === "confirm-received") {
    const order = state.buyerOrders.find(item => String(item.id) === String(id));
    if (!order) return;
    order.status = "Completed";
    saveBuyerData();
    toast("Order marked as completed. You can now leave a review.");
    setPage("Orders");
    return;
  }
  if (action === "rate-product") {
    state.selectedProduct = Number(id);
    state.selectedOrderId = target.dataset.orderId || "";
    state.previousPage = "Orders";
    setPage("Rate product");
    return;
  }
  if (action === "buyer-logout") {
    state.currentUser = null;
    saveBuyerData();
    toast("You have signed out");
    setPage("Profile");
    return;
  }
  if (action === "notifications") { toast("You’re all caught up!"); return; }
  if (action === "filters") { setPage("Explore"); toast("Choose a category to narrow your finds"); return; }
  if (action === "clear-search") { state.query = ""; state.searchCategory = "All items"; render(); return; }
  if (action === "seller-profile") { setPage("Seller profile"); return; }
  if (action === "contact") {
    const product = productById(state.selectedProduct) || products[0];
    state.chatWith = state.role === "Seller" ? "Jamie Wilson" : product.seller;
    state.chatReturnPage = state.page;
    if (state.page !== "Product detail") state.previousPage = state.page;
    state.chatRole = state.role === "Seller" ? "seller" : "buyer";
    setPage("Chat");
    return;
  }
  if (action === "open-chat") {
    state.chatWith = target.dataset.name;
    state.previousPage = "Messages";
    state.chatReturnPage = "Messages";
    state.chatRole = "seller";
    setPage("Chat");
    return;
  }
  if (action === "Seller registration") { state.previousPage = state.page; setPage("Seller registration"); return; }
  if (action === "submit-verification") {
    state.sellerVerified = false;
    localStorage.setItem("sm_seller_verified", "false");
    setPage("Verification status");
    toast("Application submitted for review");
    return;
  }
  if (action === "add-product") { state.previousPage = "Products"; setPage("Add product"); return; }
  if (action === "edit-product") { state.selectedProduct = Number(id || 1); state.previousPage = "Products"; setPage("Edit product"); return; }
  if (action === "increase-stock" || action === "decrease-stock") {
    const product = productById(id);
    if (product && product.seller === "Maya Chen") {
      product.stock = Math.max(0, product.stock + (action === "increase-stock" ? 1 : -1));
      saveMarketplaceData();
      setPage("Inventory");
      toast(`Stock updated: ${product.stock} available`);
    }
    return;
  }
  if (action === "delete-product") {
    const productIndex = products.findIndex(product => String(product.id) === String(id) && product.seller === "Maya Chen");
    if (productIndex !== -1) {
      const title = products[productIndex].title;
      if (window.confirm(`Delete "${title}"? This cannot be undone.`)) {
        products.splice(productIndex, 1);
        saveMarketplaceData();
        setPage("Products");
        toast("Listing deleted");
      }
    }
    return;
  }
  if (action === "save-store") {
    const storeName = document.querySelector("#store-about")?.closest(".screen")?.querySelector(".store-banner-copy strong")?.firstChild;
    localStorage.setItem("sm_store_profile", JSON.stringify({
      about: document.querySelector("#store-about")?.value || "",
      pickup: document.querySelector("#pickup")?.value || "",
      availability: document.querySelector("#availability")?.value || ""
    }));
    toast("Store profile updated");
    return;
  }
  if (action === "confirm-order") { toast("Pickup confirmed — the buyer has been notified"); return; }
  if (action === "sales-history") { setPage("Sales history"); return; }
  if (action === "approve-seller" || action === "reject-seller") {
    const nextStatus = action === "approve-seller" ? "Verified" : "Rejected";
    const seller = updateSellerStatus(id, nextStatus);
    if (!seller) {
      toast("This seller application has already been reviewed");
      setPage("Sellers");
      return;
    }
    if (seller.name === "Maya Chen") {
      state.sellerVerified = nextStatus === "Verified";
      localStorage.setItem("sm_seller_verified", String(state.sellerVerified));
    }
    state.sellerFilter = "All";
    toast(`${seller.name} ${nextStatus === "Verified" ? "approved" : "rejected"}`);
    setPage("Sellers");
    return;
  }
  if (action === "resolve-report") { toast("Report marked as resolved"); return; }
  if (action === "moderate-product") { toast("Listing opened for moderation"); return; }
  if (action === "product-action") { toast("Listing is active and visible to students"); return; }
  if (action === "seller-admin") { state.selectedSellerId = id || "ava-patel"; state.previousPage = "Sellers"; setPage("Seller detail"); return; }
  if (action === "seller-filters") {
    const filterRow = content.querySelector(".seller-filter-row");
    if (filterRow) filterRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }
  if (action === "clear-seller-search") { state.sellerQuery = ""; state.sellerFilter = "All"; render(); return; }
  if (action === "view-id") { toast("Student ID is protected and only visible to admins"); return; }
  if (action === "help") { toast("Support is here to help — message campusmarket@northbridge.edu"); return; }
  if (action === "auth-login") { state.authTab = "login"; render(); return; }
  if (action === "auth-register") { state.authTab = "register"; render(); return; }
  if (action === "forgot-password") { toast("Password reset link sent if the account exists"); return; }
  if (action === "chat-info") { toast("Keep conversations kind and meet in public places"); }
  if (["Home", "Explore", "Wishlist", "Orders", "Profile", "Dashboard", "Products", "Messages", "Store", "Sellers", "Users", "Reports", "Verification status", "Sales history", "Inventory", "Onboarding", "Authentication", "Admin login"].includes(action)) {
    if (action === "Authentication") state.authTab = "login";
    setPage(action);
  }
}

document.addEventListener("click", event => {
  const target = event.target.closest("[data-action], [data-nav], [data-category], [data-filter], [data-seller-filter], [data-gallery-index]");
  if (!target) return;
  if (target.dataset.nav) {
    state.chatWith = "";
    setPage(target.dataset.nav);
    return;
  }
  if (target.dataset.category) {
    state.category = target.dataset.category;
    state.page = "Home";
    render();
    return;
  }
  if (target.dataset.sellerFilter) {
    state.sellerFilter = target.dataset.sellerFilter;
    render();
    return;
  }
  if (target.dataset.galleryIndex !== undefined) {
    state.galleryIndex = Number(target.dataset.galleryIndex);
    render();
    return;
  }
  if (target.dataset.filter) {
    state.searchCategory = target.dataset.filter;
    render();
    return;
  }
  onAction(target);
});
document.addEventListener("input", event => {
  if (event.target.matches('[data-input="max-price"]')) {
    state.maxPrice = Number(event.target.value);
    localStorage.setItem("sm_max_price", String(state.maxPrice));
    render();
    const range = content.querySelector('[data-input="max-price"]');
    if (range) range.focus();
    return;
  }
  if (event.target.matches('[data-input="seller-search"]')) {
    state.sellerQuery = event.target.value;
    const cursor = event.target.selectionStart;
    render();
    const newInput = content.querySelector('[data-input="seller-search"]');
    newInput.focus();
    newInput.setSelectionRange(cursor, cursor);
    return;
  }
  if (event.target.matches('[data-input="search"]')) {
    state.query = event.target.value;
    if (state.page !== "Explore") {
      state.searchCategory = "All items";
      state.page = "Explore";
    }
    const cursor = event.target.selectionStart;
    render();
    const newInput = content.querySelector('[data-input="search"]');
    newInput.focus();
    newInput.setSelectionRange(cursor, cursor);
  }
});
document.addEventListener("change", event => {
  if (event.target.matches('[data-input="role"]')) changeRole(event.target.value);
  if (event.target.matches('[data-input="availability"]')) {
    state.availability = event.target.value;
    render();
  }
  if (event.target.matches('[data-input="sort"]')) {
    state.sortBy = event.target.value;
    render();
  }
});
document.addEventListener("submit", event => {
  if (event.target.matches('[data-form="seller-registration"]')) {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const email = String(data.get("email")).trim().toLowerCase();
    const studentId = String(data.get("studentId")).trim();
    if (!email.endsWith("@northbridge.edu")) {
      toast("Use a valid @northbridge.edu university email");
      return;
    }
    if (studentId.length < 4) {
      toast("Enter a valid student ID");
      return;
    }
    state.sellerApplication = {
      status: "Pending",
      storeName: String(data.get("storeName")).trim(),
      storeDescription: String(data.get("storeDescription")).trim(),
      email,
      studentId,
      contact: String(data.get("contact")).trim(),
      submittedAt: new Date().toISOString()
    };
    state.sellerVerified = false;
    saveMarketplaceData();
    setPage("Verification status");
    toast("Seller application submitted for review");
    return;
  }
  if (event.target.matches('[data-form="chat"]')) {
    event.preventDefault();
    const input = event.target.elements.message;
    const message = input.value.trim();
    if (!message) return;
    const conversation = getBuyerMessages(state.chatWith || "Maya Chen");
    conversation.push({ sender: state.role === "Seller" ? "seller" : "buyer", text: message, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });
    saveBuyerData();
    render();
    const area = content.querySelector(".chat-messages");
    if (area) area.scrollTop = area.scrollHeight;
    return;
  }
  if (event.target.matches('[data-form="authentication"]')) {
    event.preventDefault();
    const form = event.target;
    const email = form.querySelector('[name="email"]').value.trim().toLowerCase();
    const password = form.querySelector('[name="password"]').value;
    if (state.authTab === "register") {
      const name = form.querySelector('[name="name"]').value.trim();
      const studentId = form.querySelector('[name="studentId"]').value.trim();
      const studyProgram = form.querySelector('[name="studyProgram"]').value.trim();
      const confirmPassword = form.querySelector('[name="confirmPassword"]').value;
      if (!email.endsWith("@northbridge.edu")) { toast("Use your @northbridge.edu university email"); return; }
      if (password.length < 8) { toast("Password must contain at least 8 characters"); return; }
      if (password !== confirmPassword) { toast("Passwords do not match"); return; }
      if (state.accounts.some(account => account.email === email)) { toast("An account with this email already exists"); return; }
      if (state.accounts.some(account => account.studentId === studentId)) { toast("An account with this student ID already exists"); return; }
      const account = { id: Date.now(), name, studentId, studyProgram, email, password, role: "Buyer" };
      state.accounts.push(account);
      state.currentUser = { id: account.id, name, email, role: "Buyer" };
      saveBuyerData();
      state.role = "Buyer";
      setPage("Home");
      toast("Your buyer account has been created");
    } else {
      const account = state.accounts.find(item => item.email === email && item.password === password);
      if (!account) { toast("Email or password is incorrect"); return; }
      state.currentUser = { id: account.id, name: account.name, email: account.email, role: "Buyer" };
      saveBuyerData();
      state.role = "Buyer";
      setPage("Home");
      toast(`Welcome back, ${account.name}`);
    }
    return;
  }
  if (event.target.matches('[data-form="buyer-rating"]')) {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const orderId = String(data.get("orderId") || state.selectedOrderId || "");
    const productId = Number(state.selectedProduct);
    const alreadyReviewed = state.buyerReviews.some(review => review.orderId === orderId && orderId);
    if (alreadyReviewed) { toast("You have already reviewed this order"); setPage("Orders"); return; }
    state.buyerReviews.push({ id: Date.now(), orderId, productId, rating: Number(data.get("rating")), comment: String(data.get("comment")).trim(), name: buyerName(), date: new Date().toLocaleDateString() });
    saveBuyerData();
    toast("Thank you. Your review has been submitted.");
    setPage("Orders");
    return;
  }
  if (event.target.matches('[data-form="admin-login"]')) {
    event.preventDefault();
    const email = event.target.querySelector('[id="admin-email"]')?.value.trim().toLowerCase();
    const password = event.target.querySelector('[id="admin-password"]')?.value || "";
    if (!email?.endsWith("@northbridge.edu") || password.length < 8) {
      toast("Use a valid Northbridge admin account");
      return;
    }
    state.role = "Admin";
    setPage("Dashboard");
    toast("Signed in to the admin workspace");
    return;
  }
  if (event.target.matches('[data-form="product"]')) {
    event.preventDefault();
    if (!state.sellerVerified) {
      setPage("Verification status");
      toast("Seller verification is required before publishing");
      return;
    }
    const form = event.target;
    const data = new FormData(form);
    const productId = state.page === "Edit product" ? Number(state.selectedProduct) : Math.max(...products.map(product => product.id)) + 1;
    const existing = productById(productId);
    const category = String(data.get("category"));
    const imageByCategory = { Food: productById(9).image, Fashion: productById(4).image, Electronics: productById(5).image, Books: productById(1).image, Accessories: productById(10).image, Others: productById(6).image };
    const updatedProduct = {
      id: productId,
      title: String(data.get("title")).trim(),
      price: Number(data.get("price")),
      category,
      tag: existing ? existing.tag : "New listing",
      image: existing ? existing.image : imageByCategory[category],
      seller: "Maya Chen",
      avatar: "photo-1534528741775-53994a69daeb",
      rating: "5.0",
      time: existing ? existing.time : "Just now",
      description: String(data.get("description")).trim(),
      stock: Number(data.get("stock"))
    };
    if (existing) Object.assign(existing, updatedProduct);
    else products.unshift(updatedProduct);
    saveMarketplaceData();
    setPage("Products");
    toast(existing ? "Listing updated" : "Your listing is live on campus");
  }
});
document.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".product-card")) {
    event.preventDefault();
    openProduct(event.target.dataset.id);
  }
});

render();
