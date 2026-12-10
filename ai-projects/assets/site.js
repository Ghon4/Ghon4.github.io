(function () {
  var root = document.documentElement;

  // Theme toggle (initial theme is set inline in <head> to avoid a flash)
  var toggle = document.querySelector('.theme-toggle');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) {}
    if (toggle) toggle.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#eef6f0' : '#07130d');
  }
  if (toggle) {
    setTheme(root.getAttribute('data-theme') || 'dark');
    toggle.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
    });
  }

  // Header: scrolled state + mobile menu
  var header = document.querySelector('.site-header');
  var menuBtn = document.querySelector('.menu-toggle');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = header.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.mobile-menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        header.classList.remove('menu-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    }, { passive: true });
  }

  // Active nav link + sliding indicator
  var links = document.querySelectorAll('.nav-links a');
  var navWrap = document.querySelector('.nav-links-wrap');
  var indicator = document.querySelector('.nav-indicator');
  function moveIndicator(active) {
    if (!indicator || !navWrap || !active) return;
    var wrapRect = navWrap.getBoundingClientRect();
    var r = active.getBoundingClientRect();
    if (!wrapRect.width || !r.width) return;
    indicator.style.width = r.width + 'px';
    indicator.style.transform = 'translate(' + (r.left - wrapRect.left).toFixed(1) + 'px, -50%)';
    indicator.classList.add('is-ready');
  }
  function setActiveNav(id) {
    var match = null;
    links.forEach(function (l) {
      var on = l.getAttribute('href') === '#' + id;
      l.classList.toggle('active', on);
      if (on) match = l;
    });
    if (match) moveIndicator(match);
  }
  if ('IntersectionObserver' in window && links.length) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) setActiveNav(e.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { so.observe(s); });
  }
  window.addEventListener('resize', function () {
    var active = document.querySelector('.nav-links a.active');
    if (active) moveIndicator(active);
  });

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !items.length) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }
})();
