/*****************************************
 * QUICKMEDS – order.js
 * AI + Voice + OCR + Smart UX
 *****************************************/

/*********** MEDICINE DATABASE ***********/
const medicines = [
  /* Pain / Fever */
  { name: "Paracetamol", category: "Analgesics & Antipyretics", image: "https://img.icons8.com/color/200/pill.png" },
  { name: "Ibuprofen", category: "Analgesics & Antipyretics", image: "https://img.icons8.com/color/200/pill.png" },
  { name: "Aspirin", category: "Analgesics & Antipyretics", image: "https://img.icons8.com/color/200/pill.png" },
  { name: "Diclofenac", category: "Analgesics & Antipyretics", image: "https://img.icons8.com/color/200/pill.png" },

  /* Antibiotics */
  { name: "Amoxicillin", category: "Antibiotics", image: "https://img.icons8.com/color/200/capsule.png" },
  { name: "Amoxicillin + Clavulanic Acid", category: "Antibiotics", image: "https://img.icons8.com/color/200/capsule.png" },
  { name: "Azithromycin", category: "Antibiotics", image: "https://img.icons8.com/color/200/capsule.png" },
  { name: "Ciprofloxacin", category: "Antibiotics", image: "https://img.icons8.com/color/200/capsule.png" },
  { name: "Cefixime", category: "Antibiotics", image: "https://img.icons8.com/color/200/capsule.png" },
  { name: "Ceftriaxone", category: "Antibiotics", image: "https://img.icons8.com/color/200/capsule.png" },
  { name: "Metronidazole", category: "Antibiotics", image: "https://img.icons8.com/color/200/capsule.png" },
  { name: "Doxycycline", category: "Antibiotics", image: "https://img.icons8.com/color/200/capsule.png" },

  /* Allergy */
  { name: "Levocetirizine", category: "Antiallergic", image: "https://img.icons8.com/color/200/sinusitis.png" },
  { name: "Cetirizine", category: "Antiallergic", image: "https://img.icons8.com/color/200/sinusitis.png" },

  /* Chronic Disease */
  { name: "Amlodipine", category: "Chronic Disease", image: "https://img.icons8.com/color/200/heart-with-pulse.png" },
  { name: "Telmisartan", category: "Chronic Disease", image: "https://img.icons8.com/color/200/heart-with-pulse.png" },
  { name: "Atenolol", category: "Chronic Disease", image: "https://img.icons8.com/color/200/heart-with-pulse.png" },
  { name: "Enalapril", category: "Chronic Disease", image: "https://img.icons8.com/color/200/heart-with-pulse.png" },
  { name: "Atorvastatin", category: "Chronic Disease", image: "https://img.icons8.com/color/200/heart-with-pulse.png" },

  /* Diabetes */
  { name: "Metformin", category: "Diabetes", image: "https://img.icons8.com/color/200/insulin.png" },
  { name: "Insulin (Soluble)", category: "Diabetes", image: "https://img.icons8.com/color/200/insulin.png" },
  { name: "Insulin (Premix)", category: "Diabetes", image: "https://img.icons8.com/color/200/insulin.png" },

  /* Gastro / ORS */
  { name: "ORS", category: "Gastrointestinal & ORS", image: "https://img.icons8.com/color/200/water.png" },
  { name: "Ranitidine", category: "Gastrointestinal", image: "https://img.icons8.com/color/200/stomach.png" },
  { name: "Omeprazole", category: "Gastrointestinal", image: "https://img.icons8.com/color/200/stomach.png" },
  { name: "Lactulose", category: "Gastrointestinal", image: "https://img.icons8.com/color/200/stomach.png" },
  { name: "Senna", category: "Gastrointestinal", image: "https://img.icons8.com/color/200/stomach.png" },

  /* Vitamins */
  { name: "Vitamin C", category: "Vitamins & Supplements", image: "https://img.icons8.com/color/200/vitamin-c.png" },
  { name: "B-Complex", category: "Vitamins & Supplements", image: "https://img.icons8.com/color/200/vitamin-c.png" },
  { name: "Vitamin A", category: "Vitamins & Supplements", image: "https://img.icons8.com/color/200/vitamin-c.png" },
  { name: "Cholecalciferol", category: "Vitamins & Supplements", image: "https://img.icons8.com/color/200/vitamin-c.png" },
  { name: "Calcium Carbonate", category: "Vitamins & Supplements", image: "https://img.icons8.com/color/200/vitamin-c.png" },
  { name: "Iron + Folic Acid", category: "Vitamins & Supplements", image: "https://img.icons8.com/color/200/vitamin-c.png" },

  /* Respiratory */
  { name: "Salbutamol Inhaler", category: "Respiratory", image: "https://img.icons8.com/color/200/inhaler.png" },
  { name: "Ipratropium Inhaler", category: "Respiratory", image: "https://img.icons8.com/color/200/inhaler.png" },
  { name: "Budesonide Nebulizer", category: "Respiratory", image: "https://img.icons8.com/color/200/inhaler.png" },
  { name: "Montelukast", category: "Respiratory", image: "https://img.icons8.com/color/200/inhaler.png" },

  /* Dermatological */
  { name: "Mupirocin Cream", category: "Dermatological", image: "https://img.icons8.com/color/200/ointment-cream.png" },
  { name: "Betamethasone Cream", category: "Dermatological", image: "https://img.icons8.com/color/200/ointment-cream.png" },
  { name: "Zinc Oxide Cream", category: "Dermatological", image: "https://img.icons8.com/color/200/ointment-cream.png" },
  { name: "Silver Sulfadiazine Cream", category: "Dermatological", image: "https://img.icons8.com/color/200/ointment-cream.png" }
];

