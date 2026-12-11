const menuItems = [
  {
    id: 1,
    name: "Caramel Velvet Latte",
    category: "hot",
    tag: "Hot Espresso",
    price: 5.25,
    desc: "Double-shot espresso, silky steamed milk, and house-made salted caramel.",
    img: "cvlatte.png"
  },
  {
    id: 2,
    name: "Vanilla Bean Cold Brew",
    category: "cold",
    tag: "Iced & Cold Brew",
    price: 4.95,
    desc: "18-hour steeped single-origin cold brew topped with Madagascar vanilla cream.",
    img: "vbcbrew.png"
  },
  {
    id: 3,
    name: "Almond Butter Croissant",
    category: "bakery",
    tag: "Fresh Bakery",
    price: 4.50,
    desc: "Flaky 27-layer French pastry filled with roasted almond frangipane.",
    img: "abcroissant.png"
  },
  {
    id: 4,
    name: "Classic Flat White",
    category: "hot",
    tag: "Hot Espresso",
    price: 4.50,
    desc: "Rich ristretto shots folded into velvety micro-foamed whole or oat milk.",
    img: "cfwhite.png"
  },
  {
    id: 5,
    name: "Iced Matcha Tonic",
    category: "cold",
    tag: "Iced & Cold Brew",
    price: 5.50,
    desc: "Ceremonial Uji matcha whisked over sparkling tonic water and yuzu citrus.",
    img: "imtonic.png"
  },
  {
    id: 6,
    name: "Dark Chocolate Babka",
    category: "bakery",
    tag: "Fresh Bakery",
    price: 4.75,
    desc: "Braided brioche swirled with 70% dark Belgian chocolate and sea salt.",
    img: "bcbabka.png"
  }
];

let cart = [];

const menuGrid = document.getElementById("menu-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const toast = document.getElementById("toast");

// Render Menu Cards
function renderMenu(category = "all") {
  const filtered = category === "all"
    ? menuItems
    : menuItems.filter(item => item.category === category);

  menuGrid.innerHTML = filtered.map(item => `
    <div class="menu-card">
      <div class="menu-card-img-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
      </div>
      <div class="menu-card-body">
        <span class="menu-card-badge">${item.tag}</span>
        <div class="menu-card-top">
          <h3>${item.name}</h3>
          <span class="menu-card-price">$${item.price.toFixed(2)}</span>
        </div>
        <p class="menu-card-desc">${item.desc}</p>
        <button class="add-btn" onclick="addToCart(${item.id})">+ Add to Bag</button>
      </div>
    </div>
  `).join("");
}

// Filter Button Events
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.category);
  });
});

// Cart Operations
function addToCart(id) {
  const product = menuItems.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`${product.name} added to bag`);
}

function changeQty(id, delta) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart = cart.filter(entry => entry.id !== id);
  }

  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalItems;
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">Your order bag is empty.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item-row">
      <div>
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-meta">$${(item.price * item.qty).toFixed(2)} ($${item.price.toFixed(2)} each)</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="Decrease quantity">&minus;</button>
        <span class="qty-val">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="Increase quantity">&plus;</button>
      </div>
    </div>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2000);
}

// Drawer Event Listeners
document.getElementById("open-cart-btn").addEventListener("click", () => {
  cartDrawer.classList.remove("hidden");
});

document.getElementById("close-cart-btn").addEventListener("click", () => {
  cartDrawer.classList.add("hidden");
});

document.getElementById("cart-backdrop").addEventListener("click", () => {
  cartDrawer.classList.add("hidden");
});

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) return;
  cart = [];
  updateCartUI();
  cartDrawer.classList.add("hidden");
  showToast("Order placed! Ready for pickup in 10 mins.");
});

// Initialize
renderMenu();
updateCartUI();
