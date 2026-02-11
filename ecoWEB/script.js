// Menú móvil
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

// Formulario reporte
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Tomamos valores del formulario
  const tipo = contactForm.tipo.value;
  const msg = contactForm.msg.value;

  // Simulamos coordenadas (ahora fijas en Cartagena)
  // Más adelante puedes usar geolocalización o un campo para lat/lng
  const lat = 10.39 + Math.random() * 0.02; // valores aleatorios cerca
  const lng = -75.48 + Math.random() * 0.02;

  // Añadimos marcador al mapa en tiempo real
  if (window.map) {
    L.marker([lat, lng]).addTo(window.map)
      .bindPopup(`<b>${tipo}</b><br>${msg}`)
      .openPopup();
  }

  formMsg.textContent = 'Reporte enviado y añadido al mapa. Gracias por colaborar.';
  contactForm.reset();
  setTimeout(() => formMsg.textContent = '', 3500);
});

// Formulario contacto normal
const contactForm2 = document.getElementById('contactForm2');
const formMsg2 = document.getElementById('formMsg2');
contactForm2.addEventListener('submit', (e) => {
  e.preventDefault();
  formMsg2.textContent = 'Mensaje enviado. Gracias.';
  contactForm2.reset();
  setTimeout(() => formMsg2.textContent = '', 3500);
});
