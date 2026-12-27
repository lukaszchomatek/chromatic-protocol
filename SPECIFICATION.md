# Chromatic Protocol 1.1

Projekt docelowy, bez wdrożenia. Każdy wiersz określa wymaganie i warunek odbioru. Identyfikatory L01–L10 w [projekcie plansz](LEVEL_DESIGN.md) są częścią specyfikacji. [Testy](TEST_PLAN.md) weryfikują wynik, [plan](PLAN.md) opisuje kolejność prac, a [rejestr zmian](CHANGELOG.md) dokumentuje decyzje.

## Produkt i kampania

| ID | Wymaganie | Odbiór |
|---|---|---|
| PR01 | Oryginalna platformówka logiczna 2D w przeglądarce. Rok 2247, awaria laboratorium, zbuntowana AI przejmuje infrastrukturę, eksperymentalny android odzyskuje centralny reaktor. | Wprowadzenie przedstawia rok, konflikt i bohatera. Dopiero zwycięstwo w L10 pokazuje odzyskanie kontroli. |
| PR02 | TypeScript, Phaser.js, Matter.js do fizyki i kolizji, Vite, bez serwera aplikacji. | Czyste npm install, npm run dev i npm run build kończą się odpowiednio instalacją, działającą grą i statycznym dist. Po pobraniu zasobów gra nie wymaga API. |
| PR03 | GitHub Actions buduje i publikuje na Pages po każdym pushu do master. README opisuje uruchomienie i wszystkie klawisze. | Udany przebieg na master, zero błędów ładowania z /chromatic-protocol/ i z /, pełna kampania dostępna pod obiema ścieżkami. |
| PR04 | Dziesięć ręcznie zaprojektowanych sektorów w podanej kolejności, bez atrap. Pierwsze użycie kolejno żółtej, czerwonej, zielonej, niebieskiej, fioletowej i pomarańczowej w L01–L06. | Nowa forma dostępna od startu właściwego sektora. Powtórka zachowuje limit sektora. Wymagane minima kolejno 1/2/3/4/4/5/5/6/6/6. Wyłączenie każdej wymaganej zdolności osobno uniemożliwia przejście. |
| PR05 | Trudność rośnie przez zależności, eksplorację i fizykę. | Każdy sektor wymaga skoku, zmiany wysokości i wyboru drogi. L04–L10 wymagają ponownego użycia odwiedzonego miejsca po zmianie świata. L07–L10 zawierają po dwa niezależnie sprawdzalne zadania po minimum trzy formy każde. |

## Android

Czas oznacza czas symulacji bez pauz. H to wysokość stojącego androida. Zdarzenia rozstrzyga się po aktualizacji ruchu urządzeń i powierzchni wody. Kontakt ze strefą i obrażenia mają pierwszeństwo przed zmianą formy i ukończeniem interakcji.

| ID | Wymaganie | Odbiór |
|---|---|---|
| FO01 | A/D lub strzałki sterują płynnie, Spacja/W/↑ skacze z podpory. Klawisze 1–6 zmieniają odblokowaną formę także w locie. | Brak dodatkowego skoku w powietrzu. Przy zmianie obie składowe prędkości przed kolejnym krokiem sił różnią się o mniej niż 1%. Zerowa pozostaje zerowa. Sterowanie w locie przyspiesza, nie nadpisuje prędkości. |
| FO02 | 1 żółta strzela energią w kierunku spojrzenia przy E. 2 zielona trzyma E przy widocznej kotwie, rozhuśtuje się kierunkami i puszcza linę zwalniając E lub zmieniając formę. | Strzały co 270 ms zatrzymują się na pierwszej przeszkodzie. Lina nie przechodzi przez ściany. Po puszczeniu można odwrócić grawitację przed lądowaniem i zachować ruch styczny. |
| FO03 | 3 czerwona hakuje widoczne urządzenie w odległości do H ze stabilnej podpory, trzymając E. Zamek 1,5 s, sterownik platformy 2 s, zawór lub pole 2,5 s, zabezpieczenie 3 s, generator 4 s. | Android nieruchomy, animacja podłączenia i pasek od 0 do 100%. Efekt jednokrotny w pierwszym kroku osiągającym próg. Puszczenie, ruch, skok, utrata podpory lub zasięgu, trafienie albo zmiana formy zerują pracę. Ponowienie wymaga nowego naciśnięcia. |
| FO04 | 4 niebieska pływa WASD lub strzałkami we wszystkich kierunkach. Środek ciała na powierzchni wody lub niżej w zbiorniku oznacza zanurzenie. | Także przy zalaniu od tego kroku brak zmiany formy. Inna forma ginie przed kolejnym ruchem, bez chodzenia po dnie. Po wynurzeniu blokada znika, jeśli nie działa pole. |
| FO05 | 5 fioletowa odwraca własną grawitację naciśnięciem E. Powtórzenie lub zmiana formy przywraca normalną. | Można chodzić i skakać od sufitu. Zmienia się przyspieszenie, skrzynia nadal spada w dół. |
| FO06 | 6 pomarańczowa przyciąga Q i odpycha E najbliższą widoczną skrzynię w promieniu 6H. | Obrys wskazuje cel. Siła działa wzdłuż osi między środkami, ustaje poza zasięgiem i po puszczeniu. Ściana blokuje pole magnetyczne. Sam chód nie przesuwa skrzyni z gniazda. |

## Świat

