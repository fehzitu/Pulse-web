// Pulse Web — interações simples da página
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Abre e fecha o menu em telas menores.
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';

  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  navLinks.classList.toggle('open', !isOpen);
});

// Fecha o menu depois que um link é selecionado.
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
  });
});

// Atualiza automaticamente o ano do rodapé.
document.querySelector('#year').textContent = new Date().getFullYear();

// IMPORTANTE: substitua pelo número comercial da Pulso Web.
// Use código do país + DDD + número, somente dígitos. Ex.: 5541999999999
const whatsappNumber = '5544998352724';

const contactForm = document.querySelector('#contact-form');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get('name').trim();
  const business = formData.get('business').trim() || 'Não informado';
  const service = formData.get('service');
  const details = formData.get('details').trim() || 'Não informado';

  const message = [
    'Olá! Vim pelo site da Pulse Web e gostaria de conversar sobre um projeto.',
    '',
    `Nome: ${name}`,
    `Negócio: ${business}`,
    `Serviço: ${service}`,
    `Detalhes: ${details}`
  ].join('\n');

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});