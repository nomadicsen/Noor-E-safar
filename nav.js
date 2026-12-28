(function () {
  var navBar = document.getElementById('nav-bar');
  var navToggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');
  if (!navBar) { return; }
  function onScroll() { navBar.classList.toggle('scrolled', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (!navToggle || !navLinks) { return; }
  function setMenu(open) {
    navBar.classList.toggle('menu-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  navToggle.addEventListener('click', function () {
    setMenu(!navBar.classList.contains('menu-open'));
  });
  navLinks.addEventListener('click', function (e) {
    if (e.target.closest('a')) { setMenu(false); }
  });
  document.addEventListener('click', function (e) {
    if (navBar.classList.contains('menu-open') && !navBar.contains(e.target)) { setMenu(false); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navBar.classList.contains('menu-open')) { setMenu(false); navToggle.focus(); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768 && navBar.classList.contains('menu-open')) { setMenu(false); }
  });
})();
