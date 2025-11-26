// Save key/value to LocalStorage
function saveItem(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Get key from LocalStorage with fallback
function getItem(key, fallback = null) {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

// CART helpers
function getCart() {
  return getItem("quickmeds_cart", []);
}

function setCart(cart) {
  saveItem("quickmeds_cart", cart);
}

// USER helpers
function saveUserInfo(name, location) {
  saveItem("quickmeds_user", { name, location });
}

function getUserInfo() {
  return getItem("quickmeds_user", { name: "", location: "" });
}