/*********** GLOBALS & DOM ***********/
const resultsBox = document.getElementById("results");
const cartCountEl = document.getElementById("cartCount");
const THEME_KEY = "quickmeds_theme";
let successAnim = null;
let fuse = null; // Fuse.js instance

/*********** CART (from storage.js: getCart/setCart) ***********/
function refreshCartCount() {
  const cart = getCart();
  cartCountEl.textContent = `🛒 ${cart.length}`;
}

function addToCart(medicineName) {
  let cart = getCart();
  const index = cart.findIndex(item => item.name === medicineName);

  if (index !== -1) {
    cart[index].qty += 1;
  } else {
    cart.push({ name: medicineName, qty: 1 });
  }

  setCart(cart);
  refreshCartCount();
  alert(`${medicineName} added to cart.`);
}

/*********** MODAL – MEDICINE DETAILS ***********/
function openModal(medName, category) {
  const med = medicines.find(m => m.name === medName);
  if (!med) return;

  document.getElementById("modalMedName").textContent = med.name;
  document.getElementById("modalMedCategory").textContent = category;
  document.getElementById("modalMedDescription").textContent =
    `${med.name} is commonly used in conditions related to ${category}. Always use responsibly.`;

  const infoBox = document.getElementById("modalMedInfo");
  infoBox.textContent = "Tap ‘More Info’ to fetch extra medical information (beta).";

  document.getElementById("modalAddCart").onclick = () => addToCart(med.name);
  document.getElementById("modalBuyWA").onclick = () => sendWhatsAppSingle(med.name);
  document.getElementById("modalBuyEmail").onclick = () => sendEmailSingle(med.name);
  document.getElementById("modalInfoBtn").onclick = () => fetchMedicineInfo(med.name);

  document.getElementById("medicineModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("medicineModal").style.display = "none";
}

/*********** MEDICINE INFO (API – graceful fallback) ***********/
async function fetchMedicineInfo(medName) {
  const infoBox = document.getElementById("modalMedInfo");
  infoBox.textContent = "Fetching info from public drug database...";

  const base = "https://api.fda.gov/drug/label.json";

  try {
    const resp = await fetch(
      `${base}?search=openfda.generic_name:"${encodeURIComponent(medName)}"&limit=1`
    );
    if (!resp.ok) throw new Error("API error");

    const data = await resp.json();
    const result = data.results && data.results[0];

    if (!result) {
      infoBox.textContent = "No official information found. Please consult a doctor/pharmacist.";
      return;
    }

    const indications = (result.indications_and_usage && result.indications_and_usage[0]) || "";
    const warnings = (result.warnings && result.warnings[0]) || "";

    let text = "";
    if (indications) text += `Uses:\n${indications}\n\n`;
    if (warnings) text += `Warnings:\n${warnings}`;

    infoBox.textContent = text || "No readable data available. Please consult a healthcare professional.";
  } catch (err) {
    infoBox.textContent =
      "Unable to fetch info right now. Please consult a doctor or pharmacist for reliable advice.";
  }
}

/*********** SUCCESS MODAL + LOTTIE ***********/
function openSuccessModal() {
  const modal = document.getElementById("successModal");
  modal.style.display = "flex";

  const box = document.getElementById("successLottie");
  if (!successAnim && window.lottie) {
    successAnim = lottie.loadAnimation({
      container: box,
      renderer: "svg",
      loop: false,
      autoplay: true,
      path: "https://assets9.lottiefiles.com/packages/lf20_jbrw3hcz.json"
    });
  } else if (successAnim) {
    successAnim.goToAndPlay(0, true);
  }

  setTimeout(closeSuccessModal, 2500);
}

function closeSuccessModal() {
  document.getElementById("successModal").style.display = "none";
}

/*********** RENDER MEDICINE CARD ***********/
function renderMedCard(med) {
  const safe = med.name.replace(/'/g, "\\'");
  const div = document.createElement("div");
  div.className = "medicine-item";
  div.setAttribute("data-aos", "fade-up");

  div.innerHTML = `
    <img src="${med.image}" class="med-img" alt="${med.name}">
    <div class="medicine-title" onclick="openModal('${safe}', '${med.category}')">
      ${med.name}
    </div>
    <div class="medicine-meta">${med.category}</div>
    <div class="medicine-buttons">
      <button class="add-cart" onclick="addToCart('${safe}')">Add to Cart</button>
      <button class="buy-whatsapp" onclick="sendWhatsAppSingle('${safe}')">Buy Now (WhatsApp)</button>
      <button class="buy-email" onclick="sendEmailSingle('${safe}')">Buy Now (Email)</button>
    </div>
  `;
  resultsBox.appendChild(div);
}

/*********** SEARCH (FUZZY + BASIC) ***********/
function handleSearch(value) {
  resultsBox.innerHTML = "";
  const query = value.trim();
  if (!query) return;

  let matches = [];
  if (fuse) {
    matches = fuse.search(query).map(r => r.item);
  } else {
    const q = query.toLowerCase();
    matches = medicines.filter(
      m => m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)
    );
  }

  if (!matches.length) {
    resultsBox.innerHTML = `<p style="color:#777;">No medicines found.</p>`;
    return;
  }

  matches.forEach(renderMedCard);
  if (window.AOS) AOS.refresh();
}

/*********** CATEGORY FILTER ***********/
function filterCategory(categoryName) {
  scrollToSection("search");
  resultsBox.innerHTML = `<p>Showing results for <strong>${categoryName}</strong></p><br>`;
  medicines.filter(m => m.category === categoryName).forEach(renderMedCard);
  if (window.AOS) AOS.refresh();
}

/*********** SCROLL ***********/
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/*********** VOICE SEARCH ***********/
function startVoiceSearch() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    alert("Voice search is not supported in this browser.");
    return;
  }

  const recog = new SR();
  recog.lang = "en-IN";
  recog.interimResults = false;
  recog.maxAlternatives = 1;

  recog.start();

  recog.onresult = e => {
    const text = e.results[0][0].transcript;
    const input = document.getElementById("searchInput");
    input.value = text;
    handleSearch(text);
  };

  recog.onerror = () => {
    alert("Voice recognition error. Please try again.");
  };
}

