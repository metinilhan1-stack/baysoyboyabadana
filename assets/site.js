const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#ana-menu");

menuToggle.hidden = false;
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) menuToggle.setAttribute("aria-expanded", "false");
});
document.querySelector(".site-header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  }
});

const form = document.querySelector("#quote");
const result = document.querySelector("#result");
const message = document.querySelector("#message");
const status = document.querySelector("#status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const district = fields.get("district").trim();
  const scope = fields.get("scope").trim();
  if (!district || !scope) {
    const field = form.elements.namedItem(district ? "scope" : "district");
    field.setCustomValidity("Lütfen bu alanı doldurun.");
    field.reportValidity();
    field.setCustomValidity("");
    return;
  }

  message.value = `Merhaba Murat Bey, boya badana için teklif almak istiyorum.

İlçe: ${district}
Hizmet: ${fields.get("service")}
İşin kapsamı: ${scope}`;
  status.textContent = "";
  document.querySelector("#whatsapp").href =
    `https://wa.me/905070387306?text=${encodeURIComponent(message.value)}`;
  result.hidden = false;
  message.focus();
});

document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = "Teklif özeti kopyalandı.";
  } catch {
    message.select();
    status.textContent = "Metin seçildi. Cihazınızın kopyalama komutunu kullanabilirsiniz.";
  }
});

document.querySelectorAll("[data-district]").forEach((link) => {
  link.addEventListener("click", () => {
    const districtField = form.elements.namedItem("district");
    districtField.value = link.textContent.trim();
    districtField.setCustomValidity("");
    result.hidden = true;
  });
});
