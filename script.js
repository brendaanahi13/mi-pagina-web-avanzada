// Botón de cambiar tema (azul ↔ lila)
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {
  // Cambiar color del botón
  if (themeButton.classList.contains("btn-primary")) {
    themeButton.classList.remove("btn-primary");
    themeButton.classList.add("btn-outline-primary");
  } else {
    themeButton.classList.remove("btn-outline-primary");
    themeButton.classList.add("btn-primary");
  }

  // Desplazamiento suave hacia la sección contacto
  const contacto = document.getElementById("contacto");
  contacto.scrollIntoView({ behavior: "smooth" });
});

// Botón de enviar formulario
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Correo enviado correctamente");
  contactForm.reset();
});
