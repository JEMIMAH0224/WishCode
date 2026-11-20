// Applique le thème sombre avant l'affichage de la page (évite le flash blanc).
// Chargé SANS defer dans le <head> de chaque page.
(() => {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.addEventListener('DOMContentLoaded', () => document.body.classList.add('dark'));
  }
})();
