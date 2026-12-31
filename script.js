
/* ==================================
   SHOPORA - PREMIUM STORE
================================== */

// IMPORTANT: Apna WhatsApp number yahan dalein.
// Format: country code + number, without + or spaces.
const WHATSAPP_NUMBER = "923001234567";

// Product database
const products = [
  {
    id: 1,
    name: "Classic Premium Watch",
    category: "Accessories",
    price: 5500,
    oldPrice: 7000,
    rating: "★★★★★",
    badge: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    description: "A timeless watch with a premium design, elegant finish and everyday comfort."
  },
  {
    id: 2,
    name: "Urban Headphones",
    category: "Electronics",
    price: 8500,
    oldPrice: 10500,
    rating: "★★★★★",
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    description: "Enjoy your favourite music with stylish headphones designed for everyday use."
  },
  {
    id: 3,
    name: "Luxury Sneakers",
    category: "Fashion",
    price: 6500,
    oldPrice: 8000,
    rating: "★★★★☆",
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    description: "Comfortable sneakers with a modern look for your daily lifestyle."
  },
  {
    id: 4,
    name: "Classic Backpack",
    category: "Accessories",
    price: 4200,
    oldPrice: 5000,
    rating: "★★★★★",
    badge: "TRENDING",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    description: "A practical and stylish backpack with space for your everyday essentials."
  },
  {
    id: 5,
    name: "Premium Sunglasses",
    category: "Fashion",
    price: 2800,
    oldPrice: 3500,
    rating: "★★★★☆",
    badge: "SALE",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800",
    description: "Complete your look with these stylish everyday sunglasses."
  },
  {
    id: 6,
    name: "Modern Camera",
    category: "Electronics",
    price: 18500,
    oldPrice: 22000,
    rating: "★★★★★",
    badge: "PREMIUM",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
    description: "Capture memorable moments with this modern camera design."
  },
  {
    id: 7,
    name: "Minimal Handbag",
    category: "Fashion",
    price: 4800,
    oldPrice: 6000,
    rating: "★★★★★",
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
    description: "A sophisticated handbag that complements your everyday style."
  },
  {
    id: 8,
    name: "Wireless Earbuds",
    category: "Electronics",
    price: 3900,
    oldPrice: 4800,
    rating: "★★★★☆",
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800",
    description: "Compact wireless earbuds for music and everyday convenience."
  }
];

// Store state
let cart = [];
let wishlist = [];
let activeFilter = "All";
let searchQuery = "";
let wishlistOnly = false;

// DOM elements
const grid = document.getElementById("product-grid");
const cartDrawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("overlay");
const modal = document.getElementById("product-modal");

// Format Pakistani rupees
function money(amount) {
  return amount.toLocaleString("en-PK");
}

// Display products
function renderProducts() {
  let result = products.filter(product => {
    const matchesCategory =
      activeFilter === "All" ||
      product.category === activeFilter;

    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery) ||
      product.category.toLowerCase().includes(searchQuery);

    const matchesWishlist =
      !wishlistOnly || wishlist.includes(product.id);

    return matchesCategory && matchesSearch && matchesWishlist;
  });

  const sort = document.getElementById("sort").value;

  if (sort === "low") {
    result.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    result.sort((a, b) => b.price - a.price);
  }

  document.getElementById("product-total").textContent =
    `${result.length} PRODUCTS`;

  if (result.length === 0) {
    grid.innerHTML = `
      <div class="empty-cart">
        No products found.
      </div>
    `;
    return;
  }

  grid.innerHTML = result.map(product => `
    <article class="product-card">

      <div class="product-image"
           onclick="openProduct(${product.id})">

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        <span class="product-badge">
          ${product.badge}
        </span>

        <button
          class="wish-btn ${wishlist.includes(product.id) ? "selected" : ""}"
          onclick="event.stopPropagation(); toggleWishlist(${product.id})"
          aria-label="Add to wishlist"
        >
          ${wishlist.includes(product.id) ? "♥" : "♡"}
        </button>

      </div>

      <div class="product-info">

        <span class="product-category">
          ${product.category}
        </span>

        <h3>${product.name}</h3>

        <div class="product-rating">
          ${product.rating}
        </div>

        <div class="product-price">
          Rs. ${money(product.price)}
          <del>Rs. ${money(product.oldPrice)}</del>
        </div>

        <button
          class="add-btn"
          onclick="addToCart(${product.id})"
        >
          ADD TO BAG +
        </button>

      </div>
    </article>
  `).join("");
}

