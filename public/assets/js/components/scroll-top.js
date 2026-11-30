const scrollToTop = document.getElementById('scrollToTop');
const progressBar = document.querySelector('.scroll-to-top__bar');

const circumference = 2 * Math.PI * 21;

// Initialiser le cercle
progressBar.style.strokeDasharray = circumference;
progressBar.style.strokeDashoffset = circumference;

// Mettre à jour la progression
window.addEventListener('scroll', () => {
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPosition = window.scrollY;

  const progress = scrollHeight > 0
    ? scrollPosition / scrollHeight
    : 0;

  progressBar.style.strokeDashoffset =
    circumference * (1 - progress);

  if (scrollPosition > 300) {
    scrollToTop.classList.add('visible');
  } else {
    scrollToTop.classList.remove('visible');
  }
});

// Remonter en haut de la page
scrollToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});