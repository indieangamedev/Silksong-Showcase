function updateNavbarHeight() {
  const navbar = document.querySelector('.navbar');

  if (!navbar) return;

  document.documentElement.style.setProperty(
    '--navbar-height',
    `${navbar.offsetHeight}px`
  );
}

function initNavbarHeight() {
  const navbar = document.querySelector('.navbar');

  if (!navbar) return;

  updateNavbarHeight();

  window.addEventListener('resize', updateNavbarHeight);

  new ResizeObserver(updateNavbarHeight).observe(navbar);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNavbarHeight);
} else {
  initNavbarHeight();
}