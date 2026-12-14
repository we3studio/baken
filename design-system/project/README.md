# BAKEN

Piekarnia, bistro i bar z winem. Cztery lokale w Warszawie: Żurawia, Browary Warszawskie, Ochota, Żoliborz.

Ten system opisuje dwie strony z Figmy: stronę główną („design v1 · Copenhagen editorial”) i stronę lokalu (przykład: Browary Warszawskie). Kierunek: skandynawski magazyn. Duże zdjęcia jedzenia i wnętrz, czarny grotesk wersalikami, białe tło, cienkie ciepłe linie zamiast ramek. Jedynym kolorem akcji jest czysty niebieski na przycisku rezerwacji w nawigacji.

## Zasady treści

- **Głos.** Krótko, ciepło, konkretnie. Zdania opisują porę dnia i to, co pachnie, a nie ofertę. „Rano pachnie chlebem prosto z pieca i pierwszą kawą.”
- **Nagłówki sekcji** to jedna lub dwie linie pisane jak zdanie, zwykle z kropką: „Cztery miejsca, każde trochę inne.”, „Na wynos i na prezent.”, „Zarezerwuj stolik.” Sekcję menu otwiera jedno słowo: „Menu”. Zawsze wersalikami (`text-transform: uppercase`), w treści zwykłą pisownią.
- **Linki akcji** to czasownik + rzecz albo sama rzecz, wersalikami: „Zobacz lokal”, „Rezerwacja”, „Wyznacz trasę”, „Pobierz PDF”. Bez strzałek, poza „Zapisz się →” w newsletterze i „↓” przy polach wyboru.
- **Godziny** w kartach lokali zwartym zapisem: `Pn–czw 8:00–22:00`, `Pt–sob 8:00–23:00`, `Nd 8:00–22:00` (wielka litera, półpauza bez spacji). Telefon `+ 48 564 843 434`.
- **Ceny** `34 zł`, ze spacją i małym „zł”.
- **Menu.** Nazwa dania zwykłą pisownią („Grzanka z pstrągiem”), pod nią składniki małą literą po przecinku. Grupy dodatków mają etykietę wersalikami: „Dodaj”, „Słodkie”. Przy zakładce pory dnia stoją godziny serwowania: „8 – 16”.
- **Dwujęzyczność.** Przełącznik `EN` w lewym górnym rogu; polski jest domyślny.

## Fundamenty wizualne

