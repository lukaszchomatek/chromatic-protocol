# 1.1 · Projekt do realizacji

Zmiana wyłącznie dokumentacyjna. Lokalny punkt wyjścia d132ee9 zawierał specyfikację i nagłówek README. Audyt statyczny uwzględnia pobrane rewizje main 31f1d59 i master 0141758. Różnią się tylko gałęzią publikacji. Nie przeprowadzano pomiarów gry ani testów wykonawczych.

## Konflikty i luki

| Obserwacja w 1.0 | Rozstrzygnięcie 1.1 |
|---|---|
| SPECIFICATION.md przypisuje czerwonej niszczenie. B w src/main.ts reaguje na pojedyncze użycie. | FO03 zastępuje oba zachowania przerywalnym hakiem. Zachowany temat usuwania przeszkód przez sterowanie systemami. |
| Opis zakłada progresję, lecz pętla ONE–SIX przyjmuje wszystkie formy od początku. README pozwala przełączać zawsze. | PR04 i EN02 ograniczają wybór również w powtórkach. Kolejność zdobywania różni się od numerów klawiszy. |
| wet zależy od trybu W/U i x. Inne formy dostają prędkość 1,6 i mogą zmienić postać w zbiorniku. | FO04 i EN03 stosują fizyczne lustro oraz śmierć także przy zalaniu. |
| release i wyzerowanie flipped przy zmianie oraz setVelocityX poza liną niwelują efekt wybicia. | FO01–FO05 zachowują prędkość, odpinają linę i normalizują kierunek przyspieszenia. |
| sequence, mode, solve i advance aktywują kolejne zadania jednej komory. hints podaje kolory i rozwiązania. | Trwałe obwody, jednoczesne sygnały, powroty i opis samego sterowania. Zapis numeru komory nie opisuje nowego świata. |
| P jest pojedynczym promem, A/M sprawdzają pozycję i formę, L testuje współrzędne. | EN01–EN06 wymagają kontaktów, podparcia, zasilania i przesłaniania. |
| D oscyluje sinusoidalnie, C ma cykl tarczy. Restart odtwarza scenę. Brak dowodu ciągłego spawnu podczas jednej próby. | Trzy role AI, z opcjonalnym odradzaniem według AI03. Finał zachowuje okna ostrzału. |
| README i specyfikacja 1.0 wskazywały main. Workflow na master wskazuje master. | PR03 i README wskazują teraz master zgodnie z działającym wyzwalaczem. |

## Audyt src/levels.ts

Każdy ciąg opisuje wymuszoną kolejność wewnątrz komory, ukośnik oddziela zapisy. W ostatniej kolumnie podano nową zależność dominującą.

| Sektor | Dawny układ | Ograniczenie i zmiana |
|---|---|---|
| L01 | S | Pojedynczy strzał zastępuje pętla tunel–winda–balkon. |
| L02 | B / BS | Powtórzenie bariery ustępuje sterowaniu dokiem. |
| L03 | P / R | Oddzielne przeprawy łączy przeciwwaga i rygiel. |
| L04 | W / WS | Dwa przepłynięcia zmieniają się w zalanie i ponowne użycie T. |
| L05 | G / GS | Dotknięcie sufitu wymaga teraz zgromadzenia energii koła. |
| L06 | M / AM | Przesuwanie jednej bryły zastępują dwa trwałe obciążenia i cień lasera. |
| L07 | D / L / BD | Izolowane zagrożenia stają się naprawialną wartownią i obejściem generatora. |
| L08 | DG / P / BW / RG | Cztery obowiązkowe odcinki zastępuje para niezależnych skrzydeł. |
| L09 | GWU / RG / BAM / L | Kolejne tryby współdzielą teraz zasilanie i wzorzec fazy. |
| L10 | BDS / BAM / RG / GWU / C | Powtórki komór prowadziły do osobnego oka. Teraz stan chłodzenia i zabezpieczeń warunkuje walkę. |

## Decyzje zatwierdzone

- Wyniki prac i publikacja Pages trafiają na `master`.
- Zanurzenie inną formą niż niebieska powoduje śmierć. Utracone skrzynie wracają automatycznie. Migracja zachowuje odblokowane sektory.
- Odradzanie w próbie zależy od flagi konfiguracji gry. Proponowane ustawienia to `enemyRespawnEnabled=false` i 30 s oczekiwania po włączeniu. Czasy hakowania i napraw pozostają do weryfikacji w testach.

## Samodzielne decyzje do oceny

- Zachować klawisze, nazwy, śmierć po jednym trafieniu i odblokowanie zgodne z tematami sektorów. W L05, L06 i L07 niebieska jest opcjonalna. Wykluczenie kolejnych form dotyczy tylko wcześniejszych sektorów.
- Przyjąć środek ciała jako próg zanurzenia i pola, pierwszeństwo zagrożeń, nowy nacisk E po przerwaniu i brak buforowania odrzuconych zmian. Zmiana formy kończy inwersję.
- Przyjąć jednostrzałowe unieszkodliwienie robotów, naprawy tylko oznaczonych obwodów i trwałe zatrzaski etapów. Naprawczy śledzi awarię zamiast ścigać gracza.
- Wybrać sterowanie zaworami dotykiem pod wodą, magnetyzm najbliższej widocznej bryły, płyty reagujące tylko na stal, bezpieczne domykanie i automatyczny zwrot utraconych obiektów.
- Przyjąć wszystkie nowe układy przestrzenne, parametry czasowe, odległości, progi testów i prognozy czasu z dokumentacji jako wartości do walidacji. W szczególności sprawdzić presję czasu i powtarzalność progu startowego.
- Wersjonować zapis. Przy migracji zachować osiągnięty sektor, odblokowania i dźwięk, zacząć sektor od S, ponieważ stare komory nie odpowiadają obwodom. Dla uszkodzonego zapisu oferować bezpieczny nowy start.
- Wybrać architekturę i kolejność prac z PLAN.md. Żadna z tych decyzji nie zmienia teraz aplikacji.
