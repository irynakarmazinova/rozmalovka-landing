// Мобільне меню
const header = document.querySelector('.site-header');
const toggle = header.querySelector('.menu-toggle');
toggle.addEventListener('click', () => {
  const open = header.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
header.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => {
  header.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
