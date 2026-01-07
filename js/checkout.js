const buyNowItem = JSON.parse(localStorage.getItem("buyNowItem"));
const cart = JSON.parse(localStorage.getItem("cart")) || [];

let checkoutItems = buyNowItem ? [buyNowItem] : cart;


const summaryItems = document.getElementById("summary-items");
const subtotalEl = document.getElementById("subtotal");
const shippingEl = document.getElementById("shipping");
const totalEl = document.getElementById("total");
const discountEl = document.getElementById("discount");
const courierSelect = document.getElementById("courier");


let discount = 0;

/* LOAD SUMMARY */
function loadSummary() {
  let subtotal = 0;
  summaryItems.innerHTML = "";

  checkoutItems.forEach(item => {
    subtotal += item.price * item.quantity;
    summaryItems.innerHTML += `
      <p>${item.name} × ${item.quantity}</p>
    `;
  });

  subtotalEl.textContent = subtotal;

  let shipping = parseInt(courierSelect.value);

  // FREE SHIPPING
  if (subtotal >= 3000) shipping = 0;

  shippingEl.textContent = shipping;
  totalEl.textContent = subtotal + shipping - discount;
}


/* COUPON */
function applyCoupon() {
  const code = document.getElementById("coupon").value.trim();

  if (code === "PURRFECT10") {
    discount = 10 / 100 * parseInt(subtotalEl.textContent);
    alert("🎉 Coupon applied!");
  } else {
    discount = 0;
    alert("Invalid coupon");
  }

  discountEl.textContent = discount;
  loadSummary();
}

courierSelect.addEventListener("change", loadSummary);

/* PLACE ORDER */
document.querySelector(".checkout").addEventListener("submit", e => {
  e.preventDefault();

  alert("🐾 Order placed successfully!");

  // Clear only what was used
  localStorage.removeItem("buyNowItem");
  if (!buyNowItem) localStorage.removeItem("cart");

  window.location.href = "index.html";
});


loadSummary();
