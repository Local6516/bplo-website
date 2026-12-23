// Opens and closes the menu on phones, and marks the menu link for the page you are on.
(function () {
  var here = location.pathname.replace(/index\.html$/, '');
  Array.prototype.forEach.call(document.querySelectorAll('.site-nav a'), function (a) {
    if (a.getAttribute('href') !== here) return;
    a.setAttribute('aria-current', 'page');
    var sub = a.closest('.has-sub');
    if (sub) sub.classList.add('is-current');
  });
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  });
})();

// Close the Resources menu when clicking elsewhere.
document.addEventListener('click', function (e) {
  document.querySelectorAll('.has-sub details[open]').forEach(function (d) {
    if (!d.contains(e.target)) d.removeAttribute('open');
  });
});

// Escape closes the Resources menu and goes back to its button.
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  document.querySelectorAll('.has-sub details[open]').forEach(function (d) {
    var inside = d.contains(document.activeElement);
    d.removeAttribute('open');
    if (inside) d.querySelector('summary').focus();
  });
});

// FAQ: a link to one question (/faqs/#...) opens it.
(function () {
  function openFromHash() {
    if (!location.hash) return;
    var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView(); }
  }
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
})();

// Testimonial slideshow on the home page: arrows, swipe, and a slow auto-advance.
(function () {
  var box = document.querySelector('[data-slideshow]');
  if (!box) return;
  var track = box.querySelector('.slides');
  var slides = track.children;
  var count = box.querySelector('[data-count]');
  var i = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function go(n) {
    i = (n + slides.length) % slides.length;
    track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
    count.textContent = (i + 1) + ' / ' + slides.length;
  }
  box.querySelector('[data-prev]').addEventListener('click', function () { stop(); go(i - 1); });
  box.querySelector('[data-next]').addEventListener('click', function () { stop(); go(i + 1); });
  track.addEventListener('scroll', function () {
    var n = Math.round(track.scrollLeft / track.clientWidth);
    if (n !== i && n < slides.length) { i = n; count.textContent = (i + 1) + ' / ' + slides.length; }
  }, { passive: true });
  var pause = box.querySelector('[data-pause]');
  var timer = null;
  function play() {
    timer = setInterval(function () { go(i + 1); }, 6000);
    pause.textContent = 'Pause';
    count.setAttribute('aria-live', 'off');   // don't read out every automatic change
  }
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    pause.textContent = 'Play';
    count.setAttribute('aria-live', 'polite');
  }
  pause.addEventListener('click', function () { if (timer) stop(); else play(); });
  if (reduce) stop(); else play();   // people who ask their device for less motion start with it paused
  pause.hidden = false;
  track.addEventListener('pointerdown', stop);
  track.addEventListener('focus', stop);
})();