/*********** VOICE ORDER (fills medicineList) ***********/
function startVoiceOrder() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    alert("Voice order is not supported in this browser.");
    return;
  }

  const recog = new SR();
  recog.lang = "en-IN";
  recog.interimResults = false;
  recog.maxAlternatives = 1;

  recog.start();

  recog.onresult = e => {
    const text = e.results[0][0].transcript;
    const textarea = document.getElementById("medicineList");
    textarea.value = textarea.value
      ? textarea.value.trim() + "\n- " + text
      : "- " + text;
  };

  recog.onerror = () => {
    alert("Voice recognition error. Please try again.");
  };
}

/*********** AUTOFILL LOCATION (IP API) ***********/
async function autofillLocation() {
  const textarea = document.getElementById("userLocation");
  const original = textarea.value;
  textarea.placeholder = "Detecting location...";

  try {
    const resp = await fetch("https://ipapi.co/json/");
    if (!resp.ok) throw new Error("Location error");
    const data = await resp.json();

    const city = data.city || "";
    const region = data.region || "";
    const postal = data.postal || "";
    const country = data.country_name || "";

    const parts = [city, region, postal, country].filter(Boolean);
    if (!parts.length) throw new Error("No location data");

    const line = parts.join(", ");
    textarea.value = original ? `${original}\n(${line})` : line;
  } catch (err) {
    alert("Could not detect location. Please enter address manually.");
  } finally {
    textarea.placeholder = "Flat / Street / Area / City";
  }
}

