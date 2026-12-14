/* BAKEN — strona lokalu: status otwarcia, zakładki menu, makieta widgetu rezerwacji */
(function () {
  'use strict';

  /* ── Godziny: wyróżnij dzisiejszy wiersz i pokaż, czy lokal jest otwarty ── */
  var OPEN = 8;
  var CLOSE = { 0: 22, 1: 22, 2: 22, 3: 22, 4: 22, 5: 23, 6: 23 }; // 0 = niedziela

  function warsawNow() {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Warsaw', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
    var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return { day: days.indexOf(get('weekday')), hour: Number(get('hour')) % 24, minute: Number(get('minute')) };
  }

  function updateStatus() {
    var now = warsawNow();
    document.querySelectorAll('#hours [data-days]').forEach(function (row) {
      row.classList.toggle('is-today', row.dataset.days.split(' ').indexOf(String(now.day)) !== -1);
    });
    var status = document.getElementById('status');
    var text = document.getElementById('status-text');
    if (!status || !text) return;
    var t = now.hour + now.minute / 60;
    var isOpen = t >= OPEN && t < CLOSE[now.day];
    status.classList.toggle('is-open', isOpen);
    text.textContent = isOpen
      ? 'Otwarte do ' + CLOSE[now.day] + ':00'
      : 'Zamknięte, otwieramy o ' + OPEN + ':00';
    status.hidden = false;
  }
  try { updateStatus(); setInterval(updateStatus, 60000); } catch (e) { /* zostaje sama tabela godzin */ }

  /* ── Zakładki menu ── */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      selectTab(tabs[(i + d + tabs.length) % tabs.length], true);
    });
  });

  /* ── Makieta widgetu Mój Stolik ── */
  var form = document.getElementById('widget');
  if (form) {
    var date = document.getElementById('w-date');
    var time = document.getElementById('w-time');
    var guests = document.getElementById('w-guests');
    var summary = document.getElementById('w-summary');
    var MIN = 1, MAX = 7;

    var today = new Date();
    var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    date.min = iso;
    date.value = iso;

    function plural(n) { return n === 1 ? 'osoby' : 'osób'; }
    function render() {
      var n = Number(guests.value);
      var d = date.value ? new Date(date.value + 'T12:00').toLocaleDateString('pl-PL', { weekday: 'long', day: 'numeric', month: 'long' }) : '';
      summary.textContent = 'Stolik dla ' + n + ' ' + plural(n) + (d ? ', ' + d : '') + ', ' + time.value + '.';
      form.querySelector('[data-step="-1"]').disabled = n <= MIN;
      form.querySelector('[data-step="1"]').disabled = n >= MAX;
    }
    form.querySelectorAll('[data-step]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        guests.value = Math.min(MAX, Math.max(MIN, Number(guests.value) + Number(btn.dataset.step)));
        render();
      });
    });
    date.addEventListener('change', render);
    time.addEventListener('change', render);
    form.addEventListener('submit', function (e) {
      e.preventDefault(); // docelowo obsługuje to osadzony widget Mój Stolik
      summary.textContent = 'To makieta: tutaj pojawi się potwierdzenie z widgetu Mój Stolik.';
    });
    render();
  }
})();
