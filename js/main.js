/* Portfolio interactions: mobile nav, dark-mode toggle (persisted),
   project category filtering, scroll-reveal and the footer year.
   No framework, no build step. */
(function () {
  'use strict';

  /* Footer year */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Mobile navigation */
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (event) => {
    if (event.target.tagName === 'A') {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* Dark mode: stored choice wins, otherwise follow the OS preference */
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(storedTheme || (prefersDark ? 'dark' : 'light'));

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    themeToggle.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }

  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('portfolio-theme', next);
  });

  /* Project filtering */
  const filterButtons = [...document.querySelectorAll('.filter-btn')];
  const cards = [...document.querySelectorAll('.project-card')];
  const countLabel = document.getElementById('project-count');
  const emptyLabel = document.getElementById('no-projects');

  function applyFilter(filter) {
    let visible = 0;
    for (const card of cards) {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible += 1;
    }
    countLabel.textContent = `Showing ${visible} of ${cards.length} projects`;
    emptyLabel.hidden = visible !== 0;
    filterButtons.forEach((btn) =>
      btn.classList.toggle('active', btn.dataset.filter === filter)
    );
  }

  filterButtons.forEach((btn) =>
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter))
  );
  applyFilter('all');

  /* Reveal sections as they scroll into view (graceful without IntersectionObserver) */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();
