/*
 * Kropka-słońce na nieboskłonie.
 * Postęp scrolla (0 → 1) przesuwa kropkę po łuku: wschodzi spod linii horyzontu
 * po lewej, w połowie drogi jest w zenicie (12:00), zachodzi pod linię po prawej.
 */
(function () {
  const sky = document.querySelector(".sky");
  if (!sky) return;
  const sun = sky.querySelector(".sun");
  const label = sky.querySelector(".sun__time");

  // Godziny: start → połowa (zawsze 12:00) → koniec. Pierwsza i druga połowa
  // mogą mieć inną długość — np. 09→12 i 12→23 (godziny otwarcia).
  const START_MIN = 9 * 60;
  const NOON_MIN = 12 * 60;
  const END_MIN = 23 * 60;
  // Godzina startu/końca pada, gdy kropka jest tyle px nad linią (tuż przed zejściem pod nią).
  // Niżej, pod linią, zegar stoi na 09:00 / 23:00.
  const EDGE_ABOVE = 32;

  const DOT = 16;     // średnica kropki
  const LABEL_H = 20; // etykieta (15px) + odstęp (5px) nad kropką
  const SINK = LABEL_H + DOT; // środek kropki tak głęboko pod linią, że chowa się też etykieta

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = (n) => String(n).padStart(2, "0");

  // Słońce zamienia się w księżyc między tymi godzinami (wieczór).
  const MOON_FROM = 17 * 60;
  const MOON_TO = 19 * 60;

  function minutesFor(t) {
    return t <= 0.5
      ? START_MIN + (NOON_MIN - START_MIN) * (t / 0.5)
      : NOON_MIN + (END_MIN - NOON_MIN) * ((t - 0.5) / 0.5);
  }

  function formatTime(min) {
    const m = Math.round(min);
    return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  }

  // Postęp: t = 0, gdy linia horyzontu wchodzi na 90% wysokości ekranu,
  // t = 1, gdy górna krawędź nieboskłonu dochodzi do 8% — cały łuk jest widoczny.
  function progress() {
    const vh = window.innerHeight;
    const horizon = sky.getBoundingClientRect().bottom;
    const start = vh * 0.9;
    const end = sky.offsetHeight + vh * 0.08;
    return clamp((start - horizon) / (start - end), 0, 1);
  }

  let last = -1;
  function render() {
    const t = progress();
    if (Math.abs(t - last) < 0.0005) return;
    last = t;

    const w = sky.clientWidth;
    const h = sky.clientHeight;
    // Łuk (pół-elipsa) o środku SINK pod linią: start i koniec są ukryte pod horyzontem.
    const lift = h - LABEL_H - DOT / 2 - 4;  // wysokość zenitu nad linią
    const a = t * Math.PI;

    const cx = w / 2 - Math.cos(a) * (w / 2 - DOT);
    const y = h + SINK - Math.sin(a) * (lift + SINK); // linia horyzontu = h

    sun.style.transform =
      `translate(${cx - sun.offsetWidth / 2}px, ${y - LABEL_H - DOT / 2}px)`;
    // u: 0 przy wschodzie (kropka EDGE_ABOVE nad linią), 0.5 w zenicie, 1 przy zachodzie
    const tEdge = Math.asin(Math.min(1, (SINK + EDGE_ABOVE) / (lift + SINK))) / Math.PI;
    const u = clamp((t - tEdge) / (1 - 2 * tEdge), 0, 1);
    const min = minutesFor(u);
    label.textContent = formatTime(min);
    // 0 = pełne słońce, 1 = sierp księżyca (steruje maską w CSS)
    const moon = clamp((min - MOON_FROM) / (MOON_TO - MOON_FROM), 0, 1);
    sun.style.setProperty("--moon", moon.toFixed(3));
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; render(); });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => { last = -1; onScroll(); });
  render();
})();
