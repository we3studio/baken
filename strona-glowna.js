/* BAKEN — strona główna: nawigacja, godziny lokali, newsletter, makieta okna zapytania.
   Kropkę-słońce nad porami dnia obsługuje osobno sun-arc.js. */
(function () {
  'use strict';

  /* ── Nawigacja: ta z hero zostaje na zdjęciu; po jej zniknięciu z ekranu
        z góry wyjeżdża biała nawigacja przyklejona ── */
  var heroNav = document.querySelector('.nav--hero');
  var sticky = document.getElementById('nav-sticky');
  var navs = Array.prototype.slice.call(document.querySelectorAll('.nav'));

  /* ── Menu mobile (Figma „Menu otwarte · mobile” 2202:2366): ekran z lokalami, linkami i Zarezerwuj, wysuwany spod
        nawigacji; belka zostaje na wierzchu, a jej hamburger zamienia się w krzyżyk i zamyka menu.
        Tylko na stronach z wersją mobile (body.m-ok) i poniżej 1000 px; wyżej działa zwykłe menu z belki. ── */
  var mobileMq = window.matchMedia('(max-width: 999px)');
  var mMenu = null;
  if (document.body.classList.contains('m-ok')) {
    var here = location.pathname.split('/').pop() || 'index.html';
    var lokale = [
      ['index.html#lokal-zurawia', 'assets/home-v1/lokal-zurawia.jpg', 'Żurawia', 'Śródmieście', ''],
      ['lokal-browary.html', 'assets/home-v1/lokal-browary.jpg', 'Browary Warszawskie', 'Wola', ''],
      ['index.html#lokal-ochota', 'assets/home-v1/lokal-ochota.jpg', 'Ochota', 'Ochota', ' style="object-position: 90% 50%"'],
      ['index.html#lokal-zoliborz', 'assets/home-v1/lokal-zoliborz.jpg', 'Żoliborz', 'Żoliborz', '']
    ];
    var linki = [['menu.html', 'Menu'], ['eventy.html', 'Eventy &amp; Catering'], ['o-nas.html', 'O nas'], ['index.html#sklep', 'Sklep']];
    mMenu = document.createElement('div');
    mMenu.className = 'm-menu';
    mMenu.id = 'm-menu';
        mMenu.setAttribute('aria-label', 'Menu');
    mMenu.hidden = true;
    mMenu.innerHTML =
      '<div class="m-menu__top">' +
        '<div class="m-menu__lokale">' +
          '<p class="m-menu__label">Lokale</p>' +
          '<ul class="m-menu__list">' + lokale.map(function (l) {
            return '<li><a class="m-lokal" href="' + l[0] + '"><img src="' + l[1] + '" alt=""' + l[4] + ' />' +
              '<span class="m-lokal__text"><span class="m-lokal__name">' + l[2] + '</span><span class="m-lokal__area">' + l[3] + '</span></span>' +
              '<span class="m-lokal__arrow" aria-hidden="true">→</span></a></li>';
          }).join('') + '</ul>' +
        '</div>' +
        '<nav class="m-menu__nav" aria-label="Główna"><ul>' + linki.map(function (l) {
          return '<li><a href="' + l[0] + '"' + (l[0] === here ? ' aria-current="page"' : '') + '>' + l[1] + '</a></li>';
        }).join('') + '</ul></nav>' +
      '</div>' +
      '<div class="m-menu__bottom">' +
        '<a class="btn m-menu__btn" href="index.html#lokale" data-rezerwuj>Zarezerwuj stolik</a>' +
        '<div class="m-menu__meta"><a href="#" lang="en">EN</a><a href="#">Instagram</a></div>' +
      '</div>';
    document.body.appendChild(mMenu);
    // Kolejność wejścia elementów (opóźnienie w CSS liczone z --i)
    mMenu.querySelectorAll('.m-menu__label, .m-menu__list li, .m-menu__nav li, .m-menu__btn, .m-menu__meta').forEach(function (el, i) {
      el.style.setProperty('--i', i);
    });
  }
  var mMenuTimer = 0;

  function setMenu(nav, open) {
    var toggle = nav.querySelector('.nav__toggle');
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Zamknij' : 'Menu';
    if (mMenu) {
      var show = open && mobileMq.matches;
      if (show === mMenu.classList.contains('is-in')) return;
      clearTimeout(mMenuTimer);
      if (show) {
        mMenu.hidden = false;
        void mMenu.offsetHeight; // stan początkowy animacji musi się wyrenderować przed .is-in
        mMenu.classList.add('is-in');
      } else {
        mMenu.classList.remove('is-in');
        mMenuTimer = setTimeout(function () { mMenu.hidden = true; }, 550); // po animacji zamykania (.45 s)
      }
      document.documentElement.classList.toggle('is-m-menu', show); // blokuje przewijanie strony pod menu
    }
  }
  navs.forEach(function (nav) {
    nav.querySelector('.nav__toggle').addEventListener('click', function () { setMenu(nav, !nav.classList.contains('is-open')); });
    nav.querySelectorAll('.nav__right a').forEach(function (a) { a.addEventListener('click', function () { setMenu(nav, false); }); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') navs.forEach(function (nav) { setMenu(nav, false); });
  });
  if (mMenu) {
    var closeAllMenus = function () { navs.forEach(function (nav) { setMenu(nav, false); }); };
    // Linki i Zarezerwuj zamykają menu (okno rezerwacji otwiera się w tym samym kliknięciu)
    mMenu.addEventListener('click', function (e) { if (e.target.closest('a')) closeAllMenus(); });
    mobileMq.addEventListener('change', closeAllMenus);
  }

  var shown = null;
  function updateSticky() {
    var show = window.scrollY > heroNav.offsetTop + heroNav.offsetHeight;
    if (show === shown) return;
    shown = show;
    sticky.classList.toggle('is-visible', show);
    sticky.inert = !show; // ukryta nawigacja nie łapie fokusu z klawiatury
    if (!show) { setMenu(sticky, false); if (typeof setSub === 'function') setSub(sticky, false); }
    else setMenu(heroNav, false);
  }
  if (heroNav) { // na podstronach (np. o-nas.html) nawigacja jest przyklejona od początku
    window.addEventListener('scroll', updateSticky, { passive: true });
    window.addEventListener('resize', updateSticky);
    updateSticky();
  }

  /* ── Wideo w hero: bez autoodtwarzania, gdy użytkownik ogranicza ruch ── */
  var video = document.querySelector('.hero__bg--video');
  if (video && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
  }

  /* ── Submenu Lokale: otwiera się po najechaniu na „Lokale” (albo fokusie z klawiatury),
        kafel pod kursorem rozszerza się; reszta strony jest wtedy przyciemniona ── */
  var tpl = document.getElementById('submenu-lokale');
  var dim = document.querySelector('.dim');
  var desktop = window.matchMedia('(min-width: 901px)');
  var openedAt = 0;

  function anyOpen() { return navs.some(function (n) { return n.classList.contains('is-sub-open'); }); }
  function setSub(nav, open) {
    if (open && !desktop.matches) return;
    if (nav.classList.contains('is-sub-open') === open) return;
    nav.classList.toggle('is-sub-open', open);
    nav.querySelector('.nav__sub-trigger').setAttribute('aria-expanded', String(open));
    if (!open) nav.querySelectorAll('.submenu__tile').forEach(function (t) { t.classList.remove('is-active'); });
    if (open) openedAt = window.scrollY;
    if (dim) dim.classList.toggle('is-visible', anyOpen());
  }
  var suppressFocusOpen = false;
  function closeAll() { navs.forEach(function (n) { setSub(n, false); }); }

  if (tpl) navs.forEach(function (nav) {
    var trigger = nav.querySelector('.nav__sub-trigger');
    var sub = tpl.content.firstElementChild.cloneNode(true);
    sub.id = 'submenu-' + (nav.id || 'hero');
    trigger.setAttribute('aria-controls', sub.id);
    nav.appendChild(sub);
    var tiles = Array.prototype.slice.call(sub.querySelectorAll('.submenu__tile'));
    var closeTimer = null;

    function cancelClose() { clearTimeout(closeTimer); }
    trigger.addEventListener('mouseenter', function () { cancelClose(); setSub(nav, true); });
    trigger.addEventListener('focus', function () { if (!suppressFocusOpen && trigger.matches(':focus-visible')) setSub(nav, true); });
    sub.addEventListener('mouseenter', cancelClose);
    nav.addEventListener('mouseleave', function () {
      cancelClose();
      closeTimer = setTimeout(function () { setSub(nav, false); }, 150);
    });
    // najechanie na inny element belki (EN, inne linki, Zarezerwuj) zamyka submenu
    nav.querySelectorAll('.nav__lang, .nav__links a:not(.nav__sub-trigger), .btn, .nav__logo').forEach(function (el) {
      el.addEventListener('mouseenter', function () { setSub(nav, false); });
    });
    nav.addEventListener('focusout', function (e) {
      if (!nav.contains(e.relatedTarget)) setSub(nav, false);
    });

    function activate(tile) { tiles.forEach(function (t) { t.classList.toggle('is-active', t === tile); }); }
    tiles.forEach(function (tile) {
      tile.addEventListener('mouseenter', function () { activate(tile); });
      tile.addEventListener('focus', function () { activate(tile); });
      tile.addEventListener('click', function () { setSub(nav, false); });
    });
    sub.addEventListener('mouseleave', function () { activate(null); });
  });

  if (dim) dim.addEventListener('click', closeAll);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = navs.filter(function (n) { return n.classList.contains('is-sub-open'); })[0];
    // fokus wraca na „Lokale”, ale nie może przy tym z powrotem otworzyć submenu
    if (open) { setSub(open, false); suppressFocusOpen = true; open.querySelector('.nav__sub-trigger').focus(); suppressFocusOpen = false; }
  });
  window.addEventListener('scroll', function () {
    if (anyOpen() && Math.abs(window.scrollY - openedAt) > 40) closeAll();
  }, { passive: true });
  desktop.addEventListener('change', closeAll);

  /* ── Paralaksa: tło hero przesuwa się wolniej niż strona ── */
  var heroEl = document.querySelector('.hero');
  var heroBg = document.querySelector('.hero__bg');
  var SPEED = 0.4; // 0 = tło stoi w miejscu jak strona, 1 = tło nieruchome względem okna
  if (heroEl && heroBg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var ticking = false;
    var parallax = function () {
      ticking = false;
      var y = Math.min(window.scrollY, heroEl.offsetHeight); // poza hero nie ma po co liczyć
      heroBg.style.transform = 'translate3d(0,' + (y * SPEED).toFixed(1) + 'px,0)';
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
    }, { passive: true });
    parallax();
  }

  /* ── Paralaksa zdjęcia w sekcji newslettera: tło przesuwa się wolniej niż strona, jak w hero.
        Zdjęcie jest wyższe od sekcji o tyle, ile może się przesunąć, żeby nie odsłonić krawędzi. ── */
  var nlSection = document.querySelector('.newsletter');
  var nlBg = document.querySelector('.newsletter__bg');
  var NL_SPEED = 0.25;
  if (nlSection && nlBg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var nlTicking = false;
    var nlSize = function () {
      var h = nlSection.offsetHeight;
      var range = Math.ceil(NL_SPEED * (window.innerHeight + h) / 2) + 2; // +2 px zapasu
      nlBg.style.top = -range + 'px';
      nlBg.style.height = (h + 2 * range) + 'px';
    };
    var nlMove = function () {
      nlTicking = false;
      var r = nlSection.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return; // poza ekranem nic nie liczymy
      var offset = (r.top + r.height / 2) - window.innerHeight / 2;
      nlBg.style.transform = 'translate3d(0,' + (-offset * NL_SPEED).toFixed(1) + 'px,0)';
    };
    window.addEventListener('scroll', function () {
      if (!nlTicking) { nlTicking = true; requestAnimationFrame(nlMove); }
    }, { passive: true });
    window.addEventListener('resize', function () { nlSize(); nlMove(); });
    nlSize();
    nlMove();
  }

  /* ── Godziny otwarcia (te same we wszystkich lokalach w makiecie) ── */
  var HOURS = [
    { label: 'Pn–czw', time: '8:00–22:00' },
    { label: 'Pt–sob', time: '8:00–23:00' },
    { label: 'Nd', time: '8:00–22:00' }
  ];

  document.querySelectorAll('[data-hours]').forEach(function (dl) {
    dl.innerHTML = HOURS.map(function (h) {
      return '<div><dt>' + h.label + '</dt><dd>' + h.time + '</dd></div>';
    }).join('');
  });

  /* ── Newsletter: walidacja i potwierdzenie (bez wysyłki) ── */
  var nl = document.getElementById('newsletter');
  if (nl) {
    var email = nl.elements.email;
    var consent = nl.elements.zgoda;
    var msg = document.getElementById('nl-msg');
    nl.addEventListener('submit', function (e) {
      e.preventDefault();
      var okEmail = email.checkValidity() && email.value.trim() !== '';
      var okConsent = consent.checked;
      email.parentElement.classList.toggle('is-invalid', !okEmail);
      consent.closest('.check').classList.toggle('is-invalid', !okConsent);
      msg.classList.toggle('is-error', !(okEmail && okConsent));
      if (!okEmail) { msg.textContent = 'Wpisz poprawny adres e-mail.'; email.focus(); return; }
      if (!okConsent) { msg.textContent = 'Zaznacz zgodę, żeby się zapisać.'; return; }
      msg.textContent = 'Dzięki! Odezwiemy się przy następnej okazji.';
      nl.reset();
    });
    email.addEventListener('input', function () { email.parentElement.classList.remove('is-invalid'); });
    consent.addEventListener('change', function () { consent.closest('.check').classList.remove('is-invalid'); });
  }

  /* ── Pola formularzy (wspólny wzór, style w strona-glowna.css):
     .is-filled trzyma etykietę u góry, gdy pole ma wartość (także po autouzupełnieniu); lista wyboru ma ją zawsze.
     .is-invalid: czerwona linia przy polu, które nie przeszło walidacji, znika przy poprawianiu. ── */
  function syncField(f) {
    var el = f.querySelector('input, textarea, select');
    if (el) f.classList.toggle('is-filled', el.tagName === 'SELECT' || !!el.value);
  }
  function syncFields(root) { (root || document).querySelectorAll('.field').forEach(syncField); }
  document.addEventListener('input', function (e) {
    var f = e.target.closest && e.target.closest('.field, .check');
    if (!f) return;
    f.classList.remove('is-invalid');
    if (f.classList.contains('field')) syncField(f);
  });
  document.addEventListener('change', function (e) {
    var f = e.target.closest && e.target.closest('.field, .check');
    if (!f) return;
    f.classList.remove('is-invalid');
    if (f.classList.contains('field')) syncField(f);
  });
  document.addEventListener('invalid', function (e) {
    var f = e.target.closest && e.target.closest('.field, .check');
    if (f) f.classList.add('is-invalid');
  }, true);
  document.addEventListener('reset', function (e) {
    var form = e.target;
    setTimeout(function () { form.querySelectorAll('select').forEach(function (s) { if (s.pickerRefresh) s.pickerRefresh(); }); syncFields(form); form.querySelectorAll('.is-invalid').forEach(function (x) { x.classList.remove('is-invalid'); }); }, 0);
  });
  window.addEventListener('load', function () { syncFields(); });
  syncFields();

  /* ── Własne pickery zamiast systemowych: lista wyboru (.field--select) i kalendarz (.field--date).
     Lista: przycisk w polu + panel z opcjami; prawdziwy <select> zostaje ukryty i trzyma wartość dla formularza.
     Data: pole tekstowe (dd.mm.rrrr) + panel z kalendarzem, tydzień od poniedziałku, dni przed „min” (domyślnie dziś)
     nieaktywne. Panel ma position: fixed, więc nie ucina go przewijane wnętrze popupu; przy przewinięciu strony się zamyka. ── */
  var MIESIACE = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
  var DNI = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'];
  var openPick = null; // { panel, field, anchor }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmtDate(d) { return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear(); }
  function parseDate(s) {
    var m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(s || '');
    if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
    m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); // atrybut min w formacie ISO
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function sameDay(a, b) { return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function closePick(focusBack) {
    if (!openPick) return;
    var p = openPick; openPick = null;
    p.panel.remove();
    p.field.classList.remove('is-open');
    p.anchor.setAttribute('aria-expanded', 'false');
    if (focusBack) p.anchor.focus();
  }
  function placePanel(panel, field) {
    var r = field.getBoundingClientRect();
    var h = panel.offsetHeight, w = panel.offsetWidth;
    var below = window.innerHeight - r.bottom;
    var top = (below >= h + 12 || below >= r.top) ? r.bottom + 6 : r.top - h - 6;
    var left = Math.min(r.left, window.innerWidth - w - 12);
    panel.style.top = Math.max(12, top) + 'px';
    panel.style.left = Math.max(12, left) + 'px';
  }
  function mountPanel(panel, field, anchor, fill) {
    closePick();
    // w otwartym <dialog> panel musi być w środku, inaczej leży pod warstwą okna
    (field.closest('dialog[open]') || document.body).appendChild(panel);
    if (fill) fill();
    placePanel(panel, field);
    field.classList.add('is-open');
    anchor.setAttribute('aria-expanded', 'true');
    openPick = { panel: panel, field: field, anchor: anchor };
  }
  function fire(el) {
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function enhanceSelect(select) {
    if (select.dataset.picker) return;
    select.dataset.picker = '1';
    var field = select.closest('.field');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'picker__value';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    select.classList.add('picker__native');
    select.parentNode.insertBefore(btn, select); // przycisk przed selectem: to on dostaje klik w etykietę
    function label() { btn.textContent = select.options[select.selectedIndex] ? select.options[select.selectedIndex].text : ''; }
    select.pickerRefresh = label;
    label();
    function open() {
      var list = document.createElement('ul');
      list.className = 'picker picker--list';
      list.setAttribute('role', 'listbox');
      list.style.minWidth = field.getBoundingClientRect().width + 'px';
      Array.prototype.forEach.call(select.options, function (o, i) {
        var li = document.createElement('li');
        li.setAttribute('role', 'option');
        li.tabIndex = -1;
        li.textContent = o.text;
        li.setAttribute('aria-selected', String(i === select.selectedIndex));
        li.addEventListener('click', function () { choose(i); });
        list.appendChild(li);
      });
      list.addEventListener('keydown', function (e) {
        var items = Array.prototype.slice.call(list.children);
        var i = items.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); items[Math.min(items.length - 1, i + 1)].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); items[Math.max(0, i - 1)].focus(); }
        else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
        else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i > -1) choose(i); }
        else if (e.key === 'Tab') { closePick(); }
      });
      mountPanel(list, field, btn);
      var sel = list.children[select.selectedIndex] || list.children[0];
      list.scrollTop = sel.offsetTop - list.clientHeight / 2 + sel.offsetHeight / 2;
      sel.focus({ preventScroll: true });
    }
    function choose(i) {
      select.selectedIndex = i;
      label();
      fire(select);
      closePick(true);
    }
    btn.addEventListener('click', function () { if (openPick && openPick.anchor === btn) closePick(); else open(); });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); }
    });
  }

  function enhanceDate(input) {
    if (input.dataset.picker) return;
    input.dataset.picker = '1';
    var field = input.closest('.field');
    input.type = 'text';
    input.setAttribute('inputmode', 'none'); // na telefonie bez klawiatury: datę wybiera się w kalendarzu
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('placeholder', 'dd.mm.rrrr');
    input.setAttribute('aria-haspopup', 'dialog');
    input.setAttribute('aria-expanded', 'false');
    input.classList.add('picker__date');
    function open() {
      var min = parseDate(input.getAttribute('min')) || new Date();
      min.setHours(0, 0, 0, 0);
      var chosen = parseDate(input.value);
      var view = new Date((chosen || min).getFullYear(), (chosen || min).getMonth(), 1);
      var cal = document.createElement('div');
      cal.className = 'picker picker--cal';
      cal.setAttribute('role', 'dialog');
      cal.setAttribute('aria-label', 'Wybierz datę');
      function render(focusDay) {
        var y = view.getFullYear(), m = view.getMonth();
        var first = (new Date(y, m, 1).getDay() + 6) % 7; // poniedziałek = 0
        var days = new Date(y, m + 1, 0).getDate();
        var today = new Date();
        var canPrev = new Date(y, m, 0) >= min;
        var html = '<div class="picker__head"><button type="button" class="picker__nav" data-d="-1" aria-label="Poprzedni miesiąc"' + (canPrev ? '' : ' disabled') + '>←</button>' +
          '<span class="picker__month">' + MIESIACE[m] + ' ' + y + '</span>' +
          '<button type="button" class="picker__nav" data-d="1" aria-label="Następny miesiąc">→</button></div>' +
          '<div class="picker__grid">' + DNI.map(function (d) { return '<span class="picker__dow">' + d + '</span>'; }).join('');
        for (var i = 0; i < first; i++) html += '<span></span>';
        for (var d = 1; d <= days; d++) {
          var date = new Date(y, m, d);
          var cls = 'picker__day' + (sameDay(date, chosen) ? ' is-selected' : '') + (sameDay(date, today) ? ' is-today' : '');
          html += '<button type="button" class="' + cls + '" data-day="' + d + '"' + (date < min ? ' disabled' : '') + ' tabindex="-1">' + d + '</button>';
        }
        cal.innerHTML = html + '</div>';
        var target = cal.querySelector('[data-day="' + focusDay + '"]:not([disabled])') || cal.querySelector('.is-selected') || cal.querySelector('.picker__day:not([disabled])');
        if (target) { target.tabIndex = 0; target.focus({ preventScroll: true }); }
      }
      cal.addEventListener('click', function (e) {
        var nav = e.target.closest('.picker__nav');
        if (nav) { view.setMonth(view.getMonth() + +nav.dataset.d); render(); placePanel(cal, field); return; }
        var day = e.target.closest('.picker__day');
        if (day && !day.disabled) {
          input.value = fmtDate(new Date(view.getFullYear(), view.getMonth(), +day.dataset.day));
          fire(input);
          closePick(true);
        }
      });
      cal.addEventListener('keydown', function (e) {
        var day = document.activeElement.closest && document.activeElement.closest('.picker__day');
        if (!day) return;
        var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (!step) return;
        e.preventDefault();
        var n = new Date(view.getFullYear(), view.getMonth(), +day.dataset.day + step);
        if (n < min) return;
        if (n.getMonth() !== view.getMonth()) { view = new Date(n.getFullYear(), n.getMonth(), 1); render(n.getDate()); placePanel(cal, field); }
        else { day.tabIndex = -1; render(n.getDate()); }
      });
      // najpierw dni, potem pomiar i położenie: wysokość kalendarza decyduje, czy panel otworzy się w górę
      mountPanel(cal, field, input, function () { render(chosen && chosen.getMonth() === view.getMonth() ? chosen.getDate() : null); });
    }
    input.addEventListener('click', function () { if (!(openPick && openPick.anchor === input)) open(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); return; }
      if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); input.value = ''; fire(input); return; }
      if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) e.preventDefault(); // bez wpisywania z klawiatury
    });
    input.addEventListener('paste', function (e) { e.preventDefault(); });
  }

  function enhancePickers(root) {
    (root || document).querySelectorAll('.field--select select').forEach(enhanceSelect);
    (root || document).querySelectorAll('.field--date input').forEach(enhanceDate);
  }
  // Escape zamyka panel (a nie całe okno dialogowe), klik obok i przewinięcie też
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openPick) { e.preventDefault(); e.stopPropagation(); closePick(true); }
  }, true);
  document.addEventListener('pointerdown', function (e) {
    if (openPick && !openPick.panel.contains(e.target) && !openPick.field.contains(e.target)) closePick();
  });
  document.addEventListener('scroll', function (e) {
    if (openPick && !openPick.panel.contains(e.target)) closePick();
  }, true);
  window.addEventListener('resize', function () { closePick(); });
  enhancePickers();

  /* ── Popup rezerwacji: przyciski „Zarezerwuj” ([data-rezerwuj]) i „Rezerwacja” w kartach lokali ([data-book]).
     Układ wzorowany na lupopasta.com: najpierw rodzaj rezerwacji, potem stolik do 7 osób. Makieta bez wysyłki. ── */
  var LOKALE = [
    ['Żurawia', 'Śródmieście, Żurawia 6/12'],
    ['Browary Warszawskie', 'Wola, Krochmalna 61'],
    ['Ochota', 'Filtrowa 64'],
    ['Żoliborz', 'Jana Jeziorańskiego 1']
  ];
  // Lokale z prawdziwym formularzem Mój Stolik (iframe z motywem „baken”); Żurawia nie ma jeszcze kodu, zostaje makietą.
  // Wysokość iframe ustawia skrypt plugin-embed.js (1000 px to tylko wartość początkowa).
  var MOJSTOLIK = {
    'Browary Warszawskie': {
      src: 'https://mojstolik.pl/pl/restaurant/baken/d524ff94f843b6a2d0a795ad353db7ba/?plugin=true&style=baken&autoHeight=true',
      title: 'Rezerwacja stolika — BAKEN Browary Warszawskie'
    },
    'Ochota': {
      src: 'https://mojstolik.pl/pl/restaurant/baken-ochota/4ee6a5f2586db3ea17160a358110e16f/?plugin=true&style=baken&autoHeight=true',
      title: 'Rezerwacja stolika — BAKEN Ochota'
    },
    'Żoliborz': {
      src: 'https://mojstolik.pl/pl/restaurant/baken-zoliborz/c30fc2d71dccd7de6cb3af8f62d8772/?plugin=true&style=baken&autoHeight=true',
      title: 'Rezerwacja stolika — BAKEN Żoliborz'
    }
  };
  var MOJSTOLIK_ORIGIN = 'https://mojstolik.pl';
  function measureFrame(frame) {
    if (frame.contentWindow) frame.contentWindow.postMessage({ type: 'mojstolik:plugin:measure' }, MOJSTOLIK_ORIGIN);
  }
  // Wspólny skrypt dostawcy: raz na stronę, dopiero przy pierwszym otwarciu popupu
  function loadMojstolikScript(onload) {
    if (document.querySelector('script[src="' + MOJSTOLIK_ORIGIN + '/plugin-embed.js"]')) return;
    var sc = document.createElement('script');
    sc.src = MOJSTOLIK_ORIGIN + '/plugin-embed.js';
    sc.defer = true;
    sc.onload = onload;
    document.body.appendChild(sc);
  }
  var GODZINY = ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '16:30', '17:30', '18:00', '19:00', '20:00', '21:00'];
  var rez = null;
  function buildRez() {
    rez = document.createElement('dialog');
    rez.className = 'rez';
    rez.setAttribute('aria-labelledby', 'rez-title');
    rez.innerHTML =
      '<div class="rez__inner">' +
        '<div class="rez__top">' +
          '<button class="rez__back" type="button" hidden>← Wróć</button>' +
          '<button class="rez__close" type="button" aria-label="Zamknij">×</button>' +
        '</div>' +
        '<section class="rez__step" data-step="wybor">' +
          '<h2 class="rez__title" id="rez-title">Rezerwacja</h2>' +
          '<div class="rez__opts">' +
            '<button class="rez__opt" type="button" data-go="stolik"><span class="rez__opt-name">Do 7 osób</span><span class="rez__opt-arrow" aria-hidden="true">→</span></button>' +
            '<button class="rez__opt" type="button" data-go="zapytanie" data-title="Powyżej<br />7 osób"><span class="rez__opt-name">Powyżej 7 osób</span><span class="rez__opt-arrow" aria-hidden="true">→</span></button>' +
            '<button class="rez__opt" type="button" data-go="zapytanie" data-title="Event<br />i wynajem"><span class="rez__opt-name">Event i wynajem</span><span class="rez__opt-arrow" aria-hidden="true">→</span></button>' +
          '</div>' +
          '<div class="rez__info">' +
            '<p>Weekendowe śniadania bez rezerwacji, zapraszamy z ulicy.<br />Wieczory: rezerwacje od 16:30.</p>' +
            // telefon jak w pozostałych makietach: do uzupełnienia
            '<p>Codziennie od 8:00<br /><a href="tel:+48000000000">+48 000 000 000</a></p>' +
          '</div>' +
        '</section>' +
        '<section class="rez__step" data-step="stolik" hidden>' +
          '<h2 class="rez__title">Stolik<br />do 7 osób</h2>' +
          '<form class="rez__form" novalidate>' +
            '<fieldset class="rez__lokale"><legend class="field-legend">Lokal</legend>' +
              LOKALE.map(function (l, i) {
                return '<label class="rez__lokal"><input type="radio" name="lokal" value="' + l[0] + '"' + (i === 0 ? ' checked' : '') + ' /><span>' + l[0] + '<small>' + l[1] + '</small></span></label>';
              }).join('') +
            '</fieldset>' +
            '<div class="rez__embed" hidden></div>' +
            '<div class="rez__fields">' +
              '<label class="field field--date"><span class="field__label">Data</span><input name="data" type="date" required /></label>' +
              '<label class="field field--select is-filled"><span class="field__label">Godzina</span><select name="godzina">' + GODZINY.map(function (g) { return '<option' + (g === '18:00' ? ' selected' : '') + '>' + g + '</option>'; }).join('') + '</select></label>' +
              '<label class="field field--select is-filled"><span class="field__label">Osoby</span><select name="osoby">' + [1, 2, 3, 4, 5, 6, 7].map(function (n) { return '<option' + (n === 2 ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' +
            '</div>' +
            '<p class="rez__note">Stolik bez rezerwacji? Zajrzyj do nas, posadzimy Cię, jeśli będzie wolne miejsce.</p>' +
            '<button class="form-send" type="submit"><span>Zarezerwuj</span><span aria-hidden="true">→</span></button>' +
            '<p class="form-msg" role="status"></p>' +
          '</form>' +
        '</section>' +
        '<section class="rez__step" data-step="zapytanie" hidden>' +
          '<h2 class="rez__title" id="rez-zap-title"></h2>' +
          '<form class="rez__form" novalidate>' +
            '<div class="fields">' +
              '<div class="field-pair">' +
                '<label class="field"><span class="field__label">Imię i nazwisko</span><input name="imie" autocomplete="name" required /></label>' +
                '<label class="field"><span class="field__label">Telefon</span><input name="tel" type="tel" autocomplete="tel" /></label>' +
              '</div>' +
              '<label class="field"><span class="field__label">E-mail</span><input name="email" type="email" autocomplete="email" required /></label>' +
              '<div class="field-pair">' +
                '<label class="field field--date"><span class="field__label">Data</span><input name="data" type="date" /></label>' +
                '<label class="field"><span class="field__label">Liczba osób</span><input name="osoby" type="number" min="1" inputmode="numeric" placeholder="np. 30" /></label>' +
              '</div>' +
              '<label class="field field--area"><span class="field__label">Opisz, co planujesz</span><textarea name="opis" rows="4"></textarea></label>' +
            '</div>' +
            '<label class="check"><input type="checkbox" name="zgoda" required /><span class="check__box" aria-hidden="true"></span><span>Zgadzam się na przetwarzanie danych zgodnie z polityką prywatności.</span></label>' +
            '<button class="form-send" type="submit"><span>Wyślij zapytanie</span><span aria-hidden="true">→</span></button>' +
            '<p class="form-msg" role="status"></p>' +
          '</form>' +
        '</section>' +
      '</div>';
    document.body.appendChild(rez);
    enhancePickers(rez);

    var back = rez.querySelector('.rez__back');
    var form = rez.querySelector('[data-step="stolik"] .rez__form');
    var msg = form.querySelector('.form-msg');
    var zap = rez.querySelector('[data-step="zapytanie"] .rez__form');
    var zapMsg = zap.querySelector('.form-msg');
    var embed = form.querySelector('.rez__embed');
    var frames = {};
    // Lokal z Mój Stolik: zamiast pól makiety pokaż jego iframe (tworzony raz, przy pierwszym wyborze)
    function syncLokal() {
      var lokal = form.elements.lokal.value;
      var cfg = MOJSTOLIK[lokal];
      form.classList.toggle('is-embed', !!cfg);
      embed.hidden = !cfg;
      Object.keys(frames).forEach(function (k) { frames[k].hidden = k !== lokal; });
      if (!cfg) return;
      if (!frames[lokal]) {
        var frame = document.createElement('iframe');
        frame.setAttribute('data-mojstolik-auto-height', '');
        frame.src = cfg.src;
        frame.title = cfg.title;
        frame.style.cssText = 'display:block;width:100%;height:1000px;margin:0;border:0;background:#ffffff;';
        frame.addEventListener('load', function () { measureFrame(frame); });
        embed.appendChild(frame);
        frames[lokal] = frame;
      } else {
        measureFrame(frames[lokal]);
      }
    }
    rez.syncLokal = syncLokal;
    form.querySelectorAll('input[name="lokal"]').forEach(function (r) { r.addEventListener('change', syncLokal); });
    // skrypt mógł dojść po załadowaniu iframe: zmierz jeszcze raz
    loadMojstolikScript(function () { Object.keys(frames).forEach(function (k) { measureFrame(frames[k]); }); });
    try { form.elements.data.min = zap.elements.data.min = new Date().toISOString().slice(0, 10); } catch (e) {}

    rez.show = function (step) {
      rez.querySelectorAll('.rez__step').forEach(function (s) {
        var on = s.dataset.step === step;
        s.hidden = !on;
        s.classList.remove('is-entering');
        if (on) { void s.offsetWidth; s.classList.add('is-entering'); }
      });
      back.hidden = step === 'wybor';
      rez.querySelector('.rez__inner').scrollTop = 0;
    };
    rez.querySelector('[data-go="stolik"]').addEventListener('click', function () { rez.show('stolik'); syncLokal(); });
    back.addEventListener('click', function () { rez.show('wybor'); });
    rez.querySelector('.rez__close').addEventListener('click', function () { rez.close(); });
    rez.addEventListener('click', function (e) { if (e.target === rez) rez.close(); }); // klik w tło
    rez.querySelectorAll('[data-go="zapytanie"]').forEach(function (b) {
      b.addEventListener('click', function () {
        rez.querySelector('#rez-zap-title').innerHTML = b.dataset.title;
        zap.elements.osoby.min = b.textContent.indexOf('7') !== -1 ? '8' : '1'; // „Powyżej 7 osób”: od 8
        rez.show('zapytanie');
      });
    });
    zap.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!zap.checkValidity()) { zap.reportValidity(); return; }
      zapMsg.textContent = 'Dziękujemy! To makieta: tutaj zapytanie trafi do zespołu eventów.';
      zap.reset();
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      msg.textContent = 'To makieta: tu widget Mój Stolik potwierdzi rezerwację (' + form.elements.lokal.value + ', ' +
        form.elements.data.value + ', ' + form.elements.godzina.value + ', ' + form.elements.osoby.value + ' os.).';
    });
    rez.addEventListener('close', function () { msg.textContent = ''; zapMsg.textContent = ''; });
  }
  function openRez(lokal) {
    if (!rez) buildRez();
    if (typeof rez.showModal !== 'function') { window.location.href = 'index.html#lokale'; return; }
    closeAll(); // zamknij submenu Lokale, jeśli jest otwarte
    if (lokal) {
      var radio = rez.querySelector('input[name="lokal"][value="' + lokal + '"]');
      if (radio) radio.checked = true;
      rez.show('stolik');
      rez.syncLokal();
    } else {
      rez.show('wybor');
    }
    syncFields(rez);
    rez.showModal();
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-rezerwuj], [data-book]');
    if (!t || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    openRez(t.dataset.book || null);
  });

  /* ── Okno zapytania / rezerwacji (makieta) ── */
  var dialog = document.getElementById('zapytanie');
  if (dialog && typeof dialog.showModal === 'function') {
    var title = document.getElementById('zap-title');
    var form = document.getElementById('zap-form');
    function open(heading, lokal) {
      title.textContent = heading;
      if (lokal) form.elements.lokal.value = lokal;
      dialog.showModal();
    }
    document.querySelectorAll('[data-dialog="zapytanie"]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); open('Zapytanie'); });
    });
    // linki „Rezerwacja” w kartach lokali otwierają popup rezerwacji (niżej)
    form.addEventListener('submit', function (e) {
      if (e.submitter && e.submitter.value === 'send' && !form.checkValidity()) {
        e.preventDefault();
        form.reportValidity();
      }
    });
    dialog.addEventListener('close', function () {
      if (dialog.returnValue === 'send') {
        alert('To makieta: tutaj pojawi się potwierdzenie wysłania.');
        form.reset();
      }
    });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  }
})();