// Add product to cart
function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  updateCart();
  openCart();
}

// Remove product
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Change quantity
function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    updateCart();
  }
}

// Update shopping cart
function updateCart() {
  const itemsContainer = document.getElementById("cart-items");

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="empty-cart">
        <h2>🛍</h2>
        <p>Your shopping bag is empty.</p>
        <p>Explore our collection and find something you love.</p>
      </div>
    `;
  } else {
    itemsContainer.innerHTML = cart.map(item => {
      const product = products.find(p => p.id === item.id);

      total += product.price * item.quantity;
      count += item.quantity;

      return `
        <div class="cart-line">

          <img src="${product.image}" alt="${product.name}">

          <div>
            <h4>${product.name}</h4>

            <p>Rs. ${money(product.price)}</p>

            <div class="quantity">

              <button onclick="changeQuantity(${item.id}, -1)">−</button>

              <span>${item.quantity}</span>

              <button onclick="changeQuantity(${item.id}, 1)">+</button>

              <button
                class="remove-btn"
                onclick="removeFromCart(${item.id})"
              >
                Remove
              </button>

            </div>
          </div>

        </div>
      `;
    }).join("");
  }

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = money(total);
}

// Open cart
function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
}

// Close cart
function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

// Wishlist
function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
  } else {
    wishlist.push(id);
  }

  document.getElementById("wish-count").textContent = wishlist.length;

  renderProducts();
}

// Show wishlist products
document.getElementById("wishlist-toggle").addEventListener("click", () => {
  wishlistOnly = !wishlistOnly;

  activeFilter = "All";
  searchQuery = "";

  document.getElementById("search-input").value = "";

  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === "All"
    );
  });

  renderProducts();

  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
});

// Product details
function openProduct(id) {
  const product = products.find(p => p.id === id);

  if (!product) return;

  document.getElementById("modal-body").innerHTML = `
    <div class="modal-product">

      <img src="${product.image}" alt="${product.name}">

      <div>
        <span class="product-category">${product.category}</span>

        <h2>${product.name}</h2>

        <div class="product-rating">${product.rating}</div>

        <div class="product-price">
          Rs. ${money(product.price)}
        </div>

        <p>${product.description}</p>

        <button class="primary-btn"
          onclick="addToCart(${product.id}); closeModal()">
          ADD TO BAG ↗
        </button>
      </div>

    </div>
  `;

  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
}

// Search
document.getElementById("search-toggle").addEventListener("click", () => {
  document.getElementById("search-bar").classList.toggle("show");
  document.getElementById("search-input").focus();
});

document.getElementById("search-input").addEventListener("input", event => {
  searchQuery = event.target.value.toLowerCase().trim();
  wishlistOnly = false;
  renderProducts();
});

// Filters
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    wishlistOnly = false;

    document.querySelectorAll(".filter").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    renderProducts();
  });
});

// Category cards
document.querySelectorAll(".category-card").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.category;
    wishlistOnly = false;

    document.querySelectorAll(".filter").forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.dataset.filter === activeFilter
      );
    });

    renderProducts();

    document.getElementById("products").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Sort products
document.getElementById("sort").addEventListener("change", renderProducts);

// Cart events
document.getElementById("cart-toggle").addEventListener("click", openCart);
document.getElementById("cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

// Modal events
document.getElementById("modal-close").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

// Mobile menu
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("open");
  });
});

// WhatsApp checkout
function checkout() {
  if (cart.length === 0) {
    alert("Your shopping bag is empty!");
    return;
  }

  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    alert("Please set your correct WhatsApp number in script.js first.");
    return;
  }

  let total = 0;

  let message = "Hello SHOPORA! I want to place an order.\n\n";

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    const subtotal = product.price * item.quantity;

    total += subtotal;

    message +=
      `${product.name}\n` +
      `Quantity: ${item.quantity}\n` +
      `Price: Rs. ${money(subtotal)}\n\n`;
  });

  message += `Total: Rs. ${money(total)}\n\n`;
  message += "Please confirm availability and delivery details.";

  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank", "noopener,noreferrer");
}

document.getElementById("checkout-btn").addEventListener("click", checkout);

// Initial website loading
renderProducts();
updateCart();
