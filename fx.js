/* Hiệu ứng và tương tác. CSS/JS thuần, tôn trọng prefers-reduced-motion. */
(function () {
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function splitWords(el) {
    if (!el || el.dataset.fx) return; el.dataset.fx = '1'; var i = 0;
    (function walk(n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; }
            var o = document.createElement('span'); o.className = 'w'; var s = document.createElement('span'); s.textContent = w; s.style.transitionDelay = (i++ * 55) + 'ms'; o.appendChild(s); f.appendChild(o);
          });
          n.replaceChild(f, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(el);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('split--in'); }); });
  }

  function counters() {
    $$('.stats strong').forEach(function (el) {
      if (el.dataset.cnt) return; el.dataset.cnt = '1';
      var m = el.textContent.match(/^(\d+)(.*)$/); if (!m || RM) return;
      var end = +m[1], suf = m[2]; el.textContent = '0' + suf;
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return; io.disconnect();
        var t0 = performance.now();
        (function step(t) { var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(end * e) + suf; if (p < 1) requestAnimationFrame(step); })(t0);
      }, { threshold: 0.6 });
      io.observe(el);
    });
  }

  function timeline() {
    var items = $$('#xp li'); if (!items.length || items[0].dataset.fx) return;
    items.forEach(function (li, i) {
      li.dataset.fx = '1'; li.classList.add('xp--c'); li.tabIndex = 0; li.setAttribute('role', 'button');
      li.setAttribute('aria-expanded', i === 0 ? 'true' : 'false'); if (i === 0) li.classList.add('open');
      var go = function () { var o = !li.classList.contains('open'); items.forEach(function (x) { x.classList.remove('open'); x.setAttribute('aria-expanded', 'false'); }); if (o) { li.classList.add('open'); li.setAttribute('aria-expanded', 'true'); } };
      li.addEventListener('click', go);
      li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
  }

  function stagger() {
    $$('.reveal').forEach(function (el) {
      if (el.dataset.sd) return; el.dataset.sd = '1';
      var p = el.parentElement; if (!p) return;
      var sibs = Array.prototype.filter.call(p.children, function (c) { return c.classList.contains('reveal'); });
      var i = sibs.indexOf(el); if (i > 0) el.style.transitionDelay = Math.min(i, 5) * 90 + 'ms';
    });
  }

  function init() {
    stagger(); counters(); timeline();
    if (!RM) splitWords(document.querySelector('.hero__title'));
    $$('.shot img, .hero__photo img').forEach(function (i) { i.setAttribute('data-px', ''); });
  }
  window.__fx = init; init();

  /* phím tắt 1-5 */
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) return;
    if (document.querySelector('.lb.open')) return;
    var ids = ['work', 'about', 'experience', 'kind', 'contact'], i = '12345'.indexOf(e.key);
    if (i < 0) return;
    var el = document.getElementById(ids[i]);
    if (el) { window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - 12), behavior: RM ? 'auto' : 'smooth' }); }
    else if (document.body.getAttribute('data-page') === 'case') location.href = './#' + ids[i];
  });

  /* nghiêng 3D nhẹ + con trỏ */
  if (FINE && !RM) {
    var cur = document.createElement('div'); cur.className = 'cursor'; document.body.appendChild(cur);
    var cx = -100, cy = -100, tx = -100, ty = -100;
    (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%)'; requestAnimationFrame(loop); })();
    document.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY; cur.classList.add('on');
      var big = e.target.closest && e.target.closest('.card, .pcard, .clink, .xp li, .gallery__grid img');
      cur.classList.toggle('big', !!big);
      var card = e.target.closest && e.target.closest('.card, .pcard');
      if (card) { var r = card.getBoundingClientRect(); var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; card.style.setProperty('--ry', (x * 5).toFixed(2) + 'deg'); card.style.setProperty('--rx', (-y * 5).toFixed(2) + 'deg'); }
    }, { passive: true });
    document.addEventListener('pointerout', function (e) { var c = e.target.closest && e.target.closest('.card, .pcard'); if (c) { c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); } });
    document.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
  }

  /* parallax nhẹ */
  if (!RM) {
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        tick = false;
        $$('[data-px]').forEach(function (img) { var r = img.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; var d = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; img.style.transform = 'translateY(' + (d * -22).toFixed(1) + 'px) scale(1.08)'; });
      });
    }, { passive: true });
  }

  /* lightbox cho gallery trang case */
  var lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<button class="lb__x" aria-label="Close">×</button><button class="lb__p" aria-label="Previous">‹</button><img alt=""><button class="lb__n" aria-label="Next">›</button><span class="lb__c"></span>';
  document.body.appendChild(lb);
  var li = lb.querySelector('img'), cnt = lb.querySelector('.lb__c'), set = [], at = 0;
  function show() { li.src = set[at].currentSrc || set[at].src; cnt.textContent = (at + 1) + ' / ' + set.length; }
  function open(list, i) { set = list; at = i; show(); lb.classList.add('open'); document.documentElement.style.overflow = 'hidden'; }
  function close() { lb.classList.remove('open'); document.documentElement.style.overflow = ''; }
  function go(d) { at = (at + d + set.length) % set.length; show(); }
  document.addEventListener('click', function (e) {
    var im = e.target.closest && e.target.closest('.gallery__grid img, .shot img');
    if (im) { var g = im.closest('.gallery__grid'); var list = g ? $$('img', g) : [im]; open(list, list.indexOf(im)); return; }
    if (e.target.closest('.lb__x') || e.target === lb) close();
    else if (e.target.closest('.lb__p')) go(-1); else if (e.target.closest('.lb__n')) go(1);
  });
  document.addEventListener('keydown', function (e) { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
  var sx = 0; lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); });

  /* chuyển trang mượt */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (u.origin !== location.origin || u.pathname === location.pathname || /\.(pdf|jpg|png)$/i.test(u.pathname) || RM) return;
    e.preventDefault(); document.body.classList.add('leaving'); setTimeout(function () { location.href = a.href; }, 230);
  });
  window.addEventListener('pageshow', function () { document.body.classList.remove('leaving'); });
})();