| ID | Wymaganie | Odbiór |
|---|---|---|
| EN01 | Stałe półki, wahadła poziome i windy pionowe, pomosty zanikające oraz sterowane przełącznikiem lub hakiem systemowym. | Pasażer bez sterowania zachowuje położenie względem platformy z błędem do 0,1H przez dwa cykle w obu osiach. Zanik po 2 s od wejścia, miganie przez ostatnią sekundę, powrót po 4 s w wolnym miejscu. Nieaktywna platforma nie podpiera. |
| EN02 | Pasiaste pola z symbolem kłódki blokują zmianę, zachowują aktualną zdolność. Część ma sterownik. | Środek w polu, także na granicy, blokuje wszystkie wybory. Wyłączenie usuwa pasy i blokadę tylko tego pola. Odrzucony wybór nie wykonuje się po wyjściu. |
| EN03 | Terminale i zawory zmieniają poziom w obu kierunkach z prędkością H/s między oznaczonymi kreskami. | Powierzchnia i granica fizyczna pokrywają się z dokładnością 0,05H. Pływak przełącza drogę przy osiągnięciu kreski. W L04 wysoki stan otwiera przelew i zalewa dolny dostęp, niski odsłania suchy powrót. |
| EN04 | Metalowe skrzynie mają masę, bezwładność i kolizje, podpierają postać i zasłaniają laser. Płyta reaguje na ciężar skrzyni. | Można zeskoczyć ze skrzyni. Po zdjęciu obciążenia sygnał znika w następnym kroku. Dwie płyty AND sterują wyjściem tylko dla 11. Trwałe skutki wymagają osobnego zatrzasku. |
| EN05 | Laser zabija przy kontakcie i kończy się na pierwszej pełnej przeszkodzie. | Za skrzynią bezpiecznie, po jej odsunięciu wiązka wraca. Hak emitera lub zanik zasilania usuwa jednocześnie obraz i obrażenia. |
| EN06 | Drzwi i urządzenia działają według lokalnych połączeń z projektu poziomu. | Wyjście sprawdza wszystkie wymagane sygnały, samo dotarcie do drzwi nie wystarcza. Zamknięcie czeka na pusty prześwit. Pociski, lina i rozpęd nie omijają przegród. |

## Ochrona

| ID | Wymaganie | Odbiór |
|---|---|---|
| AI01 | Ruchomy patrol, wykrycie w linii widzenia do 7H, pościg w granicach rewiru, powrót po 3 s utraty celu. | Dron lata i taranuje, bojowy chodzi bez spadania z półki i strzela co 2 s z ostrzeżeniem 0,5 s. Ściana zasłania gracza i pociski. Jeden trafiony pocisk energii niszczy jednostkę. |
| AI02 | Naprawczy patroluje szynę, po wykryciu awarii podjeżdża do oznaczonego celu i po 6 s ciągłej pracy cofa hak. | Widoczny licznik, po naprawie powrót. Jeden strzał żółtej niszczy robota i anuluje pracę. Odcięcie jego zasilania też przerywa naprawę. Uszkodzone urządzenie można ponownie hakować. |
| AI03 | Flaga konfiguracji gry `enemyRespawnEnabled` (boolean, domyślnie false) steruje odradzaniem dronów i robotów w próbie. Nie dotyczy oka AI. | Przy false zniszczone jednostki nie wracają przez dowolny czas symulacji. Przy true jednostka wraca najwcześniej po 30 s symulacji w innym punkcie swojego rewiru. Bez bezpiecznego punktu czeka. Odcięcie zasilania blokuje powrót naprawczego. Przy odrodzeniu lub odtworzeniu zapisu każda żywa jednostka zaczyna co najmniej 8H od gracza, poza widokiem bezpośrednim. |

## Obsługa i oprawa

| ID | Wymaganie | Odbiór |
|---|---|---|
| UX01 | Menu główne, wybór sektora, pauza Esc, ustawienia dźwięku, finał. Migracja z 1.0 zachowuje odblokowane sektory i dźwięk oraz rozpoczyna bieżący sektor od S. localStorage przechowuje postęp, preferencje i ostatni bezpieczny stan. | Odświeżenie odtwarza dane. Pauza zatrzymuje fizykę i liczniki. R restartuje sektor, opcja „Odtwórz zagadkę” wraca do ostatniego punktu. Odblokowane sektory pozostają dostępne. |
| UX02 | Śmierć, upadek poza mapę lub reset lokalny odtwarzają kompletny stan punktu kontrolnego. | Powrót na suchy grunt poza polem. Zachowane poprzednie rozwiązania, urządzenia, woda, skrzynie i przeciwnicy ze zdjęcia stanu. Brak aktywnego haka, pocisków i naprężonej liny. Utracona skrzynia wraca do wolnego gniazda w 3 s, przy zajętym dostępny reset. |
| UX03 | HUD pokazuje formę, dostępność, powód blokady i stan celu. Urządzenia mają wspólne z odbiornikami znaki, przewody i sygnały pracy. | Każdy stan rozpoznawalny bez koloru i dźwięku. Samouczek kontekstowy podaje sterowanie i regułę, nigdy trasę, kolejność ani docelową formę zagadki. |
| AV01 | Industrialne science fiction, sześć kolorowych sylwetek stickmanów z odrębnymi animacjami, spójne symbole. | Każda forma ma płynny ruch i własny efekt zdolności. W każdym sektorze co najmniej dwie warstwy paralaksy, animowane otoczenie, dynamiczne światło i cząsteczki. |
| AV02 | Oryginalna muzyka, efekty, postacie, plansze i grafika. | Przegląd pochodzenia wszystkich zasobów bez kopii chronionych utworów. Słychać muzykę, akcje i urządzenia, wyciszenie obejmuje wszystkie kanały. |
| QA01 | Kompletna gra bez tymczasowych plansz, atrap i trwałych blokad. | Wszystkie scenariusze obowiązkowe przechodzą w przeglądarce na wersji produkcyjnej, zero otwartych błędów blokujących przejście. |
