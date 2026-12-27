# Odbiór 1.1

Scenariusze przyszłe, status wszystkich „niewykonany”. Przejścia przez klawiaturę w Chromium i Firefox na statycznym dist. W testach granicznych użyć dodatkowo sterowanego kroku symulacji i dziennika kontaktów. Powtórzyć próby fizyki przy renderowaniu 30, 60 i 120 kl./s. Każdy test zaczynać z czystego profilu albo wskazanego zapisu. Zanotować rewizję, stan początkowy, wejścia, wynik, nagranie błędu i wynik ponowienia.

## Mechaniki i integracja

| Test | Próba | Oczekiwany wynik |
|---|---|---|
| T01 · PR04 FO01 | Na starcie każdego sektora wybrać kolejno 1–6, powtórzyć po finale. Skoczyć, zmienić formę w szczycie i podczas opadania, nacisnąć skok ponownie. | Tylko właściwy zestaw, odchylenie prędkości poniżej 1%, brak podwójnego skoku. |
| T02 · FO02 FO05 | L05 wykonać lot z koła do G, raz zwolnić E, raz zmienić formę na linie. Spróbować zaczepu i ostrzału przez ścianę. Skoczyć z sufitu obok skrzyni. | Obie trasy zachowują pęd, brak przecięcia ścian, skrzynia spada normalnie. Seria pocisków zachowuje odstęp 270 ms z tolerancją kroku. |
| T03 · FO03 | Każdy typ urządzenia sprawdzić krok przed, na i po progu. Osobno przerwać ruchem, skokiem, puszczeniem, zmianą formy, utratą podpory, zasięgu i trafieniem. Trafić też w ostatnim kroku. | Pełny czas bez ruchu i jeden efekt. Przy przerwaniu zero postępu, brak efektu, ponowna próba od zera. Animacja i pasek zgodne z licznikiem. |
| T04 · FO04 EN02 EN03 | W L04 ustawić każdą formę tuż nad, na i pod lustrem, także podczas wzrostu. Próbować zmiany przy przekroczeniu granicy. W L05 wejść i wyjść z pola oraz wyłączyć je od środka. | Tylko niebieska może płynąć. Pozostałe wracają do zapisu. Po wyjściu wymagane nowe naciśnięcie. Wyłączenie pola nie odblokowuje zmiany pod wodą. |
| T05 · EN01 | Przejechać dwa cykle w każdej osi, skoczyć na nawrocie, wejść na : i pozostać. Wyłączyć i włączyć pomost płytą oraz terminalem. | Dryf do 0,1H, bez podwójnego impulsu. Ostrzeżenie po 1 s, zanik po 2 s, powrót po kolejnych 4 s bez uwięzienia ciała. |
| T06 · FO06 EN04 | L06 sprawdzić Q/E po obu stronach, za ścianą, na 6H i poza. Zbadać stany płyt 00, 01, 10, 11 i zdjęcie jednej skrzyni. | Właściwy cel i kierunek siły, tylko 11 otwiera przesłonę. Sam android nie zastępuje ciężaru. Można stać na stali. |
| T07 · EN05 EN06 | L06 i L10 ustawić skrzynię w wiązce, przejść po obu stronach, odsunąć ją. W próbie urządzenia zhakować emiter, osobno odłączyć generator. Zamknąć drzwi na skrzyni. | Kontakt przed osłoną zabija, cień chroni. Oba sposoby wyłączenia usuwają obrażenia. Drzwi czekają na wolne przejście. |
| T08 · EN03 UX02 | W L04 uruchomić pompę, zmierzyć zmianę o 4H, przepłynąć do U, wrócić do T. Powtórzyć z resetem w połowie zalania. | Zmiana trwa 4 s po ostrzeżeniu, błąd do 0,05H. Krata powrotna otwiera się przed spadkiem. Reset odtwarza niski stan i dostęp do C. |
| T09 · AI01 AI03 | Przeciąć rewiry drona i bojowego, podejść z 8H do 7H, schować się na ponad 3 s. Obserwować krawędź półki, ostrzał i powrót. Przy `enemyRespawnEnabled=false` zniszczyć, odczekać 120 s, odtworzyć zapis. | Wykrycie przy widoczności, odwrót po 3 s, bojowy pozostaje na półce, 0,5 s ostrzeżenia i odstępy 2 s. Brak odrodzeń, po resecie dystans co najmniej 8H i osłona. |
| T09b · AI03 | Przy `enemyRespawnEnabled=true` zniszczyć kolejno każdy typ, włączyć pauzę, po 30 s symulacji blokować alternatywne punkty, potem odsłonić jeden bezpieczny punkt. Powtórzyć po odcięciu szyny. | Pauza nie skraca oczekiwania. Brak powrotu przed terminem lub przy blokadzie. Potem jedna jednostka w innym punkcie poza linią wzroku, co najmniej 8H od gracza. Bez prądu naprawczy nie wraca. Oko pozostaje wyłączone po finale. |
| T10 · AI02 FO03 | L07 pozwolić naprawić C, ponowić hak i zniszczyć robota w trakcie pracy. L10 odciąć szynę stykiem P. | Cofnięcie po 6 s przy urządzeniu, powrót do patrolu. Obie metody obrony zachowują hak. |
| T11 · UX01 UX02 | Przy każdym K i J porównać migawkę po śmierci, resecie i odświeżeniu. Zrzucić skrzynię poza mapę, zająć gniazdo, użyć resetu. Wczytać stary i uszkodzony zapis. | Stan zgodny z punktem, bez pocisków i pułapki śmierci. Wolne gniazdo odzyskuje stal w 3 s. Stary zapis zachowuje sektor i dźwięk, uszkodzony pozwala zacząć od nowa. |

