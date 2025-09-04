
// Dark mode toggle + remember
const darkBtn = document.getElementById('dark-toggle');
const menuBtn = document.getElementById('menu-toggle');
const nav = document.getElementById('navbar');

if (localStorage.getItem('basex-dark') === '1') {
  document.body.classList.add('dark-mode');
}

darkBtn?.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('basex-dark', document.body.classList.contains('dark-mode') ? '1' : '0');
});

menuBtn?.addEventListener('click', () => {
  nav?.classList.toggle('show');
});
