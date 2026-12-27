# Plan realizacji 1.1

Prace przyszłe. Punktem integracji jest pełne źródło opisane w [audycie](CHANGELOG.md). Nie rozpoczynać od pustej implementacji na lokalnym d132ee9.

| Etap | Zakres i zależności | Warunek przejścia |
|---|---|---|
| 1. Baza | Na gałęzi z grą sprawdzić różnice względem audytu, utrwalić wyniki dotychczasowych testów Playwright. Zmierzyć H, D, V, prędkości i czasy lotu przy stałym kroku Matter. | Znane granice ruchu, punkt porównania na master. |
| 2. Stan świata | Po 1 wydzielić z src/main.ts symulację, wejście, prezentację i zapis. Zastąpić ciągi src/levels.ts ręcznymi definicjami pomieszczeń, kolizji, połączeń, stref i punktów kontrolnych. | Walidator odrzuca zduplikowane identyfikatory, brak odbiornika, nieosiągalne wyjścia i cykle bez jawnej pamięci. |
| 3. Android | Po 2 rozdzielić zmianę formy, siły, ograniczenia i interakcje. Opracować stany haka, animację, HUD, blokady, pociski i linę. | T01–T04 na kontrolowanych odległościach. |
| 4. Urządzenia | Po 2–3 dodać ruch podpór, wodę, skrzynie, płyty, przesłanianie i logikę obwodów. Po ruchu fizycznym zebrać kontakty, rozstrzygnąć zagrożenia, a następnie opublikować jedną spójną zmianę sygnałów. | T05–T08 bez zależności od kolejności obiektów. |
| 5. Odzyskiwanie i ochrona | Po 4 dodać flagę konfiguracji gry `enemyRespawnEnabled` (domyślnie false), harmonogram bezpiecznych odrodzeń według AI03, maszyny stanów AI, wersjonowane migawki localStorage, migrację i reset zagadki. Zapisywać wyłącznie stabilne stany, po zatwierdzeniu obwodów. | T09–T11 również podczas naprawy i po odświeżeniu. |
| 6. Kampania | Po 5 opracować L01–L03, następnie L04–L06, wreszcie L07–L10. Dla każdej grupy zbudować geometrię, sprawdzić skróty, wykonać przejścia i poprawić układ przed kolejną grupą. | Dla każdej grupy komplet prób T12–T14. |
| 7. Oprawa i odbiór | Po 6 zintegrować tła, efekty, muzykę, menu i kontekstowe podpowiedzi. Zachować oryginalne zasoby, sprawdzić ich pochodzenie. Zastąpić skrypty testów zależne od dawnych sekwencji. | T15–T16, powtórzenie T01–T14, naprawa i ponowne sprawdzenie każdego błędu. |
| 8. Wydanie | Po 7 uzupełnić README, zweryfikować względne ścieżki Vite i wyzwalacz Actions dla master w .github/workflows/pages.yml. | T17 oraz QA01. Zachować raport z identyfikatorem rewizji, wersjami przeglądarek i wynikami. |

## Kontrola ryzyka

- Wspólny model stanu dla grafiki i kolizji eliminuje rozbieżności powierzchni wody, pola i lasera. Testować również przy zmianie kilku sygnałów w jednym kroku.
- Zapisywać identyfikatory, pozycje, prędkości, fazy, kierunki i liczniki zamiast referencji obiektów Phaser. Odtwarzać najpierw podpory i obwody, potem ciała i AI, na końcu gracza.
- Analiza grafu wykrywa błędy zależności, lecz zasięg skoków i możliwe obejścia weryfikuje się osobno w przeglądarce. Przy nadmiernej trudności zwiększać powierzchnie lądowania i czytelność sygnałów, zachowując konieczne zależności.
