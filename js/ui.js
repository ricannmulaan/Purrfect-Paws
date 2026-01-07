/* PRODUCTS PAGE */
const productList = document.getElementById("product-list");

if (productList) {
  products.forEach(p => {
   productList.innerHTML += `
  <div class="card">
    <img src="${p.image}" alt="${p.name}">

    <!-- CLICKABLE PRODUCT NAME (FIXED POSITION) -->
    <h3 class="product-title">
      <a href="product-details.html?id=${p.id}">
        ${p.name}
      </a>
    </h3>

    <p>${p.description}</p>
    <p>₱${p.price}</p>

    <button class="btn buy-now-btn"
      onclick='openBuyModal(${JSON.stringify(p)})'>
      Buy Now
    </button>

    <button class="btn"
      onclick='addToCart(${JSON.stringify(p)})'>
      Add to Cart
    </button>
  </div>
`;

  });
}





/* ADOPTION PAGE */
const adoptionList = document.getElementById("adoption-list");
if (adoptionList) {
  cats.forEach(c => {
    adoptionList.innerHTML += `
      <div class="card">
        <img src="${c.image}">
        <h3>${c.name}</h3>
        <p>${c.age}</p>
        <p>${c.desc}</p>
        <button class="btn">Adopt Me</button>
      </div>`;
  });
}

/* HOME - PRODUCTS */
const shop = document.getElementById("shop");
if (shop) {
  products.slice(0, 4).forEach(p => {
    shop.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>₱${p.price}</p>
      </div>`;
  });
}

/* HOME - CATS */
const adopt = document.getElementById("adopt");
if (adopt) {
  cats.slice(0, 4).forEach(c => {
    adopt.innerHTML += `
      <div class="card">
        <img src="${c.image}">
        <h3>${c.name}</h3>
        <p>${c.age}</p>
      </div>`;
  });
}

/* CART PAGE */
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
if (cartItems) {
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    cartItems.innerHTML += `
      <div class="item">
        <img src="${item.image}" width="120">
        <div>
          <h3>${item.name}</h3>
          <p>₱${item.price} x ${item.quantity} = ₱${item.price * item.quantity}</p>
          <button onclick="updateQuantity(${index}, 1)">+</button>
          <button onclick="updateQuantity(${index}, -1)">-</button>
          <button onclick="removeItem(${index})">Remove</button>
        </div>
      </div>
    `;
  });
  cartTotal.textContent = "Total: ₱" + total;
}

// HAMBURGER TOGGLE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
});