## Kampania

**T12 · PR01 PR04 PR05 EN06 QA01.** Dla każdego L01–L10 przejść wszystkie kroki z LEVEL_DESIGN.md bez narzędzi diagnostycznych, potwierdzić każdy opisany sygnał, zapis i przejście do następnego sektora. Powtórzyć bez skakania oraz z każdą wymaganą zdolnością osobno wyłączoną, zachowując możliwość wyboru koloru. Dla niebieskiej wyłączyć także odporność na zanurzenie. Żadna próba negatywna nie może zakończyć sektora. W L07–L10 osobno powtórzyć próbę dla każdej części A i B z zapisu sprzed części. Sprawdzić minimum trzy konieczne zdolności w każdej.

**T13 · L01–L10.** Oprócz wszystkich skrótów i przypadków odzyskania z atlasu wykonać poniższe próby.

| Sektor | Próba i warunek zaliczenia |
|---|---|
| L01 | Strzał z H nie włącza A. Po upadku można ponownie wjechać. |
| L02 | Strzał poza dokiem nie przełącza toru. Następny cykl pozwala kontynuować. |
| L03 | Sam przelot bez napięcia nie odsłania T. Siatka zwraca do H. |
| L04 | Strzał przed zalaniem nie aktywuje T. Powrót po odpływie pozwala zakończyć. |
| L05 | Po 12 s G nie zatrzaskuje sygnału. Ponowny rozbieg wystarcza. |
| L06 | Próba ustawienia jednej bryły nad dwiema płytami nie zasila T. |
| L07 | Naprawa przed strzałem zamyka okno, po zatwierdzeniu K nie cofa A. |
| L08 | Przejść A–B i B–A z odświeżeniem w K. Każde pojedyncze skrzydło pozostawia X zamknięte. |
| L09 | Impuls poprzedniego cyklu nie aktywuje G. Powrót do T po 18 s zachowuje kalibrację. |
| L10 | Naprawa przed U przywraca dostęp do C. Seria w jednym oknie odejmuje jeden punkt, trzy różne okna otwierają finał. |

**T14 · PR05 UX02.** Wykonać każdy wymagany powrót od L04, zapisując stan przed i po. Próbować wejścia do X od dołu, ze skrzyni, po suficie i z pełnym rozpędem, gdzie dostępne. Wymagane zmienione działanie odwiedzonego miejsca, brak przedwczesnego ukończenia i możliwość wznowienia bez R.

## Grywalność i wydanie

**T15 · UX01 UX03 AV01 AV02.** Przejść menu, wybór, pauzę podczas haka i naprawy, wyciszenie, wznowienie, R i finał. Po 10 s pauzy liczniki bez zmian. Sprawdzić każdą animację i warstwę według AV01, wykaz źródeł według AV02 oraz rozpoznawalność stanów w skali szarości bez dźwięku. Brak gotowych rozwiązań w podpowiedziach.

**T16 · PR05 UX03 QA01.** Pięć nowych osób przechodzi kampanię w sesjach bez poradnika. Rejestrować czasy, powroty, zgony i przyczyny resetów. Co najmniej cztery osoby na pięć kończą każdy sektor bez podpowiedzi prowadzącego i potrafią wskazać przyczynę blokady śluzy. Jeśli mediana przekracza prognozę o ponad 50%, zbadać przyczynę. Gdy co najmniej trzy osoby odpadają pięć razy na tym samym skoku po zrozumieniu rozwiązania, poprawić geometrię i powtórzyć próbę.

**T17 · PR02 PR03 QA01.** W czystym środowisku wykonać polecenia z README, sprawdzić TypeScript, uruchomić testy przeglądarkowe, powtórzyć kampanię z dist w katalogu głównym i podścieżce. Po przyszłym wdrożeniu sprawdzić log Actions dla pushu do master i otworzyć opublikowaną grę. Zero brakujących zasobów, wyjątków konsoli, zależności od backendu i niedziałających kontrolek.
