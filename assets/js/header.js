function initHeaderEvents() {
  const headerEl = document.querySelector('#wishcode-header');
  const menuBtn = document.querySelector('#menu-toggle-btn');
  const themeBtn = document.querySelector('#theme-toggle-btn');

  if (menuBtn && headerEl) {
    menuBtn.addEventListener('click', () => {
      const isOpen = headerEl.classList.toggle('header--open');
      menuBtn.setAttribute('aria-expanded', isOpen);
    });
  }

  const setTheme = (isDark) => {
    if (headerEl) {
      if (isDark) {
        headerEl.classList.add('header--dark');
        document.body.classList.add('dark');
      } else {
        headerEl.classList.remove('header--dark');
        document.body.classList.remove('dark');
      }
    }
  };

  if (themeBtn && headerEl) {
    themeBtn.addEventListener('click', () => {
      const isCurrentlyDark = headerEl.classList.contains('header--dark');
      const newThemeState = !isCurrentlyDark;

      setTheme(newThemeState);
    });
  }
}

async function includeHeader() {
  const headerContainer = document.querySelector('.site-header');
  if (!headerContainer) return;

  try {
    const response = await fetch('/components/header.html');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    headerContainer.innerHTML = await response.text();

    initHeaderEvents();

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = headerContainer.querySelectorAll('.header__nav-link');

    navLinks.forEach((link) => {
      link.classList.remove('header__nav-link--active');
      const href = link.getAttribute('href').replace('/', '');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('header__nav-link--active');
      }
    });
  } catch (error) {
    console.error('Erreur lors de l\'injection du header :', error);
  }
}

async function includeFooter() {
  const footerContainer = document.querySelector('.site-footer');
  if (!footerContainer) return;

  try {
    const response = await fetch('/components/footer.html');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    footerContainer.innerHTML = await response.text();
  } catch (error) {
    console.error('Erreur lors de l\'injection du footer :', error);
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  await includeHeader();
  await includeFooter();
});
