/* BAKEN — „Menu”: zakładki części karty (Poranki, Wieczory…) i wybór lokalu.
   Wybór lokalu podmienia dania Poranków i Wieczorów (dla Browarów i Żoliborza treść przykładowa). */
(function () {
  'use strict';

  // Zakładki: klik, strzałki góra/dół i lewo/prawo, Home/End
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.mtab'));
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next, true); }
    });
  });

  // Wybór lokalu: Żurawia ma kartę z HTML (makieta + PDF), pozostałe lokale
  // mają PRZYKŁADOWE dania Poranków i Wieczorów (treść zastępcza, do podmiany).
  var D = function (n, p, d) { return { n: n, p: p, d: d }; };
  var KARTY = {
    browary: {
      poranki: [
        D('Jajka po turecku', '39 zł', 'jogurt czosnkowy, jajka w koszulce, masło chilli, koperek, grzanka z chleba BAKEN'),
        D('Talerzyk kopenhaski', '34 zł', 'chleb BAKEN, kremowe masło ze Strzałkowa, jajko na miękko, Gouda z BioBazaru, domowa konfitura'),
        D('Grzanka z awokado', '37 zł', 'chleb BAKEN, awokado, piklowana cebulka, jajko 6 minutowe, chrupiący olej chilli'),
        D('Chamski tost', '40 zł', 'chleb BAKEN, Gouda holenderska, szynka z Hali Mirowskiej, ser Emilgrana, domowy ketchup'),
        D('Owsianka z gruszką', '29 zł', 'owsianka na mleku, pieczona gruszka, karmel solony, prażone orzechy laskowe'),
        D('Szakszuka', '38 zł', 'pomidory, papryka, jajka, feta, kolendra, chleb BAKEN')
      ],
      wieczory: [
        D('Tatar z antrykotu wołowego', '39 zł', 'karmelizowana cebula, chrupiący ziemniak'),
        D('Kanapeczki BAKEN', '28 zł', 'tapenada, labneh z konfitowanym czosnkiem, pâté grzybowe, pan con tomate'),
        D('Pieczony kalafior', '34 zł', 'masło brązowe, migdały, kapary, natka pietruszki'),
        D('Pierś z kaczki', '52 zł', 'puree z pietruszki, wiśnie, sos z czerwonego wina'),
        D('Burrata', '47 zł', 'od Bianca mozzarella, pomidory od Majlertów, oliwa ziołowa')
      ]
    },
    ochota: null, // karta z PDF „OCHOTA MENU BEZ ALKO” jest w HTML (Żurawia ma tę samą)
    zoliborz: {
      poranki: [
        D('Grzanka z pstrągiem', '41 zł', 'chleb BAKEN, pstrąg z Zielenicy, twarożek ziołowy, jajko 7 minutowe, ogórek gruntowy'),
        D('Placuszki maślankowe', '33 zł', 'maślanka, konfitura z czarnej porzeczki, kwaśna śmietana, mięta'),
        D('Jajecznica na maśle', '32 zł', 'jajka od szczęśliwych kur, szczypiorek, chleb BAKEN, masło'),
        D('Słona owsianka po azjatycku', '29 zł', 'bulion grzybowy, smażone boczniaki, jajko 6 minutowe, olej chilli'),
        D('Kanapka z pastrami', '42 zł', 'chleb żytni BAKEN, pastrami, kiszona kapusta, musztarda, ser')
      ],
      wieczory: [
        D('Ciepły ser Blue Jersey', '39 zł', 'od Pawła Rudzińskiego, palone masło, chrupiąca szałwia'),
        D('Pierogi z kaszanką', '36 zł', 'cebula, jabłko, majeranek, kwaśna śmietana'),
        D('Ryba dnia', '54 zł', 'sos beurre blanc, sezonowe warzywa od Majlertów'),
        D('Skrzydełka z kurczaka', '32 zł', 'słodko kwaśna glazura, bazylia tajska, pieprz syczuański')
      ]
    }
  };

  var esc = function (t) { var e = document.createElement('span'); e.textContent = t; return e.innerHTML; };
  var listy = {};
  ['poranki', 'wieczory'].forEach(function (k) {
    var ul = document.querySelector('#panel-' + k + ' .dishes');
    if (ul) listy[k] = { ul: ul, oryginal: ul.innerHTML };
  });
  var items = document.querySelector('.menu-items');

  function pokaz(lokal) {
    var karta = KARTY[lokal];
    Object.keys(listy).forEach(function (k) {
      var l = listy[k];
      l.ul.innerHTML = karta && karta[k]
        ? karta[k].map(function (x) {
            return '<li class="dish"><div class="dish__row"><h3 class="dish__name">' + esc(x.n) +
              '</h3><p class="dish__price">' + esc(x.p) + '</p></div><p class="dish__desc">' + esc(x.d) + '</p></li>';
          }).join('')
        : l.oryginal;
    });
  }

  var timer = null;
  var lokale = Array.prototype.slice.call(document.querySelectorAll('.lokpick__btn'));
  lokale.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-pressed') === 'true') return;
      lokale.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      // krótkie wygaszenie, żeby było widać, że karta się przeładowała
      clearTimeout(timer);
      items.classList.add('is-switching');
      timer = setTimeout(function () {
        pokaz(btn.dataset.lokal);
        items.classList.remove('is-switching');
      }, 200);
    });
  });
})();
