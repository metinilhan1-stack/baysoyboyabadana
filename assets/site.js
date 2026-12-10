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