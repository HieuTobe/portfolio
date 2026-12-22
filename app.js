/* Dựng giao diện từ content.js. Không cần sửa file này để đổi nội dung. */
(function () {
  var S = window.SITE;
  var lang = 'en';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function t(x) { return x == null ? '' : (typeof x === 'string' ? x : (x[lang] != null ? x[lang] : x.en || '')); }
  function rich(x) { return esc(t(x)).replace(/\*([^*]+)\*/g, '<em>$1</em>'); }
  function img(src, alt, color, label, logo) {
    var ph = logo
      ? '<div class="ph ph--logo"><img src="' + esc(root + logo) + '" alt="' + esc(label || '') + '"></div>'
      : '<div class="ph" style="background:' + esc(color || '#2a2620') + '"><span>' + esc(label || '') + '</span><small>' + esc(t(S.ui.imagePending)) + '</small></div>';
    if (!src) return ph;
    return '<img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy" onerror="this.parentNode.innerHTML=this.nextElementSibling.innerHTML">' +
      '<template>' + ph + '</template>';
  }
  function $(id) { return document.getElementById(id); }
  function set(id, html) { var el = $(id); if (el) el.innerHTML = html; }
  var root = document.body.getAttribute('data-root') || '';
  var isHome = document.body.getAttribute('data-page') !== 'case';
  var home = isHome ? '' : root + './';

  /* ---------- Phần dùng chung ---------- */
  function renderChrome() {
    set('nav', [
      '<a href="' + (isHome ? '#top' : root + './') + '" class="nav__name">' + esc(S.name) + ' <span>(' + esc(S.nickname) + ')</span></a>',
      '<nav class="nav__links">',
      '<a href="' + home + '#work">' + esc(t(S.ui.work)) + '</a>',
      '<a href="' + home + '#about">' + esc(t(S.ui.about)) + '</a>',
      '<a href="' + home + '#experience">' + esc(t(S.ui.experience)) + '</a>',
      '<a href="' + home + '#contact">' + esc(t(S.ui.contact)) + '</a>',
      '</nav>',
      '<div class="nav__actions">',
      '<button class="burger" id="burger" aria-label="' + esc(t(S.ui.menu)) + '" aria-expanded="false"><span></span><span></span></button>',
      '<button class="lang" id="langToggle" aria-label="Switch language"><span class="' + (lang === 'en' ? 'on' : '') + '">EN</span> / <span class="' + (lang === 'vi' ? 'on' : '') + '">VI</span></button>',
      '<a class="btn btn--small" href="' + root + esc(S.cv) + '" target="_blank" rel="noopener">' + esc(t(S.ui.downloadCv)) + '</a>',
      '</div>'
    ].join(''));
    renderSide();
    $('langToggle').onclick = function () { setLang(lang === 'vi' ? 'en' : 'vi'); };
    var navEl = $('nav'), burger = $('burger');
    if (isHome) document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
      var id = a.getAttribute('href').slice(1);
      var el = id === 'top' ? document.body : document.getElementById(id); if (!el) return;
      e.preventDefault(); navEl.classList.remove('open'); burger.setAttribute('aria-expanded', false);
      var y = id === 'top' ? 0 : el.getBoundingClientRect().top + window.pageYOffset - navEl.offsetHeight - 12;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      if (history.replaceState) history.replaceState(null, '', id === 'top' ? location.pathname : '#' + id);
    });
    burger.onclick = function () { var o = navEl.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
    navEl.querySelectorAll('.nav__links a').forEach(function (a) { a.addEventListener('click', function () { navEl.classList.remove('open'); burger.setAttribute('aria-expanded', false); }); });
    set('footer', '<span>© ' + new Date().getFullYear() + ' ' + esc(S.name) + ' (' + esc(S.nickname) + ')</span><span>' + esc(t(S.ui.footer)) + '</span>');
  }

  function contactHTML() {
    var links = S.socials.map(function (s) { return { l: s.label, u: s.url }; }).concat([{ l: t(S.ui.downloadCv), u: root + S.cv }]);
    return '<div class="contact__grid"><div class="contact__main"><p class="eyebrow">' + esc(t(S.contact.eyebrow)) + '</p>' +
      '<h2 class="contact__title">' + rich(S.contact.title) + '</h2>' +
      '<a class="contact__mail" href="mailto:' + esc(S.email) + '">' + esc(S.email) + '</a>' +
      '<a class="contact__phone" href="tel:' + esc(S.phoneLink) + '">' + esc(S.phone) + '</a></div>' +
      '<div class="contact__side">' + links.map(function (k, i) {
        return '<a class="clink" href="' + esc(k.u) + '" target="_blank" rel="noopener"><span class="clink__n">0' + (i + 1) + '</span><span class="clink__l">' + esc(k.l) + '</span><span class="clink__a">↗</span></a>';
      }).join('') + '</div><span class="contact__star" aria-hidden="true">✦</span></div>';
  }

  function cardHTML(w, i) {
    return '<a class="card' + (w.noImage ? ' card--text' : '') + '" href="' + root + 'case.html#' + esc(w.id) + '">' +
      '<span class="card__no">' + (i < 9 ? '0' : '') + (i + 1) + ' · ' + esc(w.company) + '</span>' +
      (w.noImage ? '' : '<div class="card__img">' + img(w.cover ? root + w.cover : '', t(w.title), w.color, w.company, w.logo) + '</div>') +
      '<div class="card__meta">' + w.tags.map(function (g) { return '<span class="tag">' + esc(g) + '</span>'; }).join('') + '</div>' +
      '<h3>' + esc(t(w.title)) + '</h3><p>' + esc(t(w.summary)) + '</p>' +
      '<span class="card__more">' + esc(t(S.ui.readCase)) + '</span></a>';
  }

  function byId(id) { for (var i = 0; i < S.work.length; i++) if (S.work[i].id === id) return S.work[i]; return null; }
  function workGroupsHTML() {
    var G = S.workGroups, n = 0;
    var blocks = G.featured.map(function (c) {
      var logos = c.mark ? '<span class="cblock__mark" aria-hidden="true">' + esc(c.mark) + '</span>' : (c.logos || [{ src: c.logo, h: c.logoH }]).map(function (l) { return '<img src="' + esc(root + l.src) + '" alt="" style="--h:' + (l.h || 40) + 'px">'; }).join('');
      var groups = c.groups.map(function (g) {
        var items = g.items.map(byId).filter(Boolean);
        return '<div class="cgroup"><p class="cgroup__label">' + esc(t(g.label)) + '<span>' + items.length + '</span></p>' +
          '<div class="grid' + (c.lead ? '' : ' grid--sm') + (items.length === 1 ? ' grid--one' : '') + '">' + items.map(function (w) { return cardHTML(w, n++); }).join('') + '</div></div>';
      }).join('');
      return '<article class="cblock' + (c.lead ? ' cblock--lead' : '') + '">' +
        '<header class="cblock__head"><div class="cblock__logos">' + logos + '</div>' +
        '<div class="cblock__info"><h3>' + esc(c.company) + '</h3><p class="cblock__role">' + esc(t(c.role)) + ' · ' + esc(t(c.date)) + '</p>' +
        '<p class="cblock__intro">' + esc(t(c.intro)) + '</p></div></header>' + groups + '</article>';
    }).join('');
    var past = '<div class="past"><p class="cgroup__label past__title">' + esc(t(G.pastTitle)) + '</p><div class="past__grid">' +
      G.past.map(function (p) {
        var w = byId(p.id); if (!w) return '';
        return '<a class="pcard" href="' + root + 'case.html#' + esc(w.id) + '">' +
          '<div class="pcard__img">' + img(w.cover ? root + w.cover : '', t(w.title), w.color, w.company) + '</div>' +
          '<div class="pcard__body"><div class="pcard__top">' + (w.logo ? '<img class="pcard__logo" src="' + esc(root + w.logo) + '" alt="' + esc(w.company) + '">' : '') +
          '<span class="pcard__date">' + esc(t(p.date)) + '</span></div>' +
          '<h4>' + esc(w.company) + '</h4><p class="pcard__role">' + esc(t(p.role)) + '</p>' +
          '<p class="pcard__sum">' + esc(t(w.summary)) + '</p><span class="pcard__more">' + esc(t(S.ui.readCase)) + '</span></div></a>';
      }).join('') + '</div></div>';
    return blocks + past;
  }

  /* ---------- Thanh bên (desktop) ---------- */
  var ICONS = {
    work: '<path d="M3 7h18v12H3zM9 7V5h6v2"/>', about: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>',
    experience: '<path d="M4 6h16M4 12h16M4 18h10"/>', kind: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/>',
    contact: '<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>', link: '<path d="M8 16L16 8M9 8h7v7"/>'
  };
  function ic(k) { return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[k] + '</svg>'; }
  function hcmcTime() { try { return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date()); } catch (e) { return ''; } }
  function renderSide() {
    var el = $('side');
    if (!el) { el = document.createElement('aside'); el.id = 'side'; el.className = 'side'; document.body.insertBefore(el, document.body.firstChild); }
    var items = [['work', S.ui.work], ['about', S.ui.about], ['experience', S.ui.experience], ['kind', S.kindTitle], ['contact', S.ui.contact]];
    el.innerHTML = '<a class="side__brand" href="' + (isHome ? '#top' : root + './') + '"><span class="side__mark">H</span><span><strong>' + esc(S.name) + '</strong><small>' + esc(t(S.hero.eyebrow).split(' · ')[0]) + '</small></span></a>' +
      '<nav class="side__nav" aria-label="' + esc(t(S.ui.explore)) + '"><p class="side__g">' + esc(t(S.ui.explore)) + '</p>' +
      items.map(function (it, i) { return '<a href="' + home + '#' + it[0] + '" data-id="' + it[0] + '">' + ic(it[0]) + '<span>' + esc(t(it[1])) + '</span><kbd>' + (i + 1) + '</kbd></a>'; }).join('') +
      '<p class="side__g">' + esc(t(S.ui.connect)) + '</p>' +
      S.socials.map(function (s) { return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener"><span class="side__dot"></span><span>' + esc(s.label) + '</span><kbd>↗</kbd></a>'; }).join('') +
      '<a href="' + root + esc(S.cv) + '" target="_blank" rel="noopener"><span class="side__dot"></span><span>' + esc(t(S.ui.downloadCv)) + '</span><kbd>↗</kbd></a></nav>' +
      '<div class="side__foot"><p class="side__time"><i></i>' + esc(t(S.ui.localCity)) + ' · <b data-clock>' + hcmcTime() + '</b></p>' +
      '<button class="side__lang" id="sideLang" aria-label="Switch language"><span class="' + (lang === 'en' ? 'on' : '') + '">EN</span><span class="' + (lang === 'vi' ? 'on' : '') + '">VI</span></button>' +
      '<p class="side__hint">' + esc(t(S.ui.jumpHint)) + '</p></div>';
    $('sideLang').onclick = function () { setLang(lang === 'vi' ? 'en' : 'vi'); };
  }
  setInterval(function () { document.querySelectorAll('[data-clock]').forEach(function (e) { e.textContent = hcmcTime(); }); }, 30000);

  /* ---------- Trang chủ ---------- */
  function renderHome() {
    var h = S.hero;
    var hr = new Date().getHours(), greet = hr < 12 ? S.ui.greetMorning : (hr < 18 ? S.ui.greetAfternoon : S.ui.greetEvening);
    set('hero', '<div class="hero__text"><p class="hero__chip"><i></i>' + esc(t(S.ui.localCity)) + ' · <b data-clock>' + hcmcTime() + '</b></p><p class="hero__greet">' + esc(t(greet)) + '</p><p class="eyebrow">' + esc(t(h.eyebrow)) + '</p>' +
      '<h1 class="hero__title">' + rich(h.title) + '</h1>' +
      '<p class="hero__sub">' + esc(t(h.sub)) + '</p>' +
      '<div class="hero__cta"><a class="btn" href="#contact">' + esc(t(h.ctaPrimary)) + '</a>' +
      '<a class="btn btn--ghost" href="#work">' + esc(t(h.ctaSecondary)) + '</a></div></div>' +
      '<figure class="hero__photo">' + img(S.portrait, S.name, '#d8d2c6', S.name) + '</figure>');
    set('quick', (S.quick || []).map(function (q, i) { return '<a class="qcard" href="#' + q.id + '"><span class="qcard__n">0' + (i + 1) + '</span><strong>' + esc(t(q.n)) + '</strong><p>' + esc(t(q.text)) + '</p><span class="qcard__cta">' + esc(t(q.cta)) + ' →</span></a>'; }).join(''));
    set('stats', S.stats.map(function (s) {
      return '<div><strong>' + esc(s.value) + '</strong><span>' + esc(t(s.label)) + '</span></div>';
    }).join(''));
    set('workHead', '<h2>' + esc(t(S.ui.work)) + '</h2>');
    set('workGrid', S.workGroups ? workGroupsHTML() : S.work.map(cardHTML).join(''));
    var wg = $('workGrid'); if (wg && S.workGroups) wg.className = 'wgroups';
    set('brandsLabel', esc(t(S.brandsLabel)));
    var row = '<div class="marquee__row">' + S.brands.map(function (b) { return b.logo ? '<span class="logo"><img src="' + esc(root + b.logo) + '" alt="' + esc(b.name) + '" style="--h:' + (b.h || 40) + 'px"></span>' : '<span class="logo logo--text">' + esc(b.name) + '</span>'; }).join('') + '</div>';
    set('brandsTrack', row + row.replace('class="marquee__row"', 'class="marquee__row" aria-hidden="true"'));
    set('servicesHead', '<h2>' + esc(t(S.servicesTitle)) + '</h2>');
    set('services', S.services.map(function (s, i) {
      return '<div class="service"><span class="service__n">' + 'ABCDEFG'[i] + '</span><h3>' + esc(t(s.title)) + '</h3><p>' + esc(t(s.text)) + '</p></div>';
    }).join(''));
    set('aboutHead', '<h2>' + esc(t(S.aboutTitle)) + '</h2>');
    set('aboutBody', S.about.map(function (p, i) {
      return '<p' + (i === 0 ? ' class="lead"' : '') + '>' + esc(t(p)) + '</p>';
    }).join('') + (S.aboutPhotos.length ? '<div class="about__photos">' + S.aboutPhotos.map(function (p) { return '<div>' + img(p, '', '#d8d2c6', '') + '</div>'; }).join('') + '</div>' : ''));
    set('aboutRun', S.runPhotos ? '<div class="run__grid">' + S.runPhotos.map(function (p, i) { return '<figure class="run__f run__f--' + i + '">' + img(p.src, t(p.cap), '#d8d2c6', '') + '<figcaption>' + esc(t(p.cap)) + '</figcaption></figure>'; }).join('') + '</div><p class="run__t">' + esc(t(S.runTitle)) + ' <small>' + esc(t(S.runCredit)) + '</small></p>' : '');
    set('expHead', '<h2>' + esc(t(S.experienceTitle)) + '</h2>');
    set('xp', S.experience.map(function (x) {
      return '<li><span class="xp__co">' + esc(x.company) + '</span><span class="xp__role">' + esc(x.role) + '</span><span class="xp__date">' + esc(t(x.date)) + '</span><p>' + esc(t(x.text)) + '</p></li>';
    }).join(''));
    set('edu', S.education.map(function (e) {
      return '<div><p class="eyebrow">' + esc(t(e.label)) + '</p><h3>' + esc(t(e.title)) + '</h3><p>' + esc(t(e.text)) + '</p></div>';
    }).join(''));
    if (S.kind && S.kind.length) {
      set('kindHead', '<h2>' + esc(t(S.kindTitle)) + '</h2><p class="kind__note">' + esc(t(S.kindNote)) + '</p>');
      set('kindGrid', S.kind.map(function (k) {
        var ini = k.name.replace(/\(.*?\)/g, '').trim().split(/\s+/); ini = (ini[0][0] + ini[ini.length - 1][0]).toUpperCase();
        var tr = k.lang !== lang;
        return '<figure class="kq"><span class="kq__mark" aria-hidden="true">“</span><blockquote>' + esc(k.quote[lang]) + '</blockquote>' +
          (tr ? '<details class="kq__orig"><summary>' + esc(S.ui.translated[k.lang === 'vi' ? 'en' : 'vi']) + ' · ' + esc(t(S.ui.original)) + '</summary><p lang="' + k.lang + '">' + esc(k.quote[k.lang]) + '</p></details>' : '') +
          '<figcaption><span class="kq__ini">' + esc(ini) + '</span><span><b>' + esc(k.name) + '</b><small>' + esc(t(k.role)) + '</small><small class="kq__rel">' + esc(t(k.relation)) + '</small></span></figcaption></figure>';
      }).join(''));
    }
    set('contact', contactHTML());
  }

  /* ---------- Trang case study ---------- */
  function renderCase() {
    var id = new URLSearchParams(location.search).get('p') || location.hash.slice(1);
    var idx = 0;
    S.work.forEach(function (w, i) { if (w.id === id) idx = i; });
    var w = S.work[idx], nx = S.work[(idx + 1) % S.work.length];
    document.title = t(w.title) + ' · ' + S.name + ' (' + S.nickname + ')';
    var f = w.facts;
    function has(x) { return !!x && t(x).trim() !== ''; }
    function li(p) { return '<li>' + (p.b ? '<strong>' + esc(t(p.b)) + ':</strong> ' : '') + esc(t(p)) + '</li>'; }
    function list(arr, tag) { arr = (arr || []).filter(has); return arr.length ? '<' + tag + '>' + arr.map(li).join('') + '</' + tag + '>' : ''; }
    function chapter(label, body) {
      if (!body) return '';
      return '<section class="chapter"><h2>' + esc(t(label)) + '</h2><div class="body">' + body + '</div></section>';
    }
    function tbl(x) { return '<div class="dt"><h3>' + esc(t(x.title)) + '</h3><div class="dt__w"><table><thead><tr>' + x.cols.map(function (c) { return '<th>' + esc(t(c)) + '</th>'; }).join('') + '</tr></thead><tbody>' + x.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(typeof c === 'object' ? t(c) : c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' + (x.note ? '<p class="dt__note">' + esc(t(x.note)) + '</p>' : '') + '</div>'; }
    function fgrid(a) { return a && a.length ? '<div class="fgrid">' + a.map(function (x) { return '<div class="fcard"><h3>' + esc(t(x.label)) + '</h3>' + (x.items ? '<ul>' + x.items.map(function (i) { return '<li>' + esc(t(i)) + '</li>'; }).join('') + '</ul>' : '<p>' + esc(t(x.text)) + '</p>') + '</div>'; }).join('') + '</div>' : ''; }
    function ktiles(a) { return a && a.length ? '<div class="ktiles">' + a.map(function (k) { return '<div><strong>' + esc(k.v) + '</strong><span>' + esc(t(k.l)) + '</span></div>'; }).join('') + '</div>' : ''; }
    function flowHTML(x) { return '<section class="flowsec' + (x.wide ? ' flow--wide' : '') + '"><h2>' + esc(t(S.ui.flow)) + '</h2>' + (x.lead ? '<p class="flow__lead">' + esc(t(x.lead)) + '</p>' : '') + '<ol class="flow__list">' + x.steps.map(function (s, i) { return '<li class="flow__step' + (s.img ? '' : ' flow__step--text') + '">' + (s.img ? '<div class="flow__img">' + img(s.img, t(s.title), w.color, '') + '</div>' : '') + '<div class="flow__txt"><span class="flow__no">' + (i < 9 ? '0' : '') + (i + 1) + '</span><h3>' + esc(t(s.title)) + '</h3><p>' + esc(t(s.text)) + '</p></div></li>'; }).join('') + '</ol></section>'; }
    function ul(arr) { return arr && arr.length ? '<ul>' + arr.map(function (i) { return '<li>' + esc(t(i)) + '</li>'; }).join('') + '</ul>' : ''; }
    function tiles(arr) { return '<div class="stiles">' + arr.map(function (k) { return '<div><strong>' + esc(k.v) + '</strong><span>' + esc(t(k.l)) + '</span></div>'; }).join('') + '</div>'; }
    function bars(rows) { return '<div class="sbars">' + rows.map(function (r) { return '<div class="sbar"><span class="sbar__l">' + esc(t(r.l)) + '</span><span class="sbar__t"><i style="width:' + r.v + '%"></i></span><b>' + r.v + '%</b></div>'; }).join('') + '</div>'; }
    function blockHTML(b) {
      var n = (b.items || []).length;
      if (b.t === 'cards') return '<div class="scards scards--' + (b.cols || 3) + '">' + b.items.map(function (c) { return '<article class="scard">' + (c.k ? '<small>' + esc(t(c.k)) + '</small>' : '') + '<h3>' + esc(t(c.h)) + '</h3><p>' + esc(t(c.p)) + '</p></article>'; }).join('') + '</div>';
      if (b.t === 'steps') return '<ol class="ssteps">' + b.items.map(function (c, i) { return '<li class="sstep"><span class="sstep__n">' + (i + 1) + '</span><h3>' + esc(t(c.h)) + '</h3><p>' + esc(t(c.p)) + '</p>' + ul(c.ul) + '</li>'; }).join('') + '</ol>';
      if (b.t === 'media') return '<figure class="smedia"><div class="smedia__g smedia__g--' + b.imgs.length + '">' + b.imgs.map(function (g) { return '<div>' + img(g, t(b.cap), w.color, '') + '</div>'; }).join('') + '</div><figcaption>' + esc(t(b.cap)) + '</figcaption></figure>';
      if (b.t === 'split') return '<div class="ssplit' + (b.reverse ? ' ssplit--r' : '') + '"><figure class="ssplit__img"><div>' + img(b.img, t(b.cap), w.color, '') + '</div><figcaption>' + esc(t(b.cap)) + '</figcaption></figure><div class="ssplit__body">' + b.body.map(function (x) { return '<div class="sblock">' + (x.h ? '<h3>' + esc(t(x.h)) + '</h3>' : '') + (x.p ? '<p>' + esc(t(x.p)) + '</p>' : '') + (x.tiles ? tiles(x.tiles) : '') + ul(x.ul) + '</div>'; }).join('') + '</div></div>';
      if (b.t === 'bars') return '<div class="sbox"><h3>' + esc(t(b.title)) + '</h3>' + bars(b.items) + (b.note ? '<p class="snote">' + esc(t(b.note)) + '</p>' : '') + '</div>';
      if (b.t === 'twobars') return '<div class="stwo">' + b.items.map(function (x) { return '<div class="sbox"><h3>' + esc(t(x.title)) + '</h3>' + bars(x.rows) + (x.note ? '<p class="snote">' + esc(t(x.note)) + '</p>' : '') + '</div>'; }).join('') + '</div>';
      if (b.t === 'tiles') return tiles(b.items);
      if (b.t === 'note') return '<p class="snotebox">' + esc(t(b.text)) + '</p>';
      if (b.t === 'game') return '<div class="sgames">' + b.items.map(function (g) { return '<article class="sgame"><small>' + esc(t(g.k)) + '</small><h3>' + esc(t(g.h)) + '</h3><ol>' + g.steps.map(function (s) { return '<li>' + esc(t(s)) + '</li>'; }).join('') + '</ol></article>'; }).join('') + '</div>';
      if (b.t === 'offer') return '<div class="soffers">' + b.items.map(function (o) { return '<article class="soffer"><small>' + esc(t(o.k)) + '</small><h3>' + esc(t(o.h)) + '</h3><dl>' + o.rows.map(function (r) { return '<div><dt>' + esc(t(r.l)) + '</dt><dd>' + esc(t(r.v)) + '</dd></div>'; }).join('') + '</dl>' + ul(o.rules).replace('<ul>', '<ul class="srules">') + '</article>'; }).join('') + '</div>';
      if (b.t === 'phases') return '<div class="sphases">' + b.items.map(function (p) { return '<article class="sphase"><h3>' + esc(t(p.k)) + '</h3>' + ul(p.ul) + '<p class="sphase__m"><b>' + esc(t(S.ui.measure || { en: 'Measure', vi: 'Chỉ số đo' })) + '</b>' + esc(t(p.m)) + '</p></article>'; }).join('') + '</div>';
      return '';
    }
    function storyHTML(arr) { return arr.map(function (s) { return '<section class="story" id="s-' + esc(s.id) + '"><h2>' + esc(t(s.label)) + '</h2>' + (s.lead ? '<p class="story__lead">' + esc(t(s.lead)) + '</p>' : '') + s.blocks.map(blockHTML).join('') + '</section>'; }).join(''); }
    set('case', [
      '<section class="case-hero"><a class="back" href="./#work">' + esc(t(S.ui.allWork)) + '</a>',
      '<p class="eyebrow">' + esc(w.company) + ' · ' + esc(w.tags.join(' · ')) + '</p>',
      '<h1>' + rich(w.headline) + '</h1><p class="hero__sub">' + esc(t(w.intro)) + '</p></section>',
      '<dl class="facts">',
      [['role', S.ui.role], ['audience', S.ui.audience], ['tools', S.ui.tools], ['year', S.ui.year]].filter(function (k) { return has(f[k[0]]); }).map(function (k) {
        return '<div><dt>' + esc(t(k[1])) + '</dt><dd>' + esc(t(f[k[0]])) + '</dd></div>'; }).join('') + '</dl>',
      w.status ? '<aside class="statusnote"><b>' + esc(t(w.status.label)) + '</b><p>' + esc(t(w.status.text)) + '</p></aside>' : '',
      w.noImage ? '' : '<div class="shot">' + img(w.hero, t(w.title), w.color, w.company, w.logo) + '</div>',
      w.fields ? chapter(S.ui.overview, fgrid(w.fields)) : '',
      w.kpis ? chapter(S.ui.results, ktiles(w.kpis) + (w.tables || []).map(tbl).join('')) : '',
      w.lessons ? chapter(S.ui.lessons, list(w.lessons, 'ul')) : '',
      chapter(S.ui.problem, has(w.problem) ? '<p>' + esc(t(w.problem)) + '</p>' : ''),
      chapter(S.ui.solution, (has(w.solution) ? '<p>' + esc(t(w.solution)) + '</p>' : '') + list(w.points, 'ul')),
      w.flow ? flowHTML(w.flow) : '',
      w.story ? storyHTML(w.story) : '',
      chapter(S.ui.how, (has(w.how) ? '<p>' + esc(t(w.how)) + '</p>' : '') + list(w.steps, 'ol')),
      chapter(S.ui.impact, (has(w.impact) ? '<p class="impact">' + esc(t(w.impact)) + '</p>' : '') + list(w.impactPoints, 'ul')),
      chapter(w.steps ? S.ui.learnedAlt : S.ui.learned, has(w.learned) ? '<p>' + esc(t(w.learned)) + '</p>' : ''),
      (w.sections || []).map(function (s) { return '<section class="gallery"><h2>' + esc(t(s.label)) + '</h2><p class="gallery__txt">' + esc(t(s.text)) + '</p><div class="gallery__grid">' + s.images.map(function (g) { return '<div>' + img(g, '', w.color, '') + '</div>'; }).join('') + '</div></section>'; }).join(''),
      w.gallery.length ? '<section class="gallery"><h2>' + esc(t(S.ui.gallery)) + '</h2><div class="gallery__grid">' + w.gallery.map(function (g) { return '<div>' + img(g, '', w.color, '') + '</div>'; }).join('') + '</div></section>' : '',
      '<div class="next"><span class="eyebrow">' + esc(t(S.ui.nextProject)) + '</span><a href="case.html#' + esc(nx.id) + '">' + esc(t(nx.title)) + ' →</a></div>',
      '<section class="contact" id="contact">' + contactHTML() + '</section>'
    ].join(''));
  }

  /* ---------- Ngôn ngữ, hiệu ứng ---------- */
  function setLang(l) {
    lang = l === 'vi' ? 'vi' : 'en';
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch (e) {}
    renderChrome();
    if (document.body.getAttribute('data-page') === 'case') renderCase(); else renderHome();
    reveal();
    if (window.__fx) window.__fx();
  }

  var io = null;
  function reveal() {
    var els = document.querySelectorAll('.card, .qcard, .service, .xp li, .edu > div, .chapter, .flow__step, .stats, .facts, .shot, .about__body p, .hero__text, .hero__photo, .section__head, .contact');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach(function (e) { e.classList.add('reveal'); io.observe(e); });
  }

  var start = new URLSearchParams(location.search).get('lang');
  if (!start) { try { start = localStorage.getItem('lang'); } catch (e) {} }
  setLang(start || 'en');
  if (isHome && location.hash.length > 1) {
    var jump = function () { var el = document.getElementById(location.hash.slice(1)); var n = $('nav'); if (el) window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - (n ? n.offsetHeight : 0) - 12), behavior: 'auto' }); };
    requestAnimationFrame(jump); setTimeout(jump, 300); setTimeout(jump, 900); window.addEventListener('load', function () { jump(); setTimeout(jump, 300); });
  }

  window.addEventListener('hashchange', function () { if (document.body.getAttribute('data-page') === 'case') { setLang(lang); window.scrollTo(0, 0); } });
  var nav = $('nav');
  var topBtn = document.createElement('button');
  topBtn.className = 'totop'; topBtn.innerHTML = '↑'; topBtn.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
  document.body.appendChild(topBtn);
  var bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('scrolled', y > 10);
    topBtn.classList.toggle('show', y > 900);
    topBtn.setAttribute('aria-label', t(S.ui.backTop));
    bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    if (document.body.getAttribute('data-page') === 'home') {
      var cur = '';
      ['work', 'about', 'experience', 'kind', 'contact'].forEach(function (id) { var el = $(id); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id; });
      document.querySelectorAll('.side [data-id]').forEach(function (x) { x.classList.toggle('active', x.getAttribute('data-id') === cur); });
      nav.querySelectorAll('.nav__links a').forEach(function (a) { a.classList.toggle('active', !!cur && a.getAttribute('href').indexOf('#' + cur) > -1); });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
