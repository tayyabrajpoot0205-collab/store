
/* ==========================================
   LUXORA - LUXURY ECOMMERCE STORE
========================================== */

// Change this to your own WhatsApp number.
// Country code + phone number, without + or spaces.
const WHATSAPP_NUMBER = "923001234567";

// Product catalogue
const products = [
  {
    id: 1,
    name: "Signature Leather Bag",
    category: "Accessories",
    price: 12500,
    oldPrice: 15000,
    badge: "BESTSELLER",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=85",
    description: "An elegant everyday companion featuring a timeless silhouette and sophisticated detailing."
  },
  {
    id: 2,
    name: "Classic Gold Watch",
    category: "Accessories",
    price: 18500,
    oldPrice: 22000,
    badge: "EXCLUSIVE",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=85",
    description: "A refined timepiece that brings understated elegance to every occasion."
  },
  {
    id: 3,
    name: "Essential White Sneakers",
    category: "Fashion",
    price: 8500,
    oldPrice: 10500,
    badge: "NEW ARRIVAL",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=85",
    description: "Modern everyday footwear with a clean silhouette and effortless styling."
  },
  {
    id: 4,
    name: "Modern Black Sunglasses",
    category: "Fashion",
    price: 4500,
    oldPrice: 5500,
    badge: "POPULAR",
    rating: "★★★★☆",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=85",
    description: "A versatile accessory designed to elevate your everyday appearance."
  },
  {
    id: 5,
    name: "Premium Camera",
    category: "Lifestyle",
    price: 45000,
    oldPrice: 52000,
    badge: "CURATED",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=85",
    description: "A beautifully designed camera for capturing life's special moments."
  },
  {
    id: 6,
    name: "Minimalist Headphones",
    category: "Lifestyle",
    price: 9500,
    oldPrice: 11500,
    badge: "BESTSELLER",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85",
    description: "Enjoy your music in style with a refined contemporary design."
  },
  {
    id: 7,
    name: "Luxury Backpack",
    category: "Accessories",
    price: 7800,
    oldPrice: 9000,
    badge: "NEW ARRIVAL",
    rating: "★★★★☆",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=85",
    description: "A functional and stylish essential for everyday adventures."
  },
  {
    id: 8,
    name: "Designer Fashion Edit",
    category: "Fashion",
    price: 11500,
    oldPrice: 14000,
    badge: "LIMITED EDIT",
    rating: "★★★★★",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=85",
    description: "A carefully selected fashion piece inspired by modern elegance."
  }
];

/* ==========================================
   STATE AND STORAGE
========================================== */

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

let cart = readStorage("luxora_cart", []);
let wishlist = readStorage("luxora_wishlist", []);

let activeCategory = "All";
let searchQuery = "";
let wishlistMode = false;

function saveState() {
  localStorage.setItem("luxora_cart", JSON.stringify(cart));
  localStorage.setItem("luxora_wishlist", JSON.stringify(wishlist));
}

function money(value) {
  return Number(value).toLocaleString("en-PK");
}

const $ = id => document.getElementById(id);

/* ==========================================
   PRODUCT RENDERING
========================================== */

function renderProducts() {
  let visible = products.filter(product => {
    const categoryMatch =
      activeCategory === "All" ||
      product.category === activeCategory;

    const searchMatch =
      (product.name + " " + product.category)
      .toLowerCase()
      .includes(searchQuery);

    const wishlistMatch =
      !wishlistMode || wishlist.includes(product.id);

    return categoryMatch && searchMatch && wishlistMatch;
  });

  const sorting = $("sort-select").value;

  if (sorting === "low") {
    visible.sort((a, b) => a.price - b.price);
  } else if (sorting === "high") {
    visible.sort((a, b) => b.price - a.price);
  } else if (sorting === "name") {
    visible.sort((a, b) => a.name.localeCompare(b.name));
  }

  $("result-count").textContent =
    `${visible.length} PIECES`;

  if (!visible.length) {
    $("product-grid").innerHTML =
      '<div class="no-products">No pieces found.</div>';
    return;
  }

  $("product-grid").innerHTML = visible.map(product => {
    const selected = wishlist.includes(product.id);

    return `
      <article class="product-card">

        <div class="product-media"
          onclick="openProduct(${product.id})">

          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >

          <span class="product-label">
            ${product.badge}
          </span>

          <button
            class="wishlist-button ${selected ? "active" : ""}"
            onclick="event.stopPropagation(); toggleWishlist(${product.id})"
            aria-label="Toggle wishlist"
          >
            ${selected ? "♥" : "♡"}
          </button>

          <button
            class="quick-add"
            onclick="event.stopPropagation(); addToCart(${product.id})"
          >
            ADD TO BAG +
          </button>

        </div>

        <div class="product-info">

          <span class="product-category">
            ${product.category}
          </span>

          <h3>${product.name}</h3>

          <div class="product-bottom">

            <div class="product-price">
              Rs. ${money(product.price)}
              <del>Rs. ${money(product.oldPrice)}</del>
            </div>

            <span class="product-rating">
              ${product.rating}
            </span>

          </div>

        </div>

      </article>
    `;
  }).join("");
}

/* ==========================================
   SHOP FILTERS
========================================== */

function selectCategory(category) {
  activeCategory = category;
  wishlistMode = false;

  document.querySelectorAll(".filter-btn").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === category
    );
  });

  renderProducts();
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    selectCategory(button.dataset.category);
  });
});

document.querySelectorAll(".collection-card").forEach(card => {
  card.addEventListener("click", () => {
    selectCategory(card.dataset.category);
  });
});

$("sort-select").addEventListener("change", renderProducts);

$("clear-filter").addEventListener("click", () => {
  activeCategory = "All";
  searchQuery = "";
  wishlistMode = false;

  $("search-input").value = "";

  selectCategory("All");
});

