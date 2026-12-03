(function () {
  var d = document, root = d.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Munculkan elemen saat masuk layar
  var rv = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  // Hitung angka naik
  function count(el) {
    var n = +el.dataset.n, s = el.dataset.s || '', t0 = null, dur = 1600;
    if (reduce) { el.textContent = n + s; return; }
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(n * e) + (p === 1 ? s : '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { count(e.target); cio.unobserve(e.target); } });
  }, { threshold: 0.6 }) : null;
  d.querySelectorAll('[data-n]').forEach(function (el) { cio ? cio.observe(el) : (el.textContent = el.dataset.n + el.dataset.s); });

  // Progres scroll + nav
  var bar = d.querySelector('.progress'), nav = d.getElementById('nav'), tick = false;
  function onScroll() {
    var h = root.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    nav.classList.toggle('on', scrollY > 24);
    tick = false;
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Cahaya mengikuti kursor + foto sedikit bergerak
  if (!reduce && matchMedia('(pointer: fine)').matches) {
    var g = d.querySelector('.glow'), img = d.querySelector('.arch img');
    addEventListener('pointermove', function (e) {
      g.style.setProperty('--mx', e.clientX + 'px');
      g.style.setProperty('--my', e.clientY + 'px');
      if (img && scrollY < innerHeight) {
        var x = (e.clientX / innerWidth - 0.5) * 12, y = (e.clientY / innerHeight - 0.5) * 12;
        img.style.transform = 'scale(1.06) translate(' + (-x) + 'px,' + (-y) + 'px)';
      }
    }, { passive: true });
  }
})();
