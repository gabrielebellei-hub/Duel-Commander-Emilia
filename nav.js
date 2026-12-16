// Mobile nav toggle + dropdown-as-accordion on small screens
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('nav.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }
  document.querySelectorAll('.nav-item > .nav-link').forEach(link => {
    const parent = link.parentElement;
    if (!parent.querySelector('.dropdown')) return;
    link.addEventListener('click', (e) => {
      if (window.matchMedia('(max-width: 680px)').matches) {
        e.preventDefault();
        parent.classList.toggle('dd-open');
      }
    });
  });
});
