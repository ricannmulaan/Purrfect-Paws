// orders.js

const ordersEl = document.getElementById("orders");
const orders = JSON.parse(localStorage.getItem("orders")) || [];

if (orders.length === 0) {
  ordersEl.innerHTML = "<p>You have no orders yet.</p>";
}

orders.forEach(order => {
  ordersEl.innerHTML += `
    <div class="order-card">
      <h3>Order ${order.id}</h3>
      <p><strong>Date:</strong> ${order.date}</p>
      <p><strong>Courier:</strong> ${order.courier}</p>

      <ul>
        ${order.items.map(i => `<li>${i.name} × ${i.quantity}</li>`).join("")}
      </ul>

      <p><strong>Total:</strong> ₱${order.total}</p>

      <span class="status ${order.status.toLowerCase().replaceAll(" ", "-")}">
        ${order.status}
      </span>
    </div>
  `;
});
