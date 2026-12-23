// Interações leves do site. A estrutura e o visual são definidos no HTML/CSS.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
document.getElementById('year').textContent = new Date().getFullYear();
