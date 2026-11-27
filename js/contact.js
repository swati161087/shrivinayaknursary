/* contact.js
Fills contact details:
Top bar phone
Contact section
Phone link
WhatsApp links
Email link
Footer
Google Map
*/
(function (S) {
S.renderContact = function (c) {
const $ = S.$;
// Clean WhatsApp number:
// Example: 918261983904
const wa = S.digits(c.whatsapp);
// Clean phone number for tel: link
// Example: +918261983904
const tel = String(c.phone).replace(/[^\d+]/g, '');
/* =========================
TOP BAR
========================= */
const topPhone = $('#tb-phone');
if (topPhone) {
topPhone.textContent = '📞 ' + c.phone;
}
/* =========================
CONTACT SECTION
========================= */
const address = $('#c-address');
if (address) {
address.textContent = c.address;
}
const hours = $('#c-hours');
if (hours) {
hours.textContent = c.hours;
}
/* =========================
PHONE
========================= */
const phone = $('#c-phone');
if (phone) {
phone.textContent = c.phone;
phone.href = 'tel:' + tel;
}
/* =========================
WHATSAPP
========================= */
const whatsapp = $('#c-wa');
if (whatsapp) {
whatsapp.textContent = 'Chat with us';
whatsapp.href =
'https://wa.me/' + wa;
whatsapp.target = '_blank';
whatsapp.rel = 'noopener noreferrer';
}
/* =========================
EMAIL
========================= */
const email = $('#c-email');
if (email) {
email.textContent = c.email;
email.href = 'mailto:' + c.email;
}
/* =========================
FLOATING WHATSAPP BUTTON
========================= */
const floatWa = $('#floatWa');
if (floatWa) {
const message =
'Hello ' +
S.SITE_NAME +
", I'd like to know more about your plants.";
floatWa.href =
'https://wa.me/' +
wa +
'?text=' +
encodeURIComponent(message);
floatWa.target = '_blank';
floatWa.rel = 'noopener noreferrer';
}
/* =========================
FOOTER
========================= */
const footerPhone = $('#f-phone');
if (footerPhone) {
footerPhone.textContent =
'📞 ' + c.phone;
}
const footerEmail = $('#f-email');
if (footerEmail) {
footerEmail.textContent =
'✉️ ' + c.email;
}
const footerAddress = $('#f-address');
if (footerAddress) {
footerAddress.textContent =
'📍 ' + c.address;
}
/* =========================
COPYRIGHT YEAR
========================= */
const year = $('#year');
if (year) {
year.textContent =
new Date().getFullYear();
}
/* =========================
GOOGLE MAP
========================= */
const mapContainer = $('#map');
if (mapContainer && c.mapEmbed) {
// Remove anything already inside the map container
mapContainer.innerHTML = '';
// Create a REAL iframe instead of inserting escaped HTML
const iframe = document.createElement('iframe');
iframe.src = c.mapEmbed;
iframe.width = '100%';
iframe.height = '400';
iframe.style.width = '100%';
iframe.style.height = '400px';
iframe.style.border = '0';
iframe.loading = 'lazy';
iframe.allowFullscreen = true;
iframe.referrerPolicy =
'no-referrer-when-downgrade';
iframe.title =
'Shri Vinayak Nursery Location';
mapContainer.appendChild(iframe);
}
};
})(window.SVN = window.SVN || {});