/* ==========================================
   SEARCH
========================================== */

$("search-toggle").addEventListener("click", () => {
  $("search-panel").classList.toggle("open");

  if ($("search-panel").classList.contains("open")) {
    $("search-input").focus();
  }
});

$("search-close").addEventListener("click", () => {
  $("search-panel").classList.remove("open");
});

$("search-input").addEventListener("input", event => {
  searchQuery = event.target.value.toLowerCase().trim();
  wishlistMode = false;
  renderProducts();

  $("shop").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

/* ==========================================
   WISHLIST
========================================== */

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
  } else {
    wishlist.push(id);
  }

  saveState();
  updateHeader();
  renderProducts();
}

$("wishlist-toggle").addEventListener("click", () => {
  wishlistMode = !wishlistMode;

  activeCategory = "All";
  searchQuery = "";

  $("search-input").value = "";

  selectCategory("All");
  renderProducts();

  $("shop").scrollIntoView({ behavior: "smooth" });
});

/* ==========================================
   SHOPPING CART
========================================== */

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id,
      quantity: 1
    });
  }

  saveState();
  updateCart();
  openCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  saveState();
  updateCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveState();
  updateCart();
}

function updateHeader() {
  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  $("bag-count").textContent = count;
  $("wishlist-count").textContent = wishlist.length;
}

function updateCart() {
  const content = $("cart-content");

  if (!cart.length) {
    content.innerHTML = `
      <div class="empty-cart">
        Your bag is waiting<br>
        for something beautiful.
      </div>
    `;

    $("subtotal").textContent = "Rs. 0";
    updateHeader();
    return;
  }

  let total = 0;

  content.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return "";

    const lineTotal = product.price * item.quantity;
    total += lineTotal;

    return `
      <div class="cart-item">

        <img src="${product.image}" alt="${product.name}">

        <div>

          <h3>${product.name}</h3>

          <div class="cart-item-price">
            Rs. ${money(lineTotal)}
          </div>

          <div class="cart-controls">

            <button
              onclick="changeQuantity(${item.id}, -1)"
              aria-label="Decrease quantity"
            >−</button>

            <span>${item.quantity}</span>

            <button
              onclick="changeQuantity(${item.id}, 1)"
              aria-label="Increase quantity"
            >+</button>

            <button
              class="remove-item"
              onclick="removeItem(${item.id})"
            >REMOVE</button>

          </div>

        </div>

      </div>
    `;
  }).join("");

  $("subtotal").textContent = "Rs. " + money(total);

  updateHeader();
}

/* ==========================================
   CART DRAWER
========================================== */

function openCart() {
  $("cart-drawer").classList.add("open");
  $("drawer-overlay").classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  $("cart-drawer").classList.remove("open");
  $("drawer-overlay").classList.remove("open");
  document.body.classList.remove("no-scroll");
}

$("bag-toggle").addEventListener("click", openCart);
$("drawer-close").addEventListener("click", closeCart);
$("drawer-overlay").addEventListener("click", closeCart);

/* ==========================================
   PRODUCT DETAILS
========================================== */

function openProduct(id) {
  const product = products.find(p => p.id === id);

  if (!product) return;

  $("modal-details").innerHTML = `
    <div class="modal-product">

      <img src="${product.image}" alt="${product.name}">

      <div>

        <span class="eyebrow">${product.category}</span>

        <h2>${product.name}</h2>

        <div class="product-rating">
          ${product.rating}
        </div>

        <div class="modal-price">
          Rs. ${money(product.price)}
        </div>

        <p>${product.description}</p>

        <button
          class="button button-dark"
          id="modal-add-button"
        >
          ADD TO BAG ↗
        </button>

      </div>

    </div>
  `;

  $("product-modal").classList.add("open");
  document.body.classList.add("no-scroll");

  $("modal-add-button").addEventListener("click", () => {
    closeProduct();
    addToCart(id);
  });
}

function closeProduct() {
  $("product-modal").classList.remove("open");

  if (!$("cart-drawer").classList.contains("open")) {
    document.body.classList.remove("no-scroll");
  }
}

$("modal-close").addEventListener("click", closeProduct);

$("product-modal").addEventListener("click", event => {
  if (event.target === $("product-modal")) {
    closeProduct();
  }
});

/* ==========================================
   MOBILE NAVIGATION
========================================== */

$("menu-toggle").addEventListener("click", () => {
  $("navigation").classList.toggle("open");
});

document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    $("navigation").classList.remove("open");
  });
});

/* ==========================================
   WHATSAPP CHECKOUT
========================================== */

$("checkout-button").addEventListener("click", () => {

  if (!cart.length) {
    alert("Your shopping bag is empty.");
    return;
  }

  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    alert("Please enter your correct WhatsApp number in script.js.");
    return;
  }

  let total = 0;

  let message =
    "Hello LUXORA!\n" +
    "I would like to place the following order:\n\n";

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return;

    const amount = product.price * item.quantity;
    total += amount;

    message +=
      product.name + "\n" +
      "Quantity: " + item.quantity + "\n" +
      "Price: Rs. " + money(amount) + "\n\n";
  });

  message += "TOTAL: Rs. " + money(total) + "\n\n";
  message += "Please confirm my order and delivery details.";

  const whatsappURL =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

/* ==========================================
   NEWSLETTER DEMO
========================================== */

$("newsletter-form").addEventListener("submit", event => {
  event.preventDefault();

  const email = $("newsletter-email").value.trim();

  if (!email) return;

  $("newsletter-message").textContent =
    "Thank you for your interest in LUXORA.";

  $("newsletter-form").reset();
});

/* ==========================================
   INITIALIZE STORE
========================================== */

renderProducts();
updateCart();
updateHeader();
