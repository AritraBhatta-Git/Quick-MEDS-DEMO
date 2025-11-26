// ---------------- CART PAGE LOGIC ---------------- //

const cartContainer = document.getElementById("cartContainer");
const cartActionsEl = document.getElementById("cartActions");
const cartCountEl = document.getElementById("cartCount");

// Render cart items
function renderCart() {
  const cart = getCart();
  cartContainer.innerHTML = "";

  // Update cart count in navbar
  cartCountEl.textContent = `🛒 ${cart.length}`;

  // Empty cart
  if (!cart || cart.length === 0) {
    cartContainer.innerHTML = `
      <p style="font-size:0.9rem;color:#777;">
        Your cart is empty. Add medicines from the <strong>Medicines</strong> section.
      </p>
    `;
    cartActionsEl.style.display = "none";
    return;
  }

  // Cart has items
  cart.forEach((item, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.setAttribute("data-aos", "fade-up");

    itemDiv.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>

        <div class="cart-item-meta">
          Qty:
          <button class="qty-btn" onclick="updateQty(${index}, -1)">−</button>
          <span class="qty-number">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
        </div>
      </div>

      <button onclick="removeFromCart(${index})">Remove</button>
    `;

    cartContainer.appendChild(itemDiv);
  });

  cartActionsEl.style.display = "flex";

  if (window.AOS) AOS.refresh();
}

// Change quantity
function updateQty(index, change) {
  const cart = getCart();

  cart[index].qty += change;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1); // remove item
  }

  setCart(cart);
  renderCart();
}

// Remove one item
function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  setCart(cart);
  renderCart();
}

// Clear entire cart
function clearCart() {
  if (!confirm("Clear all items from cart?")) return;
  setCart([]);
  renderCart();
}

// Checkout entire cart
function checkoutCart(method) {
  const cart = getCart();

  if (!cart || cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  // Build medicines list for WhatsApp/Email
  const medsText = cart
    .map(item => `- ${item.name} (Qty: ${item.qty})`)
    .join("\n");

  // Get saved user info
  const user = getUserInfo();
  let name = user.name;
  let location = user.location;

  // Ask user if missing info
  if (!name || !location) {
    name = prompt("Enter your name:", name || "");
    if (!name) return alert("Name is required.");

    location = prompt("Enter your location/address:", location || "");
    if (!location) return alert("Location is required.");

    saveUserInfo(name, location);
  }

  // Send order via WhatsApp / Email
  if (method === "whatsapp") {
    sendWhatsAppOrder(name, location, medsText);
  } else {
    sendEmailOrder(name, location, medsText);
  }
}

// Init
document.addEventListener("DOMContentLoaded", () => {
  renderCart();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