/*********** OCR – Scan Medicine Strip ***********/
async function scanMedicineImage(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const status = document.getElementById("scanStatus");
  status.textContent = "Scanning image for text...";

  try {
    const imgUrl = URL.createObjectURL(file);

    const result = await Tesseract.recognize(imgUrl, "eng", {
      logger: m => {
        if (m.status === "recognizing text") {
          status.textContent = `Scanning... ${Math.round(m.progress * 100)}%`;
        }
      }
    });

    const text = (result.data.text || "").toLowerCase();
    if (!text.trim()) {
      status.textContent = "No readable text found. Try a clearer image.";
      return;
    }

    status.textContent = "Detected text (partial):\n" + text.slice(0, 120) + "...";

    const best = findBestMedicineMatch(text);
    if (best) {
      status.textContent += `\n\nMost likely: ${best.name}`;
      const input = document.getElementById("searchInput");
      input.value = best.name;
      handleSearch(best.name);
    } else {
      status.textContent += "\n\nCould not match a known medicine. Try another photo or type manually.";
    }
  } catch (err) {
    console.error(err);
    status.textContent = "Error scanning image. Please try again.";
  }
}

function findBestMedicineMatch(text) {
  let best = null;
  let bestScore = 0;

  medicines.forEach(m => {
    const token = m.name.toLowerCase().split(" ")[0];
    if (text.includes(token)) {
      const score = token.length;
      if (score > bestScore) {
        bestScore = score;
        best = m;
      }
    }
  });

  return best;
}

/*********** PLACE ORDER ***********/
function placeOrder(method) {
  const name = document.getElementById("userName").value.trim();
  const location = document.getElementById("userLocation").value.trim();
  const meds = document.getElementById("medicineList").value.trim();

  if (!name || !location || !meds) {
    alert("Please fill in Name, Location and Medicines.");
    return;
  }

  saveUserInfo(name, location); // from storage.js

  if (method === "whatsapp") {
    sendWhatsAppOrder(name, location, meds); // whatsapp.js
  } else {
    sendEmailOrder(name, location, meds); // email.js
  }

  openSuccessModal();
}

/*********** SINGLE ITEM ORDER (from card) ***********/
function sendWhatsAppSingle(medName) {
  const msg = `Hello QuickMeds,\nI want to order:\n- ${medName} 💊`;
  window.open(`https://wa.me/917439072235?text=${encodeURIComponent(msg)}`);
}

