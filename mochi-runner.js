/*!
 * mochi.js — bé Mochi trong thanh menu trái (dựa trên mochi-runner.js, thêm hành vi tương tác).
 * Không gọi mạng, không lưu dữ liệu. Ảnh nhân vật: assets/mochi-sprite.webp (34 khung: chạy, nhảy, đứng, ngủ, vẫy tay, bắt, chóng mặt, dỗi, giật mình, huy chương).
 * Tuỳ chọn trên thẻ script: data-target="#side" data-size="80" data-speed="38"
 */
(function () {
  "use strict";
  if (window.__mochiRunner) return; window.__mochiRunner = true;
  var FRAMES = 34, FW = 136, FH = 213, FPS = 14, RUN = 12;
  var F = { run: 0, jump: 12, idle: 17, blink: 18, sleep: 19, wave: 21, wavn: 4, catch: 25, dizzy: 28, sulk: 30, startle: 31, medal: 32 };
  function jumpFrame(u) { return F.jump + (u < .18 ? 0 : u < .4 ? 1 : u < .6 ? 2 : u < .82 ? 3 : 4); }
  var me = document.currentScript || document.querySelector('script[src*="mochi"]');
  function opt(k, d) { var v = me && me.getAttribute("data-" + k); return v == null || v === "" ? d : v; }
  var SIZE = +opt("size", 72), SPEED = +opt("speed", 38), TARGET = opt("target", "");
  var SPRITE = (me && me.src ? me.src.replace(/[^\/]*(\?.*)?$/, "") : "") + "assets/mochi-sprite.webp";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches;

  /* ---------- Lời thoại song ngữ ---------- */
  var SAY = {
    hello: { en: ["Hi! I'm Mochi", "Hello there!"], vi: ["Chào bạn, Mochi đây!", "Xin chào!"] },
    click: { en: ["Hi there!", "Want to see the CV?", "Let's go!", "Hello, I'm Mochi!", "Have a great day!"], vi: ["Xin chào!", "Xem CV nhé!", "Đi thôi nào!", "Mochi đây!", "Chúc một ngày vui!"] },
    hover: { en: ["Hehe", "Hmm?", "Hi!"], vi: ["Hihi", "Hử?", "Chào!"] },
    caught: { en: ["Got it!", "Caught it!", "Gotcha!"], vi: ["Bắt được rồi!", "Tóm được!", "Được rồi!"] },
    fast: { en: ["Wheee!", "Slow down!"], vi: ["Vèo vèo!", "Từ từ nào!"] },
    sleep: { en: ["Zzz…"], vi: ["Zzz…"] },
    wake: { en: ["Oh! You're back"], vi: ["Ồ! Bạn quay lại rồi"] },
    work: { en: ["Fresh projects here!"], vi: ["Các dự án đây!"] },
    about: { en: ["Meet Hiếu!"], vi: ["Làm quen với Hiếu nhé!"] },
    experience: { en: ["A few years of work"], vi: ["Hành trình làm việc"] },
    kind: { en: ["Kind words ♥"], vi: ["Lời nhắn dễ thương ♥"] },
    contact: { en: ["Say hi to Hiếu!"], vi: ["Nhắn Hiếu nhé!"] },
    cv: { en: ["Grab the CV!", "CV is right here!"], vi: ["Tải CV nhé!", "CV ở đây nè!"] },
    linkedin: { en: ["Let's connect!"], vi: ["Kết nối nhé!"] },
    instagram: { en: ["Follow along!"], vi: ["Theo dõi nhé!"] },
    dizzy: { en: ["So dizzy…", "Whoa, stop!"], vi: ["Chóng mặt quá…", "Ối, dừng lại!"] },
    sulk: { en: ["Hmph! I'm sulking."], vi: ["Hứ! Mochi dỗi rồi."] },
    drop: { en: ["Whoa!", "Wheee!"], vi: ["Oái!", "Wow!"] },
    land: { en: ["Phew, landed!", "Ta-da!"], vi: ["Hạ cánh!", "Tada!"] },
    bye: { en: ["Thanks for visiting!", "See you!"], vi: ["Cảm ơn bạn đã ghé!", "Hẹn gặp lại!"] },
    top: { en: ["Welcome back up!"], vi: ["Về đầu trang rồi!"] },
    finish: { en: ["Finish! Thanks!"], vi: ["Về đích! Cảm ơn nhé!"] },
    party: { en: ["Party time!"], vi: ["Ăn mừng thôi!"] },
    morning: { en: ["Good morning!"], vi: ["Chào buổi sáng!"] },
    afternoon: { en: ["Good afternoon!"], vi: ["Chào buổi chiều!"] },
    evening: { en: ["Good evening!"], vi: ["Chào buổi tối!"] },
    night: { en: ["Late night? Take care!"], vi: ["Khuya rồi, nghỉ sớm nhé!"] }
  };
  function hcmcHour() { try { return +new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: "Asia/Ho_Chi_Minh" }).format(new Date()) % 24; } catch (e) { return new Date().getHours(); } }
  function timeKey() { var h = hcmcHour(); return h >= 5 && h < 11 ? "morning" : h >= 11 && h < 17 ? "afternoon" : h >= 17 && h < 22 ? "evening" : "night"; }
  var MOOD = { work: 1, about: 0.75, experience: 1, kind: 0.6, contact: 1.3 };
  function L() { return document.documentElement.lang === "vi" ? "vi" : "en"; }
  function pick(k) { var a = SAY[k][L()]; return a[Math.floor(Math.random() * a.length)]; }

  /* ---------- Tìm thanh menu và khoảng trống ---------- */
  function findSidebar() {
    if (TARGET) return document.querySelector(TARGET);
    var vh = innerHeight, best = null, bestScore = 0;
    var cands = document.querySelectorAll("aside, nav, header, [class*='side'], [id*='side']");
    for (var i = 0; i < cands.length; i++) {
      var r = cands[i].getBoundingClientRect();
      if (r.left > 40 || r.width < 160 || r.width > 420 || r.height < vh * 0.6) continue;
      var s = r.height - r.width * 0.2 + (cands[i].tagName === "ASIDE" ? 200 : 0);
      if (s > bestScore) { bestScore = s; best = cands[i]; }
    }
    return best;
  }
  function autoFloor(sb, r) {
    var els = sb.querySelectorAll("*"), boxes = [];
    for (var i = 0; i < els.length; i++) {
      var e = els[i]; if (e === wrap || wrap.contains(e) || e.children.length > 3) continue;
      var b = e.getBoundingClientRect();
      if (b.height < 4 || b.height > r.height * 0.5 || b.width < 4) continue;
      boxes.push([b.top, b.bottom]);
    }
    boxes.sort(function (a, b) { return a[0] - b[0]; });
    var best = 0, floor = r.bottom - 12, end = r.top;
    for (var j = 0; j < boxes.length; j++) {
      if (boxes[j][0] - end > best) { best = boxes[j][0] - end; floor = boxes[j][0] - 10; }
      end = Math.max(end, boxes[j][1]);
    }
    if (r.bottom - end > best) { best = r.bottom - end; floor = r.bottom - 12; }
    return best >= SIZE * 0.9 ? floor : r.bottom - 12;
  }

  /* ---------- Phần tử ---------- */
  var SIZE0 = SIZE, MSIZE = 56, isMobile = false;
  var w = Math.round(SIZE * FW / FH);
  var wrap = document.createElement("div"), m = document.createElement("div"), sh = document.createElement("div"), bub = document.createElement("div");
  var css = document.createElement("style");
  css.textContent =
    ".mochi-bub{position:fixed;left:0;top:0;z-index:2147483001;pointer-events:none;display:none;max-width:190px;padding:6px 11px;border-radius:14px;background:#fff;border:1px solid #e7d7c5;color:#2B1E16;font-size:12.5px;line-height:1.3;font-weight:500;font-family:inherit;box-shadow:0 8px 18px -8px rgba(43,30,22,.35);white-space:nowrap;will-change:transform}" +
    ".mochi-bub::after{content:'';position:absolute;left:var(--tx,50%);bottom:-5px;width:9px;height:9px;background:#fff;border-right:1px solid #e7d7c5;border-bottom:1px solid #e7d7c5;transform:translateX(-50%) rotate(45deg)}" +
    "@media (prefers-reduced-motion:no-preference){.mochi-caught{animation:mochiCatch .95s cubic-bezier(.3,1.5,.5,1)}}" +
    "@keyframes mochiCatch{0%{transform:scale(1)}18%{transform:scale(.9) rotate(-2.5deg)}36%{transform:scale(.94) rotate(2.5deg)}54%{transform:scale(.92) rotate(-1.5deg)}78%{transform:scale(1.05)}100%{transform:scale(1)}}";
  document.head.appendChild(css);
  wrap.setAttribute("aria-hidden", "true");
  wrap.style.cssText = "position:fixed;left:0;top:0;width:" + w + "px;height:" + SIZE + "px;z-index:2147483000;will-change:transform;display:none;transform-origin:50% 100%;cursor:pointer;-webkit-tap-highlight-color:transparent";
  sh.style.cssText = "position:absolute;left:18%;right:18%;bottom:-3px;height:7px;border-radius:50%;background:rgba(90,55,30,.18);filter:blur(1.5px)";
  m.style.cssText = "position:absolute;inset:0;background:url(" + SPRITE + ") 0 0/" + (w * FRAMES) + "px " + SIZE + "px no-repeat";
  wrap.appendChild(sh); wrap.appendChild(m);
  bub.className = "mochi-bub"; bub.setAttribute("aria-hidden", "true");

  /* ---------- Trạng thái ---------- */
  var sb = null, x = 0, dir = 1, frame = 0, acc = 0, last = 0, floorY = 0, recheck = 0;
  var mode = "run", modeUntil = 0, mul = 1, targetMul = 1, hop = null, plan = null;
  var lastActive = performance.now(), nextRest = lastActive + 9000 + Math.random() * 9000;
  var bubText = "", bubUntil = 0, lastSay = 0, lastSection = null, quietUntil = 0, scrollY0 = scrollY, lastFastSay = 0;
  var sy = 1, sx = 1, rot = 0, curY = 0, mouseX = 0;
  var dragX = 0, dragY = 0, fallX = 0, fallY = 0, vy = 0, drag = null, wasDrag = false;
  var clicks = [], armed = true, atTop = true, atBottom = false, seenFar = false, keyBuf = "";

  function setSize(px) {
    SIZE = px; w = Math.round(SIZE * FW / FH);
    wrap.style.width = w + "px"; wrap.style.height = SIZE + "px";
    m.style.backgroundSize = (w * FRAMES) + "px " + SIZE + "px";
  }
  function say(text, ms) { bubText = text; bub.textContent = text; bubUntil = performance.now() + (ms || 2200); lastSay = performance.now(); }
  function activity() {
    var n = performance.now(); lastActive = n;
    if (mode === "sleep") { mode = "startle"; modeUntil = n + 700; hop = null; sy = 1; say(pick("wake"), 1800); nextRest = n + 12000; }
  }

  /* ---------- Vòng lặp ---------- */
  function tick() {
    var t = performance.now();
    var dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
    if (t > recheck) { recheck = t + 1500; if (!sb || !sb.isConnected) sb = findSidebar(); if (sb && mode !== "catch") floorY = -1; }
    var r = sb && sb.getBoundingClientRect();
    var ok = r && r.width >= 150 && r.height >= SIZE * 2 && r.right > 0 && getComputedStyle(sb).visibility !== "hidden";
    var lbOpen = !!document.querySelector(".lb.open");
    if (ok && !lbOpen) { if (isMobile) { isMobile = false; setSize(SIZE0); floorY = -1; } }
    else if (!ok && !lbOpen && innerWidth < 1100 && sb) {   /* điện thoại / màn hẹp: Mochi bé chạy dọc đáy màn hình, chừa góc phải cho nút lên đầu trang */
      if (!isMobile) { isMobile = true; if (mode === "catch" || mode === "drag") { mode = "run"; plan = null; drag = null; wrap.style.pointerEvents = "auto"; } setSize(MSIZE); }
      var bt = innerHeight - 8; r = { left: 0, right: innerWidth - 62, top: 0, bottom: bt, width: innerWidth - 62, height: bt }; floorY = bt; ok = true;
    } else ok = false;
    if (!ok) { wrap.style.display = "none"; bub.style.display = "none"; return requestAnimationFrame(tick); }
    if (floorY === -1) floorY = autoFloor(sb, r) - r.top;
    var minX = r.left + 14, maxX = r.right - 14 - w;
    var floorBottom = r.top + floorY;

    /* cuộn nhanh -> chạy nhanh */
    var sv = Math.abs(scrollY - scrollY0) / Math.max(dt, 0.001); scrollY0 = scrollY;
    if (sv > 0) lastActive = t;
    targetMul = sv > 2000 ? 2.6 : sv > 900 ? 1.8 : 1;
    if (targetMul > 2 && t - lastFastSay > 9000 && mode === "run") { lastFastSay = t; say(pick("fast"), 1500); }
    var sec = sb && sb.querySelector(".side__nav a.active"), secId = sec && sec.getAttribute("data-id");
    var mood = MOOD[secId] || 1;
    mul += (targetMul * mood - mul) * Math.min(1, dt * 4);

    /* đổi mục -> bình luận */
    if (secId && secId !== lastSection) {
      if (lastSection !== null && t > quietUntil && t - lastSay > 5000 && mode === "run") say(pick(secId), 2000);
      lastSection = secId;
    }

    var docH = document.documentElement.scrollHeight - innerHeight;
    var nowTop = scrollY < 40, nowBottom = docH > 600 && scrollY >= docH - 40;
    if (scrollY > 700) seenFar = true;
    if (docH > 600 && scrollY < docH - 500) armed = true;   /* chỉ về đích lại khi đã rời khỏi cuối trang */
    if (!reduce && mode === "run" && !hop && t > quietUntil) {
      if (nowBottom && armed) { armed = false; mode = "medal"; modeUntil = t + 3000; hop = null; say(pick("finish"), 2800); confetti(); }
      else if (nowTop && !atTop && seenFar) { mode = "wave"; modeUntil = t + 1800; hop = null; say(pick("top"), 1800); seenFar = false; }
    }
    if (mode === "run" && !hop && t > quietUntil) { atTop = nowTop; atBottom = nowBottom; } else { if (!nowBottom) atBottom = false; if (!nowTop) atTop = false; }
    var n = t, bx = x, by = floorBottom, plain = true;
    sy += (1 - sy) * Math.min(1, dt * 10); sx += (1 - sx) * Math.min(1, dt * 10); rot += (0 - rot) * Math.min(1, dt * 8);

    if (reduce) { x = (minX + maxX) / 2; frame = F.idle; mode = "rest"; }
    else if (mode === "catch" && plan) {
      var p = plan, el = p.el.getBoundingClientRect(), tx = Math.min(maxX, Math.max(minX, el.right - w - 8)), tb = el.bottom - 2;
      var el0 = (n - p.t0) / 1000;
      if (el0 < p.out) {                      /* bay tới */
        var u = el0 / p.out, e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        bx = p.x0 + (tx - p.x0) * e; by = p.b0 + (tb - p.b0) * e - p.h * 4 * u * (1 - u) * 1;
        frame = jumpFrame(u); rot = (tx >= p.x0 ? 1 : -1) * 5 * Math.sin(u * Math.PI);
        dir = tx >= p.x0 ? 1 : (tx < p.x0 ? -1 : dir);
        if (!p.landed && u > 0.97) p.landed = true;
      } else if (el0 < p.out + p.hold) {       /* bắt lấy */
        bx = tx; by = tb; var hu0 = (el0 - p.out) / p.hold; frame = F.catch + (hu0 < .25 ? 0 : hu0 < .5 ? 1 : 2);
        if (!p.caught) { p.caught = true; p.el.classList.remove("mochi-caught"); void p.el.offsetWidth; p.el.classList.add("mochi-caught"); sy = 0.8; sx = 1.12; say(pick("caught"), 1100); }
      } else if (el0 < p.out + p.hold + p.back) { /* nhảy về */
        var u2 = (el0 - p.out - p.hold) / p.back, e2 = u2 * u2 * (3 - 2 * u2);
        bx = tx + (p.x0 - tx) * e2; by = tb + (floorBottom - tb) * e2 - p.h * 0.8 * 4 * u2 * (1 - u2);
        frame = jumpFrame(u2); dir = p.x0 >= tx ? 1 : -1; rot = -dir * 4 * Math.sin(u2 * Math.PI);
      } else { mode = "run"; plan = null; x = p.x0; quietUntil = n + 2500; nextRest = n + 8000; p.el.classList.remove("mochi-caught"); wrap.style.pointerEvents = "auto"; }
      if (plan) { plain = false; x = bx; }
    } else if (mode === "drag") {              /* đang bị kéo */
      bx = dragX - w / 2; by = dragY + SIZE * 0.45; plain = false; frame = F.jump + 1;
      rot += ((Math.max(-14, Math.min(14, (dragX - (drag ? drag.px : dragX)) * 0.9))) - rot) * Math.min(1, dt * 12);
      if (drag) drag.px = dragX; fallX = bx; fallY = by;
    } else if (mode === "fall") {              /* thả -> rơi */
      vy += 2200 * dt; fallY += vy * dt;
      fallX += (Math.max(minX, Math.min(maxX, fallX)) - fallX) * Math.min(1, dt * 8);
      bx = fallX; by = fallY; plain = false; frame = F.jump + 3;
      if (fallY >= floorBottom) {
        by = floorBottom; x = Math.max(minX, Math.min(maxX, fallX)); bx = x; plain = true;
        mode = "run"; sy = 0.72; sx = 1.2; rot = 0; hop = { t0: n, dur: 0.32, h: 14 }; nextRest = n + 6000; say(pick("land"), 1400);
      }
    } else if (mode === "dizzy" || mode === "sulk" || mode === "startle" || mode === "wave" || mode === "medal") {
      if (mode === "dizzy") { frame = F.dizzy + (Math.floor(n / 220) % 2); rot = 6 * Math.sin(n / 85); }
      else if (mode === "sulk") { frame = F.sulk; sy = 1 + 0.015 * Math.sin(n / 400); }
      else if (mode === "startle") { frame = F.startle; by = floorBottom - 6 * Math.sin(Math.min(1, (modeUntil - n) / 700) * Math.PI); }
      else if (mode === "wave") { frame = F.wave + (Math.floor(n / 170) % 4); }
      else { frame = F.medal + (Math.floor(n / 380) % 2); }
      if (n > modeUntil) { mode = "run"; nextRest = n + 6000; quietUntil = n + 1500; }
    } else if (mode === "party") {
      mul = 3.2; x += dir * SPEED * mul * dt;
      if (x > maxX) { x = maxX; dir = -1; } else if (x < minX) { x = minX; dir = 1; }
      acc += dt * FPS * 2.2; while (acc >= 1) { acc--; frame = (frame + 1) % RUN; }
      if (!hop && Math.random() < dt * 1.6) hop = { t0: n, dur: 0.45, h: 26 };
      if (hop) { var pu = (n - hop.t0) / 1000 / hop.dur; if (pu >= 1) hop = null; else { by = floorBottom - hop.h * 4 * pu * (1 - pu); frame = jumpFrame(pu); } }
      if (n > modeUntil) { mode = "run"; nextRest = n + 8000; quietUntil = n + 2000; }
    } else {
      if (hop) { /* nhảy tại chỗ */
        var hu = (n - hop.t0) / 1000 / hop.dur;
        if (hu >= 1) { hop = null; sy = 0.86; sx = 1.08; } else { by = floorBottom - hop.h * 4 * hu * (1 - hu) * 1.0; frame = jumpFrame(hu); }
      }
      if (mode === "run") {
        x += dir * SPEED * mul * dt;
        if (x > maxX) { x = maxX; dir = -1; } else if (x < minX) { x = minX; dir = 1; }
        if (!hop) { acc += dt * FPS * Math.min(2.2, mul); while (acc >= 1) { acc--; frame = (frame + 1) % RUN; } }
        if (!hop && n > nextRest) { mode = "rest"; modeUntil = n + 2500 + Math.random() * 2000; }
        if (n - lastActive > 28000) { mode = "sleep"; say(pick("sleep"), 4e3); }
      } else if (mode === "rest" || mode === "hover") {
        if (!hop) frame = mode === "hover" ? F.wave + (Math.floor(n / 200) % 4) : (n % 3400 < 160 ? F.blink : F.idle);
        sy = 1 + 0.012 * Math.sin(n / 380);
        if (mode === "hover") { dir = mouseX >= x + w / 2 ? 1 : -1; }
        if (n > modeUntil && !reduce) { mode = "run"; nextRest = n + 9000 + Math.random() * 10000; if (Math.random() < .5) dir = -dir; }
        if (n - lastActive > 28000) { mode = "sleep"; say(pick("sleep"), 4e3); }
      } else if (mode === "sleep") {
        frame = F.sleep + (Math.floor(n / 1400) % 2); sy = 1;
        if (t - bubUntil > -100 && Math.floor(n / 4500) !== Math.floor((n - dt * 1000) / 4500)) say(pick("sleep"), 2600);
      }
    }
    x = Math.max(minX, Math.min(maxX, x));
    var px = plain ? x : bx;
    wrap.style.display = "block";
    wrap.style.transform = "translate(" + px.toFixed(1) + "px," + (by - SIZE).toFixed(1) + "px) rotate(" + rot.toFixed(1) + "deg) scale(" + sx.toFixed(3) + "," + sy.toFixed(3) + ")";
    m.style.transform = dir < 0 ? "scaleX(-1)" : "";
    m.style.backgroundPosition = (-frame * w) + "px 0";

    /* bong bóng chữ */
    if (n < bubUntil && bubText) {
      bub.style.display = "block";
      var bw = bub.offsetWidth || 60, cx = px + w / 2, bl = Math.max(r.left + 6, Math.min(r.right - 6 - bw, cx - bw / 2));
      bub.style.setProperty("--tx", Math.max(14, Math.min(bw - 14, cx - bl)) + "px");
      bub.style.transform = "translate(" + bl.toFixed(1) + "px," + (by - SIZE - 40).toFixed(1) + "px)";
    } else bub.style.display = "none";
    requestAnimationFrame(tick);
  }

  /* ---------- Tương tác ---------- */
  function startCatch(a) {
    if (!a || !sb || isMobile || reduce || mode === "catch" || mode === "drag" || mode === "fall") return;
    var r = sb.getBoundingClientRect(), n = performance.now(), b = a.getBoundingClientRect();
    var dist = Math.abs((r.top + floorY) - b.bottom) + Math.abs(x - b.right);
    plan = { el: a, x0: x, b0: r.top + floorY, out: Math.max(.5, Math.min(.85, dist / 800)), hold: .95, back: .6, h: 50 + Math.min(70, dist * .12), t0: n };
    mode = "catch"; hop = null; wrap.style.pointerEvents = "none"; bubUntil = 0;
  }
  function onNavClick(e) {
    var a = e.target.closest && e.target.closest(".side__nav a");
    activity();
    if (isMobile || !a || !sb || !sb.contains(a)) return;
    if (reduce) { say(pick("caught"), 1200); return; }
    if (a.hasAttribute("data-id")) startCatch(a);
  }
  function confetti() {
    if (reduce || !wrap.animate) return;
    var r = wrap.getBoundingClientRect(), cols = ["#D9822B", "#F6D9A4", "#E9253B", "#B9722F", "#FF9EB5", "#8A5CC4"], box = document.createElement("div");
    box.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;z-index:2147483002;pointer-events:none";
    for (var i = 0; i < 42; i++) {
      var c = document.createElement("i"), a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 150;
      c.style.cssText = "position:absolute;left:" + (r.left + r.width / 2) + "px;top:" + (r.top + r.height * .35) + "px;width:" + (5 + Math.random() * 4) + "px;height:" + (7 + Math.random() * 5) + "px;background:" + cols[i % cols.length] + ";border-radius:2px";
      box.appendChild(c);
      c.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: "translate(" + Math.cos(a) * d + "px," + (Math.sin(a) * d - 60) + "px) rotate(" + (Math.random() * 720 - 360) + "deg)", opacity: 1, offset: .55 }, { transform: "translate(" + Math.cos(a) * d * 1.15 + "px," + (Math.sin(a) * d + 140) + "px) rotate(" + (Math.random() * 900) + "deg)", opacity: 0 }], { duration: 1500 + Math.random() * 600, easing: "cubic-bezier(.2,.7,.4,1)", fill: "forwards" });
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 2300);
  }
  function startParty() {
    if (reduce) { say(pick("party"), 1600); return; }
    if (mode === "catch" || mode === "drag") return;
    mode = "party"; hop = null; modeUntil = performance.now() + 3200; say(pick("party"), 2200); confetti();
  }
  function linkKey(a) { var h = (a.getAttribute("href") || "").toLowerCase(); return /linkedin/.test(h) ? "linkedin" : /instagram/.test(h) ? "instagram" : /\.pdf/.test(h) ? "cv" : ""; }
  function start() {
    document.body.appendChild(wrap); document.body.appendChild(bub);
    sb = findSidebar();
    wrap.style.pointerEvents = "auto";
    wrap.addEventListener("mouseenter", function () {
      if (reduce || isMobile || mode === "catch" || mode === "sleep") return;
      activity(); if (mode === "run" || mode === "rest") { mode = "hover"; modeUntil = performance.now() + 1400; if (Math.random() < .5) say(pick("hover"), 1100); sy = 1.08; }
    });
    wrap.addEventListener("click", function (e) {
      e.preventDefault(); activity();
      if (wasDrag) { wasDrag = false; return; }
      if (mode === "catch" || mode === "fall") return;
      var n = performance.now(); clicks = clicks.filter(function (c) { return n - c < 3200; }); clicks.push(n);
      if (clicks.length >= 8 && !reduce) { clicks = []; mode = "sulk"; modeUntil = n + 4200; dir = -dir; hop = null; say(pick("sulk"), 3200); return; }
      if (clicks.length === 5 && !reduce) { mode = "dizzy"; modeUntil = n + 2200; hop = null; say(pick("dizzy"), 2000); return; }
      if (mode === "dizzy" || mode === "sulk") return;
      say(pick("click"), 2000);
      if (!reduce) { if (Math.random() < .45) { mode = "wave"; modeUntil = n + 1700; hop = null; } else { hop = { t0: n, dur: 0.55, h: 34 }; if (mode === "hover" || mode === "rest") modeUntil = n + 1200; } }
    });
    wrap.addEventListener("pointerdown", function (e) {
      if (reduce || isMobile || e.button > 0 || mode === "catch") return;
      drag = { sx: e.clientX, sy: e.clientY, px: e.clientX, on: false };
    });
    document.addEventListener("pointermove", function (e) {
      if (!drag) return;
      if (!drag.on && Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 6) { drag.on = true; mode = "drag"; hop = null; clicks = []; dragX = e.clientX; dragY = e.clientY; say(pick("drop"), 1200); }
      if (drag.on) { dragX = e.clientX; dragY = e.clientY; }
    });
    function endDrag() {
      if (!drag) return;
      if (drag.on) { wasDrag = true; mode = "fall"; vy = 0; setTimeout(function () { wasDrag = false; }, 80); }
      drag = null;
    }
    document.addEventListener("pointerup", endDrag); document.addEventListener("pointercancel", endDrag);
    document.addEventListener("mouseover", function (e) {
      var a = e.target.closest && e.target.closest(".side__nav a");
      if (!a || !sb || !sb.contains(a) || a.hasAttribute("data-id")) return;
      var k = linkKey(a), n = performance.now();
      if (k && (mode === "run" || mode === "rest" || mode === "hover") && n - lastSay > 1200) say(pick(k), 2000);
    });
    document.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName || "") || document.querySelector(".lb.open")) return;
      if (e.key.length !== 1) return;
      var i = "12345".indexOf(e.key);
      if (i >= 0) { var items = sb && sb.querySelectorAll(".side__nav a[data-id]"); if (items && items[i]) startCatch(items[i]); return; }
      keyBuf = (keyBuf + e.key.toLowerCase()).slice(-5); if (keyBuf === "mochi") { keyBuf = ""; startParty(); }
    });
    document.addEventListener("pointermove", function (e) { mouseX = e.clientX; activity(); }, { passive: true });
    ["keydown", "wheel", "touchstart"].forEach(function (k) { addEventListener(k, activity, { passive: true }); });
    document.addEventListener("click", onNavClick, true);
    if (!reduce) setTimeout(function () { if (mode === "run") say(pick(timeKey()), 2400); }, 1600);
    requestAnimationFrame(tick);
  }
  var img = new Image();
  img.onload = function () { x = -1e9; if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start(); };
  img.src = SPRITE;
  addEventListener("resize", function () { recheck = 0; });
})();
