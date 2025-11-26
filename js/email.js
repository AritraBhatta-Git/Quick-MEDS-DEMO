const ORDER_EMAIL = "quickmed2510@gmail.com";

/**
 * Buy single medicine via Email
 */
function sendEmailSingle(medicine) {
  const subject = "QuickMeds — Single Medicine Order";
  const body = `
Hello QuickMeds,

I would like to buy the following medicine:

Medicine:
${medicine}

Please confirm availability and total price.

Thank you.
  `.trim();

  const url =
    "mailto:" +
    ORDER_EMAIL +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);

  window.location.href = url;
}

/**
 * Full order via Email
 */
function sendEmailOrder(name, location, medicinesText) {
  const subject = "New Medicine Order - QuickMeds";
  const body = `
Hello QuickMeds,

I would like to place a medicine order.

Name: ${name}
Location: ${location}

Medicines Required:
${medicinesText}

Please confirm availability and total amount.

Thank you.
  `.trim();

  const url =
    "mailto:" +
    ORDER_EMAIL +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);

  window.location.href = url;
}
