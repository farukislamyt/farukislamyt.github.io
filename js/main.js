'use strict';
const initializePortfolio = () => {
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  const menuButton = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');

  // Theme preference: preserve the visitor's choice without blocking page load.
  try {
    const saved = localStorage.getItem('faruk-portfolio-theme');
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch (_) {}
  const updateThemeLabel = () => {
    if (themeButton) themeButton.setAttribute('aria-label',
      'Switch to ' + (root.dataset.theme === 'dark' ? 'light' : 'dark') + ' theme');
  };
  updateThemeLabel();
  if (themeButton) themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('faruk-portfolio-theme', root.dataset.theme); } catch (_) {}
    updateThemeLabel();
  });

  // Mobile navigation: close on selection, Escape, or an outside click.
  const closeMenu = () => {
    if (!menuButton || !nav) return;
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  };
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const opening = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(opening));
      menuButton.setAttribute('aria-label', opening ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', opening);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        menuButton.focus();
      }
    });
    document.addEventListener('click', event => {
      if (nav.classList.contains('is-open') &&
          !nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Scroll progress is passive and guarded for pages without the indicator.
  const progress = document.getElementById('scroll-progress');
  let progressQueued = false;
  const updateProgress = () => {
    if (!progress || progressQueued) return;
    progressQueued = true;
    requestAnimationFrame(() => {
      const max = root.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
      progressQueued = false;
    });
  };
  if (progress) {
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }

  // Respect reduced-motion preferences while retaining readable counters.
  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = element => {
    if (element.dataset.done) return;
    element.dataset.done = '1';
    const target = Number(element.dataset.count);
    const prefix = element.dataset.prefix || '';
    const suffix = element.dataset.suffix || '';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !Number.isFinite(target)) {
      element.textContent = prefix + target.toLocaleString() + suffix;
      return;
    }
    const start = performance.now();
    const duration = 1100;
    const frame = now => {
      const progressValue = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progressValue, 3);
      element.textContent = prefix + Math.round(target * eased).toLocaleString() + suffix;
      if (progressValue < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      if (entry.target.matches('[data-count]')) animateCounter(entry.target);
      entry.target.querySelectorAll('[data-count]').forEach(animateCounter);
      observer.unobserve(entry.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
    counters.forEach(counter => observer.observe(counter));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
    counters.forEach(animateCounter);
  }

  // Register the offline cache only on the published HTTPS site.
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const registerServiceWorker = () => {
      navigator.serviceWorker.register('/sw.js').catch(error =>
        console.warn('Service worker registration failed:', error));
    };
    if (document.readyState === 'complete') registerServiceWorker();
    else window.addEventListener('load', registerServiceWorker, { once: true });
  }

};

if (window.siteComponentsReady && typeof window.siteComponentsReady.then === 'function') {
  window.siteComponentsReady.then(initializePortfolio);
} else {
  initializePortfolio();
}
