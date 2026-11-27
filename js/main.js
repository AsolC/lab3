const navToggle = document.querySelector('.nav-toggle');
const siteMenu = document.getElementById('site-menu');

if (navToggle && siteMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}