function sendEmailSingle(medName) {
  const subject = "QuickMeds – Single Medicine Order";
  const body = `Hello QuickMeds,\n\nI want to order:\n- ${medName}\n\nThank you.`;
  window.open(`mailto:quickmed2510@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
}

/*********** AI – Symptom Checker ***********/
function runSymptomChecker() {
  const boxes = document.querySelectorAll("#ai-assist .symptom-grid input[type='checkbox']:checked");
  const chosen = Array.from(boxes).map(b => b.value);
  const out = document.getElementById("symptomResult");

  if (!chosen.length) {
    out.textContent = "Select at least one symptom to see suggestions.";
    return;
  }

  const suggestions = new Set();

  if (chosen.includes("fever") || chosen.includes("headache")) {
    suggestions.add("Analgesics & Antipyretics (e.g., Paracetamol, Ibuprofen)");
  }
  if (chosen.includes("cold") || chosen.includes("cough")) {
    suggestions.add("Antiallergic (e.g., Cetirizine) + Respiratory medicines");
  }
  if (chosen.includes("acidity")) {
    suggestions.add("Gastrointestinal (e.g., Omeprazole, antacids)");
  }
  if (chosen.includes("loose-motion")) {
    suggestions.add("ORS and rehydration solutions");
  }
  if (chosen.includes("skin-rash")) {
    suggestions.add("Dermatological creams (e.g., Zinc oxide / soothing creams)");
  }

  out.textContent =
    "Possible categories to discuss with your doctor/pharmacist:\n\n- " +
    Array.from(suggestions).join("\n- ") +
    "\n\n⚠️ This is not a diagnosis. For any serious concerns, urgent or chronic symptoms, please consult a doctor.";
}

/*********** AI – Simple Q&A DEMO ***********/
function askAIAssistant() {
  const q = document.getElementById("aiQuestion").value.trim();
  const ans = document.getElementById("aiAnswer");

  if (!q) {
    ans.textContent = "Please type a question first.";
    return;
  }

  const lower = q.toLowerCase();
  let resp = "";

  if (lower.includes("paracetamol")) {
    resp =
      "Paracetamol is commonly used for mild to moderate pain and fever.\n" +
      "• Do not exceed the maximum daily dose.\n" +
      "• Avoid combining with heavy alcohol use.\n" +
      "Always follow a doctor's advice.";
  } else if (lower.includes("ibuprofen")) {
    resp =
      "Ibuprofen is a non-steroidal anti-inflammatory drug (NSAID) used for pain, fever and inflammation.\n" +
      "• Can irritate the stomach in some people.\n" +
      "• Use with caution in kidney problems.\n" +
      "Ask your doctor for personalized guidance.";
  } else if (lower.includes("antibiotic") || lower.includes("infection")) {
    resp =
      "Antibiotics are used for bacterial infections, not viral ones (like common cold).\n" +
      "• Do not self-start or stop antibiotics without medical guidance.\n" +
      "• Incomplete course can cause resistance.\n" +
      "Please consult a doctor before using any antibiotic.";
  } else {
    resp =
      "This demo assistant can only provide very general information.\n" +
      "For detailed, personalized and safe guidance, please consult a licensed doctor or pharmacist.";
  }

  ans.textContent = resp;
}

/*********** AI – Order Summary Helper ***********/
function generateOrderSummary() {
  const name = document.getElementById("userName").value.trim() || "Customer";
  const location = document.getElementById("userLocation").value.trim() || "(not provided yet)";
  const meds = document.getElementById("medicineList").value.trim();
  const out = document.getElementById("orderSummaryPreview");

  if (!meds) {
    out.textContent = "Please list some medicines in the order form first.";
    return;
  }

  const msg =
    `Hello QuickMeds,\n\n` +
    `My details:\n` +
    `Name: ${name}\n` +
    `Location: ${location}\n\n` +
    `I would like to order:\n` +
    `${meds}\n\n` +
    `Please confirm availability, price & estimated delivery time.\n` +
    `Thank you! 🙏💊`;

  out.textContent = msg;
}

/*********** THEME (DARK/LIGHT) ***********/
function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
}

function toggleTheme() {
  const next = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem(THEME_KEY, next);
}

/*********** INIT ***********/
document.addEventListener("DOMContentLoaded", () => {
  // cart
  refreshCartCount();

  // user info
  const user = getUserInfo();
  if (user.name) document.getElementById("userName").value = user.name;
  if (user.location) document.getElementById("userLocation").value = user.location;

  // theme
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);
  const toggleBtn = document.getElementById("themeToggle");
  if (toggleBtn) toggleBtn.addEventListener("click", toggleTheme);

  // footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // fuzzy search init
  if (window.Fuse) {
    fuse = new Fuse(medicines, {
      keys: ["name", "category"],
      threshold: 0.35
    });
  }
});
