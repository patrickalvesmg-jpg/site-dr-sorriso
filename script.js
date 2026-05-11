// WhatsApp sticky: aparece após 1.5s
setTimeout(() => {
  const el = document.querySelector('.whatsapp-sticky');
  if (el) el.classList.add('visivel');
}, 1500);

// Navbar: sombra ao rolar
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (nav) nav.classList.toggle('com-sombra', window.scrollY > 20);
}, { passive: true });

// FAQ: fecha outros ao abrir um
document.querySelectorAll('.faq-item details').forEach(det => {
  det.addEventListener('toggle', () => {
    if (det.open) {
      document.querySelectorAll('.faq-item details').forEach(outro => {
        if (outro !== det) outro.open = false;
      });
    }
  });
});

// Oculta seção de depoimentos se não houver cards
const gridDep = document.querySelector('.depoimentos-grid');
if (gridDep && gridDep.children.length === 0) {
  const secao = gridDep.closest('.secao');
  if (secao) secao.style.display = 'none';
}
