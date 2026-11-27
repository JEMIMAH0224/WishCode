document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('[data-filter]');
  const projects = document.querySelectorAll('.project-details');

  function applyFilter(filter) {
    let visibleCount = 0;

    projects.forEach((project) => {
      const match = filter === 'all' || project.dataset.category === filter;
      // eslint-disable-next-line no-param-reassign
      project.hidden = !match;

      if (match) {
        project.classList.toggle('project-details--reverse', visibleCount % 2 === 1);
        visibleCount += 1;
      }
    });

    buttons.forEach((btn) => {
      const isActive = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });
  }
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });
  applyFilter('all');
});
