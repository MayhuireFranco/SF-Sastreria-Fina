const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

// Abre y cierra el menú de navegación en dispositivos móviles.
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  menuButton.textContent = isOpen ? '×' : '☰';
});

// Cierra el menú al seleccionar una sección.
navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
    menuButton.textContent = '☰';
  });
});

// Validación inicial del formulario (no envía datos a un servidor).
const contactForm = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }
  feedback.textContent = '¡Gracias! Tu solicitud está lista. Configura un servicio de envío para recibirla.';
  contactForm.reset();
});
