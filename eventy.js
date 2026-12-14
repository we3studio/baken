/* BAKEN — „Eventy & Catering”: kolumna zdjęć okazji, galeria (strzałki i przeciąganie), formularz briefu (makieta). */
(function () {
  'use strict';

  // Nawigacja: białe tło i czarny tekst, gdy strona zjedzie z samej góry
  var nav = document.querySelector('.nav--fix');
  if (nav) {
    var solid = function () { nav.classList.toggle('is-solid', window.scrollY > 10); };
    window.addEventListener('scroll', solid, { passive: true });
    solid();
  }

  // Okazje: zdjęcia stoją w kolumnie; najechanie albo klik przesuwa kolumnę do zdjęcia wybranej okazji
  var stack = document.querySelector('.ev-okazje__stack');
  var okazje = Array.prototype.slice.call(document.querySelectorAll('.okazja'));
  okazje.forEach(function (b, i) {
    var wybierz = function () {
      okazje.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      if (stack) stack.style.transform = 'translateY(' + (-100 * i) + '%)';
    };
    b.addEventListener('mouseenter', wybierz);
    b.addEventListener('click', wybierz);
  });

  // Galeria: strzałki przewijają o szerokość okna minus margines, myszą można przeciągać
  var track = document.getElementById('galeria');
  var prev = document.querySelector('.ev-galeria__btn--prev');
  var next = document.querySelector('.ev-galeria__btn--next');
  if (track && prev && next) {
    var step = function () { return Math.max(300, track.clientWidth * 0.7); };
    prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
    var arrows = function () {
      prev.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
    };
    track.addEventListener('scroll', arrows, { passive: true });
    window.addEventListener('resize', arrows);
    window.addEventListener('load', arrows); // szerokość toru zależy od wczytanych zdjęć
    arrows();

    var startX = 0, startLeft = 0, dragging = false;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return; // dotyk przewija natywnie
      dragging = true; startX = e.clientX; startLeft = track.scrollLeft;
      track.classList.add('is-dragging');
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointermove', function (e) {
      if (dragging) track.scrollLeft = startLeft - (e.clientX - startX);
    });
    var stop = function () { dragging = false; track.classList.remove('is-dragging'); };
    track.addEventListener('pointerup', stop);
    track.addEventListener('pointercancel', stop);
  }

  // Formularz briefu: makieta, bez wysyłki
  var form = document.getElementById('brief-form');
  if (form) {
    var msg = document.getElementById('brief-msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // pola i zgoda z błędem dostają .is-invalid w strona-glowna.js (zdarzenie „invalid”)
      if (!form.checkValidity()) { form.reportValidity(); return; }
      msg.textContent = 'Dziękujemy! To makieta: tutaj zapytanie trafi do zespołu eventów.';
      form.reset();
    });
  }
})();
