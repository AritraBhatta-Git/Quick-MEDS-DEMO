const WHATSAPP_PHONE = "917439072235"; // your main WhatsApp number (with country code)

/**
 * Buy single medicine via WhatsApp
 */
function sendWhatsAppSingle(medicine) {
  const msg = `
Hello QuickMeds 👋💊

I would like to buy the following medicine:

🧾 Medicine:
${medicine}

🚚 Please confirm availability and cost.

Thank you! 🙏
  `.trim();

  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}

/**
 * Full order via WhatsApp including user name, location, and medicines list
 */
function sendWhatsAppOrder(name, location, medicinesText) {
  const msg = `
Hello QuickMeds 👋💊

I would like to place a medicine order.

🧑‍💼 Name: ${name}
📍 Location: ${location}

🧾 Medicines Required:
${medicinesText}

🚚 Please confirm availability and the total amount.

Thank you! 🙏
  `.trim();

  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}
