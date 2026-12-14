/* BAKEN — „O nas”: oś czasu „Jak rośliśmy” przesuwa się w bok, gdy przewijasz stronę w dół.
   Sekcja dostaje dodatkową wysokość równą drodze kart w bok; jej treść stoi przypięta (sticky)
   pod nawigacją, a przesunięcie kart wynika z postępu przewijania przez tę sekcję.
   Gdy treść nie mieści się w oknie albo system ogranicza ruch, zostaje zwykłe przewijanie w bok. */
(function () {
  'use strict';

  var section = document.getElementById('historia');
  if (!section) return;
  var pin = section.querySelector('.historia__pin');
  var track = section.querySelector('.timeline');
  var NAV_H = 61; // wysokość białej nawigacji (top w .historia__pin)
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mobile = window.matchMedia('(max-width: 999px)'); // na telefonie oś czasu przewija się palcem (2187:2383)
  var distance = 0;
  var ticking = false;

  function layout() {
    section.classList.remove('is-pinned');
    section.style.height = '';
    track.style.transform = '';
    var available = window.innerHeight - NAV_H;
    var last = track.lastElementChild.getBoundingClientRect();
    var padRight = parseFloat(getComputedStyle(pin).paddingRight) || 0;
    // ile karty muszą przejechać, żeby ostatnia skończyła się przy prawym marginesie strony
    distance = Math.max(0, Math.ceil(last.right + track.scrollLeft - (window.innerWidth - padRight)));
    if (reduced.matches || mobile.matches || distance === 0 || pin.offsetHeight > available) return;
    section.classList.add('is-pinned');
    section.style.height = (available + distance) + 'px'; // przypięty blok ma wysokość okna pod nawigacją
    track.scrollLeft = 0;
    move();
  }

  function move() {
    ticking = false;
    if (!section.classList.contains('is-pinned')) return;
    var travelled = NAV_H - section.getBoundingClientRect().top;
    var p = Math.min(1, Math.max(0, travelled / distance));
    track.style.transform = 'translate3d(' + (-p * distance).toFixed(1) + 'px,0,0)';
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(move); }
  }, { passive: true });
  window.addEventListener('resize', layout);
  if (reduced.addEventListener) reduced.addEventListener('change', layout);
  window.addEventListener('load', layout); // po wczytaniu fontów i zdjęć wysokości są ostateczne
  layout();
})();
