/* BAKEN — strona lokalu: status otwarcia w hero, dzisiejszy wiersz godzin, makieta widgetu rezerwacji. */
(function () {
  'use strict';

  /* Godziny Browarów (jak w sekcji informacji): codziennie od 8:00, pt–sb do 23:00, pozostałe dni do 22:00 */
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

  function update() {
    var now = warsawNow();
    document.querySelectorAll('#lk-hours [data-days]').forEach(function (row) {
      row.classList.toggle('is-today', row.dataset.days.split(' ').indexOf(String(now.day)) !== -1);
    });
    var status = document.getElementById('lk-status');
    var text = document.getElementById('lk-status-text');
    if (!status || !text) return;
    var t = now.hour + now.minute / 60;
    var open = t >= OPEN && t < CLOSE[now.day];
    status.classList.toggle('is-open', open);
    text.textContent = open ? 'Otwarte do ' + CLOSE[now.day] + ':00' : 'Zamknięte, otwieramy o ' + OPEN + ':00';
    status.hidden = false;
  }
  try { update(); setInterval(update, 60000); } catch (e) { /* zostają same godziny */ }

  /* Makieta widgetu Mój Stolik: bez wysyłki, tylko potwierdzenie */
  var form = document.getElementById('lk-widget');
  if (form) {
    var msg = document.getElementById('lk-widget-msg');
    var date = form.elements.data;
    try { date.min = new Date().toISOString().slice(0, 10); } catch (e) {}
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      msg.textContent = 'To makieta: tu widget Mój Stolik potwierdzi rezerwację (' + form.elements.osoby.value + ' os., ' + date.value + ', ' + form.elements.godzina.value + ').';
    });
  }
})();
