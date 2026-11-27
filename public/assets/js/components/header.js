function initHeaderEvents() {
  const headerEl = document.querySelector('#wishcode-header');
  const menuBtn = document.querySelector('#menu-toggle-btn');
  const themeBtn = document.querySelector('#theme-toggle-btn');

  const navLinks = document.querySelectorAll('.header__nav-link');
  const currentPath = window.location.pathname;

  navLinks.forEach((link) => {
    const linkPath = new URL(link.href).pathname;

    const isCurrentPage =
        currentPath === linkPath ||
        (currentPath === '/' && linkPath === '/index.html');

    if (isCurrentPage) {
      link.classList.add('header__nav-link--active');
      link.setAttribute('aria-current', 'page');
    }
  });

  if (menuBtn && headerEl) {
    menuBtn.addEventListener('click', () => {
      const isOpen = headerEl.classList.toggle('header--open');
      menuBtn.setAttribute('aria-expanded', isOpen);
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }
}
const headerElement = document.querySelector('.site-header');

const fetchHeader = async () => {
  try {
    const response = await fetch('components/header.html'); // fetch the header content
    headerElement.innerHTML = await response.text(); // insert it into the header element
  } catch (error) {
    console.log(error);
  }
};

document.addEventListener('DOMContentLoaded', async () => {
  await fetchHeader();
  initHeaderEvents();
});
