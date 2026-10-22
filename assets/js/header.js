function initHeaderEvents() {
  const headerEl = document.querySelector('#wishcode-header');
  const menuBtn = document.querySelector('#menu-toggle-btn');
  const themeBtn = document.querySelector('#theme-toggle-btn');

  if (headerEl && document.body.classList.contains('dark')) {
    headerEl.classList.add('header--dark');
  }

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

      localStorage.setItem('theme', newThemeState ? 'dark' : 'light');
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
