Stwórz kompletną, oryginalną grę platformowo-logiczną 2D działającą w przeglądarce.

Technologia

* TypeScript.
* Phaser.js.
* Matter.js jako silnik fizyczny.
* Vite.
* Działanie bez backendu.
* Zapisywanie postępów w localStorage.

Fabuła

Rok 2247. Awaria autonomicznego kompleksu badawczego doprowadziła do przejęcia infrastruktury przez zbuntowany system AI. Bohaterem jest eksperymentalny android zdolny do zmiany swojej formy i właściwości fizycznych.

Celem gry jest dotarcie do centralnego reaktora i odzyskanie kontroli nad kompleksem.

Postacie

Gracz może dynamicznie przełączać się między sześcioma formami androida. Wszystkie mają wygląd stylizowanych stickmanów, ale różnią się kolorem, animacjami i zdolnościami.

Kolor	Zdolność
Żółty	Strzelanie pociskami energetycznymi
Zielony	Wystrzeliwanie liny i huśtanie się na niej
Czerwony	Niszczenie wybranych przeszkód
Niebieski	Swobodne poruszanie się pod wodą
Fioletowy	Odwracanie własnej grawitacji
Pomarańczowy	Magnetyczne przyciąganie i odpychanie metalowych obiektów

Każda forma ma ograniczenia. Żadna nie powinna umożliwiać samodzielnego ukończenia wszystkich poziomów.

Poziomy

Zaprojektuj 10 unikalnych, ręcznie opracowanych poziomów o rosnącym stopniu trudności.

1. Activation Chamber – podstawowe poruszanie się i strzelanie.
2. Cargo Depot – niszczenie przeszkód i manipulowanie otoczeniem.
3. Transport Shaft – wykorzystanie liny.
4. Cooling Reservoir – eksploracja zalanych pomieszczeń.
5. Gravity Laboratory – odwracanie grawitacji.
6. Magnetic Foundry – manipulowanie metalowymi obiektami.
7. Security Perimeter – systemy ochrony, przeciwnicy i pułapki.
8. Reactor District – wieloetapowe zagadki środowiskowe.
9. Quantum Laboratory – złożone kombinacje wszystkich zdolności.
10. Central Core – finałowa sekwencja zagadek i konfrontacja z centralnym systemem AI.

Pierwsze sześć poziomów stopniowo wprowadza zdolności. Kolejne wymagają ich świadomego łączenia.

Mechanika

* Płynne poruszanie się, skakanie i zmiana formy.
* Kolizje i interakcje fizyczne.
* Ruchome platformy.
* Przełączniki, drzwi i mechanizmy logiczne.
* Przeciwnicy i autonomiczne systemy ochrony.
* Obiekty podlegające manipulacji fizycznej.
* Punkty kontrolne.
* Możliwość restartowania poziomu.
* Brak sytuacji uniemożliwiających dalszą rozgrywkę bez możliwości restartu.

Oprawa audiowizualna

* Futurystyczna, industrialna stylistyka science fiction.
* Wielowarstwowe tła z efektem paralaksy.
* Animowane elementy otoczenia.
* Dynamiczne oświetlenie, efekty cząsteczkowe i efekty zdolności.
* Płynne animacje postaci.
* Oryginalna ścieżka dźwiękowa i efekty dźwiękowe.
* Spójna identyfikacja wizualna.

Nie kopiuj postaci, plansz, grafiki, muzyki ani innych chronionych elementów istniejących gier.

Interfejs

* Menu główne.
* Ekran wyboru poziomu.
* Kontekstowy samouczek.
* Wskaźnik aktywnej formy.
* Menu pauzy.
* Ustawienia dźwięku.
* Ekran ukończenia gry.

Kryteria akceptacji

* Wszystkie 10 poziomów jest grywalnych i możliwych do ukończenia.
* Wszystkie sześć form ma rzeczywiście działające zdolności.
* Zagadki wymagają stosowania różnych form.
* Gra nie zawiera atrap funkcjonalności, tymczasowych plansz ani niedokończonych mechanik.
* Projekt uruchamia się poleceniami npm install oraz npm run dev.
* Produkcyjny build działa jako samodzielna aplikacja statyczna.
* Repozytorium zawiera README z instrukcją uruchomienia i opisem sterowania.

Samodzielnie zaplanuj architekturę, zaimplementuj grę, przetestuj ją w przeglądarce i usuń wykryte błędy. Nie kończ pracy na prototypie. W przypadku niejednoznacznych wymagań samodzielnie podejmuj decyzje projektowe.

Przygotuj workflow GitHub Actions automatycznie budujący i wdrażający grę na GitHub Pages po każdym pushu do gałęzi main. Zapewnij poprawne ładowanie wszystkich zasobów z podścieżki repozytorium.
