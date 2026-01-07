let cart = JSON.parse(localStorage.getItem('cart')) || [];

/* Update Cart Count */
function updateCartCount() {
  const c = document.getElementById("cart-count");
  if (c) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    c.textContent = totalItems;
  }
}
updateCartCount();

/* 10 PRODUCTS */
const products = [
  { id:1, name:"Cozy Cat Bed", price:1200, description:"Soft and warm bed for your cat to sleep comfortably.", image:"p1.png" },
  { id:2, name:"Cat Scratching Post", price:850, description:"Durable scratching post to keep your cat entertained and claws healthy.", image:"p2.png" },
  { id:3, name:"Interactive Cat Toy", price:450, description:"Fun and engaging toy to keep your cat active and happy.", image:"p3.png" },
  { id:4, name:"Cat Collar with Bell", price:300, description:"Stylish collar with a bell to track your cat’s movements.", image:"p4.png" },
  { id:5, name:"Cat Carrier Bag", price:1500, description:"Comfortable and secure carrier for trips to the vet or travel.", image:"p5.png" },
  { id:6, name:"Cat Food Bowl Set", price:400, description:"Stainless steel food and water bowls, easy to clean and durable.", image:"p6.png" },
  { id:7, name:"Catnip Toys Pack", price:350, description:"Set of catnip toys to keep your cat entertained for hours.", image:"p7.png" },
  { id:8, name:"Cozy Cat Blanket", price:700, description:"Soft blanket for cuddling or lining your cat’s bed.", image:"p8.png" },
  { id:9, name:"Cat Grooming Brush", price:500, description:"Gently removes loose fur while keeping your cat’s coat shiny.", image:"p9.png" },
  { id:10, name:"Cat Tunnel Playhouse", price:950, description:"Fun tunnel for cats to explore, hide, and play.", image:"p10.png" }
];

/* 5 CATS */
const cats = [
  { id:1, name:"Milo", age:"2 years", desc:"Playful and sweet.", image:"acat.jpg" },
  { id:2, name:"Luna", age:"1 year", desc:"Gentle and affectionate.", image:"p1.jpg" },
  { id:3, name:"Simba", age:"3 years", desc:"Energetic and fun.", image:"bl1.jpg" },
  { id:4, name:"Bella", age:"2 years", desc:"Loves cuddles.", image:"b1.jpg" },
  { id:5, name:"Oliver", age:"4 months", desc:"Adorable and curious.", image:"s1.jpg" }
];

/* ADD TO CART (with quantity) */
function addToCart(item) {
  const existing = cart.find(p => p.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Added to cart!");
}

let selectedProduct = null;

/* OPEN MODAL */
function openBuyModal(product) {
  selectedProduct = product;
  document.getElementById("modalProductName").textContent = product.name;
  document.getElementById("modalQty").value = 1;
  document.getElementById("buyModal").style.display = "flex";
}

/* CLOSE MODAL */
function closeModal() {
  document.getElementById("buyModal").style.display = "none";
}

/* CHANGE QUANTITY */
function changeQty(val) {
  const qty = document.getElementById("modalQty");
  let newQty = parseInt(qty.value) + val;
  if (newQty < 1) newQty = 1;
  qty.value = newQty;
}

/* CONFIRM BUY NOW */
function confirmBuyNow() {
  const qty = parseInt(document.getElementById("modalQty").value);
  const color = document.getElementById("modalColor").value;

  const buyNowItem = {
    ...selectedProduct,
    quantity: qty,
    color: color
  };

  // Store separately (NOT cart)
  localStorage.setItem("buyNowItem", JSON.stringify(buyNowItem));

  closeModal();
  window.location.href = "checkout.html";
}




/* REMOVE ITEM FROM CART */
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

/* UPDATE QUANTITY */
function updateQuantity(index, delta) {
  cart[index].quantity += delta;
  if (cart[index].quantity < 1) cart[index].quantity = 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}