**Kolor.** Trzy neutralne i jeden sygnał. `ink` na tekst i podkreślenia, `paper` na tło i tekst na zdjęciach, `stone` na sekcje wyróżnione i stopkę, `rule` na wszystkie cienkie linie podziału. `signal` (#0000ff) pojawia się tylko na pigułce „Zarezerwuj” w nawigacji; rezerwacja w treści strony to zwykły link. Nie ma szarego tekstu: hierarchię budują rozmiar i wersaliki.

**Typografia.** Jedna rodzina, Helvetica Neue. Regular (400) niemal wszędzie: nagłówki, tekst, linki, nawigacja. Medium (500) tylko w drobnych akcentach: cena w sklepie, znacznik godziny na osi dnia, nazwy dzielnic w pasku hero, godziny przy zakładkach menu. Skala: `display-xl` 160 / `display-hero` 128 / `display-1` 80 / `statement` i `heading` 32 / `dish` 24 / `product` 22 / `lead` 20 / `body-lg` 16 / `body` 14 / `label` 12 / `nav` 10. Nagłówki `display-1` mają ciasną interlinię 0.9 i tracking −1%. Stopka (`footer`, 13px) też jest w Helvetica Neue.

**Siatka.** Makieta 1440px, sekcje mają padding `space-10` (40px) z każdej strony, kontener `content-width` 1360px. Między nagłówkiem sekcji a treścią `space-30` (120px). Karty w 2, 3 lub 4 kolumnach z rynną `space-5` (20px): `col-2` 670, `col-3` 440, `col-4` 325. Na stronie lokalu menu dzieli się na kolumnę zakładek (`col-3`) i listę dań (`menu-list` 900 = dwie kolumny po 440).

**Kształt.** Wszystko prostokątne (`radius-0`). Jedyne zaokrąglenie to pigułka przycisku (`radius-pill`). Brak cieni i ramek: karta to zdjęcie i tekst pod spodem, rozdzielone liniami `rule`.

**Zdjęcia.** Ciepłe, dzienne światło, jedzenie z góry albo z boku, wnętrza lokali z ulicy. Kadry pionowe w kartach (440×560, 325×430, 325×380, galeria 325×433), poziome w kartach eventów (670×480), pełna szerokość w hero i sekcjach na zdjęciu. Hero strony głównej to wideo z ciemnym gradientem. Tekst na zdjęciu tylko w `paper`; dłuższa treść trafia na biały panel położony na zdjęciu (newsletter, eventy).

**Linie.** Dwa rodzaje, oba 1px.
- `rule`: pod tytułem karty, nad i pod blokiem godzin, nad linkami karty lokalu, nad każdą pozycją menu, pod wierszami list, nad kolumnami informacji praktycznych, na górnej krawędzi białej sekcji, która następuje po białej.
- `ink`: podkreślenie linków i dolna linia pól formularza (e-mail, data, godzina, liczba osób).

## Ikonografia

Marka prawie nie używa ikon. Jedyna to znak Instagrama 16px w stopce (grupa Icons). Poza tym strzałki tekstowe „→” i „↓”, kwadratowy checkbox 10×10 z obrysem 1px i kropka 16px na osi dnia.

## Logo

Słowny znak **BAKEN**: grotesk, wersaliki, bez sygnetu. Dwie wersje w grupie Logos: czarna na jasne tło, biała na zdjęcia. W hero strony głównej zajmuje ok. 1140px szerokości i wchodzi na wideo, w stopce (na tle `stone`) rozciąga się na pełne 1360px. Na stronie lokalu logo to tekst 22px na prawym końcu nawigacji. Nie zmieniaj proporcji, nie dodawaj obrysu ani cienia.

## Zasady użycia tokenów

- Tekst zawsze `ink` na `paper`/`stone` albo `paper` na zdjęciu. Nigdy `rule` jako kolor tekstu.
- `signal` maks. raz na ekranie i tylko w nawigacji.
- Tło sekcji domyślnie `paper`. `stone` dostają: informacje praktyczne, rezerwacja, eventy i catering, stopka.
- Linie podziału w `rule`, linie pól formularza i linków w `ink`.
- Odstępy wyłącznie ze skali `space-*`; kontenery z `layout`.
- Nieaktywna zakładka menu ma 20% krycia (kontrast z tłem ok. 1.6:1). Tak jest w projekcie; przy wdrożeniu warto to sprawdzić pod kątem czytelności.

## Not synced

Czego nie dało się przenieść z Figmy:
- **Pliki fontów.** Helvetica Neue jest licencjonowana; tu działa fallback Helvetica/Arial. Wrzuć pliki .woff2 na stronę systemu, żeby podglądy pokazywały prawdziwy krój.
- **Wariant mobilny** i inne tryby: makiety są tylko desktop 1440px.
- **Stany hover/focus** nie są zaprojektowane w pliku; w komponentach dodano tylko widoczny focus.
- **Wideo z hero** strony głównej i ukryta wersja hero v1.

Miejsca, w których plik Figma odbiega jeszcze od tego systemu (system opisuje wersję docelową):
- Stopka, sekcja rezerwacji i lista wyróżników na stronie lokalu są w Inter zamiast Helvetica Neue.
- Linki „Poznaj naszą historię”, „Poznaj nasze kartę” i „Przejdź do sklepu” są w Medium, a linki w kartach eventów zwykłą pisownią. System przyjmuje jeden wzór: Regular wersalikami.
- Nagłówki „Trzy razy większy niż Żurawia.” i „Przestrzeń na eventy.” mają interlinię 1.02 zamiast 0.9.
- Zmienna `ink` w pliku to #141414 (tak jest na stronie lokalu), a tekst strony głównej to #000000. System trzyma #000000.

Opisy komponentów to parafraza tego, co widać w pliku Figma; węzły źródłowe są w `tokens.json` → `meta.components`.
