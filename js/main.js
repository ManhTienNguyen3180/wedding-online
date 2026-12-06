(function () {
  'use strict';
  var C = window.WEDDING;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function place(e, t, l, w, h) {           // vị trí theo khung thiết kế 420px
    e.style.top = 'calc(var(--u)*' + t + ')'; e.style.left = 'calc(var(--u)*' + l + ')';
    if (w != null) e.style.width = 'calc(var(--u)*' + w + ')';
    if (h != null) e.style.height = 'calc(var(--u)*' + h + ')';
    return e;
  }

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* ---------- font gốc (tuỳ chọn): config.fonts = { ralsihten: "assets/fonts/xxx.ttf", ... } ---------- */
  var FONT_KEYS = ['ralsihten', 'hoatay', 'destiny', 'bugalo', 'sparkling', 'astrite', 'bordemile', 'glamora', 'hastegi', 'ergisa', 'modis'];
  if (window.FontFace && C.fonts) {
    FONT_KEYS.forEach(function (k) {
      if (!C.fonts[k]) return;
      var ff = new FontFace('LW-' + k, 'url("' + C.fonts[k] + '")');
      ff.load().then(function (f) { document.fonts.add(f); document.documentElement.classList.add('f-' + k); }).catch(function () {});
    });
  }

  /* ---------- text (textContent only) ---------- */
  var dp = C.date.split('-').map(Number);
  function lunarAuto() {
    if (!window.Lunar) return '';
    var l = window.Lunar.convert(dp[2], dp[1], dp[0], 7);
    return 'Tức ngày ' + l.day + ' tháng ' + l.month + (l.leap ? ' (nhuận)' : '') + ' năm ' + window.Lunar.yearName(l.year);
  }
  var DOW = ['CHỦ NHẬT', 'THỨ HAI', 'THỨ BA', 'THỨ TƯ', 'THỨ NĂM', 'THỨ SÁU', 'THỨ BẢY'];
  var T = {
    groomUpper: C.groom.name.toUpperCase(), brideUpper: C.bride.name.toUpperCase(),
    groomName: C.groom.name, brideName: C.bride.name, groomChild: C.groom.child || '', brideChild: C.bride.child || '', groomTitle: C.groom.title, brideTitle: C.bride.title,
    dd: pad(dp[2]), mm: pad(dp[1]), yy: String(dp[0]).slice(-2),
    coverTitle: (C.cover && C.cover.title) || 'Save our date', coverHint: (C.cover && C.cover.hint) || '',
    inviteHeading: C.invite.heading.toUpperCase() + ':', inviteLine: C.invite.line,
    brideFamLabel: C.families.bride.label, brideFather: C.families.bride.father, brideMother: C.families.bride.mother,
    groomFamLabel: C.families.groom.label, groomFather: C.families.groom.father, groomMother: C.families.groom.mother,
    venueLabel: C.venueLabel, venueName: C.venueName, venueAddress: C.venueAddress,
    lunarText: '(' + (C.lunarText || lunarAuto()) + ')',
    eventTitle: C.eventTitle || '',
    storyTitle: C.story.title, storyText: C.story.text,
    quoteText: C.quote.text, rsvpIntro: C.rsvp.intro,
    thanksTitle: C.thanks.title, thanksText: C.thanks.text
  };
  $$('[data-t]').forEach(function (e) { var v = T[e.getAttribute('data-t')]; if (v != null) e.textContent = v; });
  $$('[data-img]').forEach(function (img) { var v = C.images[img.getAttribute('data-img')]; if (v) img.src = v; });
  document.title = C.groom.name + ' & ' + C.bride.name + ' Wedding';

  // tên khách mời cá nhân hoá: ...index.html?khach=Anh%20Minh
  var guest = new URLSearchParams(location.search).get('khach');
  guest = guest ? guest.trim().slice(0, 60) : '';
  $('#guest').textContent = guest || C.invite.guestDefault || '';

  $('#cvDate').textContent = pad(dp[2]) + '.' + pad(dp[1]) + '.' + dp[0];
  function initial(n) { var w = String(n).trim().split(/\s+/); return (w[w.length - 1].charAt(0) || '').toUpperCase(); }
  $('#sealTxt').textContent = initial(C.groom.name) + '&' + initial(C.bride.name);
  (function () {   // có "Trưởng Nam / Út Nữ" thì hiện hàng 囍 ở giữa hai tên, không có thì giữ dấu &
    var has = !!((C.groom.child || '').trim() || (C.bride.child || '').trim());
    $('#fmMid').hidden = !has; $('#family .fm-amp').hidden = has;
  })();
  $('#evWhen').textContent = (C.eventWhen || 'Được tổ chức vào lúc') + ' ' + C.time + ', ' + DOW[new Date(dp[0], dp[1] - 1, dp[2]).getDay()];
  $('#evM').textContent = 'Tháng ' + dp[1];
  $('#evD').textContent = String(dp[2]);
  $('#evY').textContent = 'Năm ' + dp[0];
  $('#evVenue').textContent = (C.venueLabel || 'Tại') + ' ' + C.venueName;
  $('#mapLink').href = C.mapUrl;

  /* ---------- tự thu chữ nếu tên dài hơn khoảng trống (giữ lề hai bên) ---------- */
  function fitText() {
    $$('.fit').forEach(function (e) {
      e.style.fontSize = '';
      var rg = document.createRange(); rg.selectNodeContents(e);
      var tw = rg.getBoundingClientRect().width, bw = e.clientWidth;
      if (tw > bw && bw > 0) e.style.fontSize = (parseFloat(getComputedStyle(e).fontSize) * bw / tw * 0.98) + 'px';
    });
    // các ô cùng nhóm (data-fg) dùng chung một cỡ chữ: lấy cỡ nhỏ nhất
    var fg = {};
    $$('[data-fg]').forEach(function (e) { var k = e.getAttribute('data-fg'); (fg[k] = fg[k] || []).push(e); });
    Object.keys(fg).forEach(function (k) {
      var min = Math.min.apply(null, fg[k].map(function (e) { return parseFloat(getComputedStyle(e).fontSize); }));
      fg[k].forEach(function (e) { e.style.fontSize = min + 'px'; });
    });
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(fitText);
  window.addEventListener('resize', fitText);

  /* ---------- timeline ngang (chỉ chữ, đặt dưới Tức ngày) ---------- */
  var tlList = $('#tlList');
  if (tlList && Array.isArray(C.timeline)) {
    C.timeline.forEach(function (it) {
      var item = el('div', 'tl-h-item');
      item.appendChild(el('b', 'tl-h-time', it.time));
      item.appendChild(el('span', 'tl-h-text', it.text));
      tlList.appendChild(item);
    });
  }

  /* ---------- galleries ---------- */
  $$('[data-gal]').forEach(function (img) { var v = C.images.galleryA[+img.getAttribute('data-gal')]; if (v) img.src = v; });
  var GB = [[0, 18.5, 383, 330], [335, 18.5, 237, 396], [335, 259.5, 142, 197.4], [535.6, 259.5, 142, 195.5],
            [737, 18.5, 189, 289], [737, 212.5, 189, 289], [1030, 18.5, 190, 289], [1030, 212.5, 189, 289],
            [1324, 18.5, 190, 289], [1324, 212.5, 189, 289]];
  var secB = $('#forever');
  C.images.galleryB.slice(0, GB.length).forEach(function (src, i) {
    var d = el('div', 'gb rv'), g = GB[i];
    d.style.cssText = '--t:' + g[0] + ';--l:' + g[1] + ';--w:' + g[2] + ';--h:' + g[3];
    var im = el('img'); im.src = src; im.alt = ''; im.loading = 'lazy'; d.appendChild(im); secB.appendChild(d);
  });
  var parts = C.quote.title.split(/\s+with\s+/i);
  $('#fvA').textContent = parts[0]; $('#fvB').textContent = parts[1] || '';

  /* ---------- countdown ---------- */
  var target = new Date(C.date + 'T' + C.time + ':00+07:00').getTime();
  function tick() {
    var s = Math.floor(Math.max(0, target - Date.now()) / 1000);
    $('#cdD').textContent = String(Math.floor(s / 86400)); $('#cdH').textContent = String(Math.floor(s % 86400 / 3600));
    $('#cdM').textContent = String(Math.floor(s % 3600 / 60)); $('#cdS').textContent = String(s % 60);
  }
  tick(); setInterval(tick, 1000);

  /* ---------- scroll reveal ---------- */
  var rvs = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
    rvs.forEach(function (e) { io.observe(e); });
  } else rvs.forEach(function (e) { e.classList.add('in'); });

  /* ---------- music ---------- */
  var audio = $('#bgm'), mBtn = $('#musicBtn'), userPaused = false, unlockArmed = false;
  function syncMusic() { var on = !audio.paused; $('#musicMute').hidden = on; $('#musicWaves').style.display = on ? '' : 'none'; }
  function armAudioUnlock() {
    if (unlockArmed) return;
    unlockArmed = true;
    var evs = ['pointerdown', 'touchend', 'click', 'keydown'];
    function unlock(e) {
      if (e && (e.target === mBtn || mBtn.contains(e.target))) return;
      if (userPaused) { cleanup(); return; }
      audio.play().then(cleanup).catch(function () {});
    }
    function cleanup() {
      unlockArmed = false;
      evs.forEach(function (ev) { window.removeEventListener(ev, unlock, true); });
    }
    evs.forEach(function (ev) { window.addEventListener(ev, unlock, { capture: true, passive: true }); });
  }
  function tryPlayMusic() {
    if (!C.music || userPaused) return;
    armAudioUnlock();
    var p = audio.play();
    if (p && p.catch) p.catch(function () {});
  }
  if (C.music) {
    audio.preload = 'auto';
    ['loadedmetadata', 'canplay', 'play'].forEach(function (ev) { audio.addEventListener(ev, function () { mBtn.hidden = false; syncMusic(); }); });
    audio.addEventListener('error', function () { mBtn.hidden = true; });
    audio.addEventListener('pause', syncMusic);
    audio.src = C.music;
    tryPlayMusic();
    mBtn.addEventListener('click', function () {
      if (audio.paused) { userPaused = false; audio.play().catch(function () {}); }
      else { userPaused = true; resumeOnShow = false; audio.pause(); }
    });
    // Tắt tiếng khi trang bị ẩn (đóng trình duyệt trong Messenger/Zalo, chuyển tab, khoá màn hình); quay lại thì phát tiếp
    var resumeOnShow = false;
    function pauseForHide() { if (!audio.paused) { resumeOnShow = true; audio.pause(); } }
    function resumeIfShown() {
      if (!resumeOnShow || userPaused || document.hidden) return;
      resumeOnShow = false;
      var p = audio.play();
      if (p && p.catch) p.catch(armAudioUnlock);
    }
    document.addEventListener('visibilitychange', function () { document.hidden ? pauseForHide() : resumeIfShown(); });
    window.addEventListener('pagehide', pauseForHide);
    window.addEventListener('pageshow', resumeIfShown);
    document.addEventListener('freeze', pauseForHide);
    document.addEventListener('resume', resumeIfShown);
  }

  /* ---------- open invitation ---------- */
  var curtain = $('#curtain'), opened = false;
  var gated = $$('.app > section:not(#hero)');
  gated.forEach(function (s) { s.inert = true; });
  function openInvite() {
    if (opened) return; opened = true;
    curtain.classList.add('open'); document.body.classList.remove('locked');
    gated.forEach(function (s) { s.inert = false; });
    tryPlayMusic();
    setTimeout(function () { curtain.hidden = true; }, 1700);
  }
  $('#openBtn').addEventListener('click', openInvite);
  var ty = null;
  window.addEventListener('wheel', function (e) {
    if (e.deltaY > 8) { openInvite(); if (opened && audio.paused) tryPlayMusic(); }
  }, { passive: true });
  window.addEventListener('touchstart', function (e) { ty = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchmove', function (e) {
    if (ty !== null && ty - e.touches[0].clientY > 36) openInvite();
  }, { passive: true });
  window.addEventListener('touchend', function () {
    if (opened && audio.paused) tryPlayMusic();
  }, { passive: true });

  /* ---------- RSVP ---------- */
  var fAttend = $('#fAttend'), fGuests = $('#fGuests');
  function opts(sel, ph, list) {
    var o = el('option', '', ph); o.value = ''; o.disabled = true; o.selected = true; sel.appendChild(o);
    list.forEach(function (t) { var x = el('option', '', t); x.value = t; sel.appendChild(x); });
  }
  opts(fAttend, 'Quý khách sẽ đến chung vui chứ?', C.rsvp.attendOptions);
  opts(fGuests, 'Quý khách sẽ tham dự cùng ai', C.rsvp.guestOptions);

  /* dropdown tự dựng (menu gốc của trình duyệt không chỉnh đẹp được); <select> gốc vẫn giữ giá trị */
  function dropdown(sel) {
    var wrap = el('div', 'dd'); sel.parentNode.insertBefore(wrap, sel); wrap.appendChild(sel);
    sel.classList.add('dd-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    var btn = el('button', 'dd-btn'); btn.type = 'button'; btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
    var label = el('span', 'dd-label'); btn.appendChild(label);
    var arrow = el('i', 'dd-arrow'); btn.appendChild(arrow);
    var list = el('ul', 'dd-list'); list.setAttribute('role', 'listbox'); list.hidden = true;
    var ph = sel.options[0] ? sel.options[0].textContent : '', items = [], act = -1;
    Array.prototype.forEach.call(sel.options, function (o) {
      if (!o.value) return;
      var li = el('li', 'dd-opt', o.textContent); li.setAttribute('role', 'option'); li.dataset.v = o.value;
      li.addEventListener('mousedown', function (e) { e.preventDefault(); });
      li.addEventListener('click', function () { choose(items.indexOf(li)); });
      li.addEventListener('mousemove', function () { hl(items.indexOf(li)); });
      items.push(li); list.appendChild(li);
    });
    wrap.appendChild(btn); wrap.appendChild(list);
    function sync() {
      label.textContent = sel.value || ph; label.classList.toggle('ph', !sel.value);
      items.forEach(function (li) { li.setAttribute('aria-selected', String(li.dataset.v === sel.value)); });
      btn.disabled = sel.disabled; wrap.classList.toggle('is-disabled', sel.disabled);
      if (sel.disabled) close();
    }
    function hl(i) { act = i; items.forEach(function (li, k) { li.classList.toggle('hl', k === i); }); }
    function isOpen() { return !list.hidden; }
    function open() {
      if (sel.disabled || isOpen()) return;
      list.hidden = false;
      wrap.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
      list.scrollIntoView({ block: 'nearest', behavior: 'smooth' });   // luôn xổ xuống; cuộn trang nếu sát đáy màn hình
      hl(Math.max(0, items.map(function (li) { return li.dataset.v; }).indexOf(sel.value)));
    }
    function close() { if (list.hidden) return; list.hidden = true; wrap.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    function choose(i) {
      if (i < 0) return;
      sel.value = items[i].dataset.v; sel.dispatchEvent(new Event('change', { bubbles: true })); sync(); close(); btn.focus();
    }
    btn.addEventListener('click', function () { isOpen() ? close() : open(); });
    btn.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); if (!isOpen()) open(); else hl((act + (k === 'ArrowDown' ? 1 : -1) + items.length) % items.length); }
      else if (k === 'Home' || k === 'End') { if (isOpen()) { e.preventDefault(); hl(k === 'Home' ? 0 : items.length - 1); } }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); isOpen() ? choose(act) : open(); }
      else if (k === 'Escape') { if (isOpen()) { e.preventDefault(); close(); } }
      else if (k === 'Tab') close();
    });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(); });
    new MutationObserver(sync).observe(sel, { attributes: true, attributeFilter: ['disabled'] });
    sync();
    return { btn: btn, sync: sync };
  }
  var ddA = dropdown(fAttend), ddG = dropdown(fGuests);
  var declineValue = C.rsvp.attendOptions[1];
  fAttend.addEventListener('change', function () { var no = fAttend.value === declineValue; fGuests.disabled = no; if (no) fGuests.selectedIndex = 0; ddG.sync(); });
  if (guest) $('#fName').value = guest.slice(0, 80);

  var form = $('#rsvpForm'), msg = $('#formMsg'), sbtn = $('#submitBtn');
  function say(t, ok) { msg.textContent = t; msg.classList.toggle('ok', !!ok); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    $$('.invalid', form).forEach(function (x) { x.classList.remove('invalid'); });
    var name = form.name.value.trim();
    if (!name) { form.name.classList.add('invalid'); say('Vui lòng nhập tên của quý khách.'); form.name.focus(); return; }
    if (!fAttend.value) { fAttend.classList.add('invalid'); say('Vui lòng cho biết quý khách có đến dự không.'); ddA.btn.focus(); return; }
    var payload = { name: name, wish: form.wish.value.trim(), attend: fAttend.value, guests: fGuests.value || '' };
    if (form.hp_x9.value) return done();
    sbtn.disabled = true; say('Đang gửi…');
    send(payload).then(done).catch(function () { sbtn.disabled = false; say('Gửi chưa được, quý khách vui lòng thử lại sau ít phút.'); });
  });
  function done() { form.hidden = true; var c = $('#thanksCard'); c.hidden = false; c.focus(); }
  function send(p) {
    if (!C.rsvp.endpoint) {
      try {
        var k = 'wedding_rsvp_demo', a = JSON.parse(localStorage.getItem(k) || '[]');
        a.push(Object.assign({ at: new Date().toISOString() }, p)); localStorage.setItem(k, JSON.stringify(a));
      } catch (_) {}
      console.info('[RSVP demo] chưa cấu hình rsvp.endpoint — dữ liệu KHÔNG gửi lên Google Sheet', p);
      return new Promise(function (r) { setTimeout(r, 500); });
    }
    // SheetDB (https://sheetdb.io): ghi một dòng vào Google Sheet. Tên cột (hàng 1 của Sheet) phải đúng như bên dưới.
    if (/^https:\/\/sheetdb\.io\/api\/v1\//.test(C.rsvp.endpoint)) {
      var safe = function (v, n) { var s = String(v == null ? '' : v).trim().slice(0, n); return /^[=+\-@\t\r]/.test(s) ? "'" + s : s; };   // chặn "formula injection"
      var now = new Date().toLocaleString('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour12: false }).replace(',', '');   // dd/mm/yyyy hh:mm:ss
      return fetch(C.rsvp.endpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: [{ thoi_gian: now, ten: safe(p.name, 80), tham_du: safe(p.attend, 60), so_nguoi: safe(p.guests, 60), loi_chuc: safe(p.wish, 600) }] })
      }).then(function (r) { if (!r.ok) throw new Error('sheetdb ' + r.status); });
    }
    return fetch(C.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(p) });
  }

  /* ---------- gift popup ---------- */
  var modal = $('#giftModal'), G = C.gift, lockEls = [$('#app'), $('#musicBtn')];
  var accs = (G.accounts && G.accounts.length) ? G.accounts : [G], curAcc = 0, tabsEl = $('#giftTabs');
  $('#giftNote').textContent = G.note;
  function showAcc(i) {
    curAcc = i; var a = accs[i];
    $('#giftQr').src = (i === 0 && G.accounts && G.qr) ? G.qr : a.qr;   // G.qr: ảnh QR gán từ set-anh.html
    $('#giftRole').textContent = a.role || ''; $('#giftName').textContent = a.accountName;
    $('#giftBank').textContent = a.bank; $('#giftNum').textContent = a.accountNumber;
    $$('.g-tab', tabsEl).forEach(function (t, k) { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
  }
  if (accs.length > 1) {
    accs.forEach(function (a, i) {
      var t = el('button', 'g-tab'); t.type = 'button'; t.setAttribute('role', 'tab'); t.textContent = a.role || ('Tài khoản ' + (i + 1));
      t.addEventListener('click', function () { showAcc(i); });
      tabsEl.appendChild(t);
    });
    tabsEl.hidden = false;
  }
  showAcc(0);
  function openGift() { modal.hidden = false; document.body.classList.add('modal-open'); lockEls.forEach(function (e) { e.inert = true; }); $('#giftClose').focus(); }
  function closeGift() { modal.hidden = true; document.body.classList.remove('modal-open'); lockEls.forEach(function (e) { e.inert = false; }); $('#giftBtn').focus(); }
  $('#giftBtn').addEventListener('click', openGift);
  $('#giftClose').addEventListener('click', closeGift);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeGift(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeGift(); });
  $('#giftCopy').addEventListener('click', function () {
    var b = this, t = accs[curAcc].accountNumber, ok = function () { b.textContent = 'Đã sao chép ✓'; setTimeout(function () { b.textContent = 'Sao chép STK'; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () {});
    else { var ta = el('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { if (document.execCommand('copy')) ok(); } catch (_) {} ta.remove(); }
  });

  /* ---------- ảnh tuỳ chỉnh từ set-anh.html (IndexedDB) ---------- */
  function refreshImages() {
    $$('[data-img]').forEach(function (img) {
      var v = C.images[img.getAttribute('data-img')];
      if (v && img.src !== v) img.src = v;
    });
    var gbImgs = $$('#forever .gb img');
    C.images.galleryB.slice(0, gbImgs.length).forEach(function (src, i) {
      if (src && gbImgs[i] && gbImgs[i].src !== src) gbImgs[i].src = src;
    });
    if (C.gift && C.gift.qr) showAcc(curAcc);
  }
  if (window.WeddingPhotoStore) {
    window.WeddingPhotoStore.applyToConfig(C).then(function (changed) {
      if (changed) refreshImages();
    }).catch(function () {});
  }
})();
