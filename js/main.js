/* ===== À MODIFIER : coordonnées réelles de l'entreprise ===== */
const CONFIG = {
  whatsapp: "",   // ex. indicatif 228 suivi du numéro, sans + ni espaces
  email: "",
  telephone: "",
  adresse: "",
  horaires: ""
};

// Affiche les coordonnées renseignées
document.querySelectorAll("[data-info]").forEach(el => {
  const v = CONFIG[el.dataset.info];
  if (v) el.textContent = v;
});

// Liens WhatsApp
const waUrl = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
document.querySelectorAll("[data-wa]").forEach(a => {
  if (CONFIG.whatsapp) { a.href = waUrl("Bonjour VAPE-RIZ,"); a.target = "_blank"; a.rel = "noopener"; }
  else a.addEventListener("click", e => { e.preventDefault(); alert("Le numéro WhatsApp sera bientôt disponible."); });
});

// Menu mobile
const burger = document.getElementById("burger"), nav = document.getElementById("nav");
if (burger && nav) {
  burger.addEventListener("click", () => burger.setAttribute("aria-expanded", String(nav.classList.toggle("open"))));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false");
  }));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  });
}

// Apparition au défilement
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const obs = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("on"); obs.unobserve(e.target); }
  }));
  document.querySelectorAll(".rv").forEach(el => obs.observe(el));
}

// Carte : centrée sur l'adresse si renseignée
const map = document.getElementById("map");
if (map && CONFIG.adresse) map.src = `https://maps.google.com/maps?q=${encodeURIComponent(CONFIG.adresse)}&output=embed`;

// Formulaire : prépare le message dans WhatsApp ou la messagerie
const form = document.getElementById("form");
if (form) {
  document.getElementById("produit").value = new URLSearchParams(location.search).get("produit") || "";
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form), viaWa = e.submitter?.value !== "mail";
    const text = `Nom : ${d.get("nom")}\nTéléphone : ${d.get("tel")}\nProduit : ${d.get("produit")}\n\n${d.get("message")}`;
    const status = document.getElementById("status");
    if (!(viaWa ? CONFIG.whatsapp : CONFIG.email)) {
      status.textContent = "Ce canal n'est pas encore configuré. Votre message n'a pas été envoyé.";
      return;
    }
    location.href = viaWa ? waUrl(text) : `mailto:${CONFIG.email}?subject=Demande VAPE-RIZ&body=${encodeURIComponent(text)}`;
    status.textContent = "Validez l'envoi dans l'application qui s'ouvre.";
  });
}