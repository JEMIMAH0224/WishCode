const headerEl = document.querySelector('#wishcode-header');
const menuBtn = document.querySelector('#menu-toggle-btn');
const themeBtn = document.querySelector('#theme-toggle-btn');

menuBtn.addEventListener('click', () => {
  const isOpen = headerEl.classList.toggle('header--open');
  menuBtn.setAttribute('aria-expanded', isOpen);
});

const setTheme = (isDark) => {
  if (isDark) {
    headerEl.classList.add('header--dark');
    document.body.classList.add('dark');
  } else {
    headerEl.classList.remove('header--dark');
    document.body.classList.remove('dark');
  }
};

themeBtn.addEventListener('click', () => {
  const isCurrentlyDark = headerEl.classList.contains('header--dark');
  const newThemeState = !isCurrentlyDark;

  setTheme(newThemeState);
});
