// Funciones de navegación y formulario de contacto
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("nombre").trim();
  const message = form.get("mensaje").trim();
  const text = `Hola, soy ${name}. ${message}`;
  const phone = "5917294005"; // Cambia aquí el número de WhatsApp, sin el signo +
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
});
