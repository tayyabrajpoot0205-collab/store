
const products = [
  {
    id: 1,
    name: "Smart Watch",
    price: 3500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 2,
    name: "Headphones",
    price: 2500,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 3,
    name: "Shoes",
    price: 4500,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Backpack",
    price: 2000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
  }
];

let cart = [];

const productList = document.getElementById("product-list");

function displayProducts(items) {
  productList.innerHTML = "";

  items.forEach(product => {
    productList.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>Rs. ${product.price}</p>
        <button onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    `;
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  document.getElementById("count").textContent = cart.length;

  const items = document.getElementById("cart-items");
  items.innerHTML = "";

  let total = 0;

  cart.forEach((product, index) => {
    total += product.price;

    items.innerHTML += `
      <div class="cart-item">
        <span>${product.name} - Rs. ${product.price}</span>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").textContent = total;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function showCart() {
  document.getElementById("cart-box").style.display = "block";
}

function closeCart() {
  document.getElementById("cart-box").style.display = "none";
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Thank you for shopping! Please contact the store to complete your order.");
}

document.getElementById("search").addEventListener("input", function() {
  const query = this.value.toLowerCase();

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(query)
  );

  displayProducts(filtered);
});

displayProducts(products);
