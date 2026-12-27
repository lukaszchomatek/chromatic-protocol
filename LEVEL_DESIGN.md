# Atlas sektorów 1.1

Dokument dla projektantów i testerów. Rozwiązania nie trafiają do samouczka. Każdy sektor L01–L10 wymaga przejścia opisanej trasy, zaliczenia wszystkich wskazanych obwodów oraz prób obejścia i odzyskania stanu.

Mapy pokazują połączenia, bez skali. Góra rysunku to wyższe piętro. S jest wejściem i pierwszym zapisem, K i J kolejnymi automatycznymi zapisami na suchych podestach, X śluzą. Linie to przejścia dwukierunkowe, groty wskazują ruch jednostronny, ~ wodę, ! pole, # bramę, ^ kotwę, = ruchomy pomost, : zanikającą podłogę. Pozostałe litery oznaczają lokalne urządzenia według opisu. Powrót tą samą linią jest możliwy dzięki półkom po obu stronach szybu. Rewiry przeciwników kończą się przed strefą zapisu.
Dla każdego patrolu wyznaczyć co najmniej dwa różne punkty startowe na przeciwległych krańcach trasy. Przy włączonej fladze `enemyRespawnEnabled` stosować AI03. Powrót naprawczego nie cofa zatwierdzonych etapów.

**Wymiary i reguły wspólne.** Po pomiarze fizyki przyjąć D jako najdłuższy zwykły skok z rozbiegu, V jako wysokość skoku. Za każdym S umieścić obowiązkowy uskok 0,7V z niskim stropem i pasem ! od startu do lądowania, start w żółtej. Zwykłe luki 0,6–0,8D, zatoki liny ponad 1,3D z izolowanym sufitem i brakiem zaczepów poza ^. Tam, gdzie dostępna jest grawitacja, wejście do zatoki wymusza lądowanie w przedsionku z niskim stropem, a pole obejmuje przelot. Wyjątki dla kombinacji opisano lokalnie. Czujnik naciągu wymaga przejścia z obciążoną liną, nie samego dotknięcia. Czujnik sufitowy wymaga nacisku ku górze. Tarcze przyjmują wyłącznie pocisk energii. Zawory pod wodą działają przez dotyk, terminale na sucho przez hak. Zatrzaski pamiętają impuls do resetu. Każda śluza wymaga wszystkich lokalnych zatrzasków i wskazanych sygnałów ciągłych. Po zatwierdzeniu etapu w K/J jego wynik jest trwały, a wcześniejszy obwód odizolowany od napraw. Czasy są prognozą pierwszego przejścia bez poradnika.

## L01 · Activation Chamber · 4–6 min

Uruchomić awaryjny układ ruchowy androida. Debiutują skok, strzał, sprzężenie tarcz i winda. Wymagana żółta, bo oba odbiorniki reagują tylko na energię.

~~~
      B---:---K---#X
      |       =
S-----H-------A
      |       |
      T-------+
~~~

1. Z holu H zejść do tunelu T. Przeskoczyć dwa kanały kablowe i trafić przez szczelinę w tył tarczy A.
2. A zatrzaskuje zasilanie windy. Wyjść prawym pionem, wjechać do K i obejrzeć przewód od śluzy.
3. Po zanikającym pomoście przejść na balkon B. Z jego krawędzi strzelić w drugi odbiornik nad K. Wrócić do X po odtworzeniu pomostu.

Bez przeciwników. Przegroda między H i A zasłania okno strzeleckie od frontu. Upadek z mostu prowadzi do H, winda kursuje stale po aktywacji.

## L02 · Cargo Depot · 6–9 min

Przywrócić transport baterii. Debiut czerwonej i zdalnego sterowania platformą. Czerwona przeprogramowuje sterownik C i zamek Z, żółta kieruje zwrotnicą T.

~~~
  Z----=-----K---#X
  |          |
  #----H-----T
       |     |
  C----+-----+
~~~

1. W H sprawdzić nieczynną rampę. Zejść do C i przez 2 s hakować napęd. Wózek jeździ teraz po dolnej szynie.
2. Wejść prawą klatką do T. Strzałem przełączyć zwrotnicę, gdy wózek wjedzie do prawego doku. Dopiero obecność wózka zatrzaskuje górną szynę i wysuwa schody do K.
3. Wskoczyć z K na poziomy wózek, przejechać do Z. Hak zamka otwiera lewy skrót do H i śluzę X. Wrócić przez H lub wózkiem.

Bez przeciwników. Z jest za pełną podłogą, więc hak od dołu nie działa. Przedwczesny strzał niczego nie zużywa, dok sygnalizuje gotowość przez 4 s w każdym cyklu.

## L03 · Transport Shaft · 8–12 min

Odblokować pion serwisowy. Debiut zielonej i wahadła. Zielona napręża sprzęgło ^, czerwona zwalnia hamulec C, żółta wybija rygiel T.

~~~
  T---:---#X
  |       =
  K---^---H
  |       |
  +---#---S---C
~~~

1. Z bocznej wnęki C zdjąć blokadę hamulca hakiem zabezpieczenia. H wysuwa kotwę, ale przeciwwaga nadal spoczywa na dole.
2. Wejść po stopniach H, rozhuśtać się na ^ i przekroczyć środek szybu z napiętą liną. Sprzęgło zatrzaskuje przeciwwagę i otwiera dolną furtkę do K.
3. Puścić linę na wznoszeniu, wylądować w K. Wspiąć się na T i strzelić w odsłonięty rygiel po przeciwnej stronie. Winda rusza.
4. Przejść przez : do X albo wrócić dolnym skrótem do H i wjechać windą.

Bez przeciwników. Osłona T pozostaje do naprężenia. Siatka odprowadza chybiony lot do H. Furtka otwiera się od strony K lub po impulsie sprzęgła, bez możliwości utknięcia.

## L04 · Cooling Reservoir · 10–14 min

Schłodzić uszkodzony wymiennik. Debiut niebieskiej i zmiennego lustra. Zielona dosięga sterowni C, czerwona uruchamia pompę, niebieska dociera do zaworu U, żółta uruchamia wymiennik T.

~~~
  C---^---K      U
  v       |      ~
  +------ H~~~~~~+
          |      |
  S---T---+-----#X
~~~

1. Minąć nieaktywny T. W H na niskim stanie wody zobaczyć zamknięty przelew po prawej. Wejść do K i przebyć na linie lukę do C. Lewy zsyp z C otwiera się tylko od góry.
2. Zhakować zawór pompy. Po 3 s ostrzeżenia woda podnosi się o 4H, zalewa H i T, otwiera kratę przelewu. Na suchej krawędzi C wybrać niebieską.
3. Wrócić zsypem do H, przepłynąć przelew i pion do U. Dotyk zapisuje przepływ chłodziwa i uruchamia odpływ.
4. Opuścić U dolnym kanałem powrotnym do X, wrócić do osuszonego T. Strzał zasila schłodzony wymiennik i odryglowuje X.

Bez przeciwników. U stale pozostaje pod wodą w osobnym syfonie. Krata powrotna otwiera się przed odpływem i zostaje otwarta. Zalanie inną formą odtwarza K przy niskim stanie. Brak linii strzału z K do T.

## L05 · Gravity Laboratory · 12–16 min

Skalibrować sztuczną grawitację. Debiut fioletowej oraz lotu po odczepieniu. Zielona ładuje koło ^, fioletowa dociska sufit G, żółta ustawia lustro T, czerwona wyłącza pole w C. Niebieska pozostaje dostępna.

~~~
  G-------+     X
  |       |     #
  +---^---K-----H
          |     !
  S---T---+-----C
~~~

1. Z T strzelić w lustro, kierując zasilanie do C. Przed wejściem w ! wybrać czerwoną. Hak pola wyłącza pas w pionie H oraz osłonę koła.
2. Wrócić przez T do K. Z prawego progu rozbujać koło ^, przejść lewą szczelinę na linie i puścić ją. Tu nie ma pola w zatoce. W locie zmienić formę i odwrócić grawitację za krawędzią przegrody.
3. Docisnąć G, gdy obraca się koło (12 s od impulsu). Zatrzask otwiera prawy spust do K i zasila drugi tor lustra.
4. Wrócić do T i drugim strzałem przekierować prąd do H. Przejść pion H po suficie do X.

Dron patroluje górny odcinek G–spust. Sufit nad K jest odizolowany do aktywacji G. Po upływie czasu dolna rynna zrzuca do K, koło ładuje się ponownie. Lustro nie odcina zasilania w trakcie kalibracji.

## L06 · Magnetic Foundry · 14–19 min

Wznowić odlewanie rdzeni. Debiut magnetyzmu, dwóch płyt i osłony laserowej. Pomarańczowa wyciąga stal z gniazd, czerwona zasila suwnicę, zielona zwalnia jej zaczep, fioletowa dociska tłok G, żółta przepala bezpiecznik T.

~~~
  G----^----C
  |         |
  A---=-----K----T
  |         |    |
  S---B-----H----#X
~~~

1. Z dołu przyciągnąć pierwszą skrzynię z prawej wnęki B na płytę B. Wysunie ona stopnie H–K. Wejść do K, następnie do C i zhakować sterownik suwnicy.
2. Przelecieć na linie do G. Obciążenie ^ zwalnia drugą skrzynię na wózek. Odwrócić grawitację pod tłokiem, by opuścić wózek na szynę A–K.
3. Z osłoniętej lewej półki przyciągnąć skrzynię na A. Zejść drabiną do S i wrócić przez H do K. Obie płyty razem otwierają przesłonę T, a skrzynia A przecina poziomy laser na wysokości kolan.
4. Przejść prawą stroną w cieniu skrzyni, odskoczyć z jej pokrywy na podest strzelecki nad A i trafić T ponad szyną. Wrócić wózkiem do K. Zatrzask wyłącza emiter i otwiera X przy obu obciążeniach.

Bez przeciwników. A znajduje się między emiterem po lewej i K. Podest osłania od góry nisza, wejście od sufitu zamknięte. Płyty mają płytkie zagłębienia. Utrata B po zapisie pozwala wrócić drabiną z K, utrata drugiej skrzyni przywraca ją na wózek po zwolnieniu zaczepu.

## L07 · Security Perimeter · 16–22 min

Odciąć nadzór nad granicą reaktora. Debiutują robot bojowy i naprawczy. A wymaga pomarańczowej do osłony, czerwonej do zabezpieczenia C i żółtej do tarczy T. B wymaga zielonej do wyciągarki ^, fioletowej do G i czerwonej do generatora F.

~~~
  T----C          G---F
  |    |          |   |
  H----P----#K----^---+
  |    |     |        |
  S----+     X#-------J
~~~

1. **A, wartownia.** W H zobaczyć zamknięte okno T. Zepchnąć stal z toru P w dół na płytę w osi pionowego lasera. P zasila C, stal osłania jego wnękę.
2. Wejść do C. Zhakować zabezpieczenie odsłaniające T. Naprawczy kursuje po szynie T–C. Zniszczyć go z galerii albo zdążyć przed naprawą.
3. Wrócić do H, wejść na lewy balkon i strzelić przez okno T. Trafienie odcina zasilanie naprawczego i otwiera K.
4. **B, zasilanie.** Z K rozbujać wyciągarkę ^, aby podnieść przeciwwagę zasłaniającą pion G. Wylądować po prawej i wejść od dołu na sufit G.
5. Docisk G zamyka obwód obejścia i wyłącza pole na podeście F. Zeskoczyć na F, zhakować generator przez 4 s. Wyłącza to kurtynę przy J. Zejść do J i wrócić dolnym obejściem do X pod K.

Bojowy na balkonie F ostrzeliwuje prawą półkę, pełna osłona oddziela go od terminala. Naprawa C zamyka tylko okno, ponowny hak zawsze dostępny. Krata pod F otwiera się od góry po odcięciu prądu. Strzał z S w T blokuje załamanie tunelu.

## L08 · Reactor District · 19–26 min

Przywrócić dwa niezależne obiegi reaktora. Debiut wyboru kolejności całych skrzydeł. A wymaga niebieskiej do syfonu U, zielonej do zawiesia ^ i czerwonej do pompy C. B wymaga pomarańczowej do transportu, fioletowej do przemiany toru G i żółtej do zapłonu T.

~~~
  C---^---+       G----T
  v       |       |    |
  H-------K---#X#-+    P
  ~       |       |    |
  U~~~~~~~+---S---B----+
~~~

1. **A, chłodzenie.** Z S przez K dotrzeć do H, zanurkować do U. Otworzyć podwodny zawór dopływu, wrócić mokrym skrótem do suchego K. Ciśnienie wysuwa kotwę nad H.
2. Z K przelecieć na linie do C. Naciąg otwiera zawór bezpieczeństwa. Hak pompy podnosi wodę w H i unosi pływak ponad zapadkę.
3. Wrócić jednokierunkowym zsypem do H jako niebieska. Dotknąć odsłoniętego górnego zaworu i spuścić wodę. Zapadka zachowuje sygnał A. Wrócić do K.
4. **B, zapłon.** Przez S wrócić do B. Odepchnąć skrzynię na dolną kołyskę P. Ciężar wysuwa półkę pod G, z której można dosięgnąć sufitu w bocznym szybie.
5. Nacisk na G obraca rozjazd i kieruje kołyskę na górny tor. Z galerii T przyciągnąć stal na górną płytę, aby odsłonić zapłonnik. Trafić go z przeciwległej krawędzi. Sygnał B zostaje zapisany.
6. Wrócić do K, gdzie dwa wskaźniki otwierają X. Dopuszczalna kolejność B przed A. K aktualizuje zapis po każdym powrocie z nowym sygnałem.

Dron krąży nad P, bojowy pilnuje balkonu przed ^. Ściana oddziela G od X do uzyskania obu sygnałów. Mechaniczny ogranicznik zatrzymuje skrzynię na końcu szyny. Pustą kołyskę przywołuje przycisk w B. Ponowny dopływ nie kasuje ukończonego obiegu.

## L09 · Quantum Laboratory · 22–30 min

Zsynchronizować dwa rezonatory korzystające ze wspólnego zasilania. Nowość stanowi przeniesienie energii bez utraty kalibracji. A wymaga czerwonej do rozdzielni C, niebieskiej do U i pomarańczowej do balastu P. B wymaga żółtej do T, zielonej do koła ^ i fioletowej do G.

~~~
   P----=----K----^----G
   |    =    |         |
   C----H----T----:----J
   |    ~    |         |
   S    U~~~~+        #X
~~~

1. **A, pamięć fazy.** Z C zhakować sterownik windy. Z H zanurkować do U i odkręcić zawór. Woda zasila siłownik windy, ale zalewa dojście do T.
2. Wrócić do H, zabrać windą stal i wysiąść po stronie P. Przyciągnąć balast na P. P odcina dopływ, opróżnia H i mechanicznie zatrzaskuje wzorzec fazy. Schody z H do K wysuwają się po odpływie.
3. Wrócić do C. Przełączyć zasilanie hakiem generatora na drugi rezonator. Naprawczy na szynie S–C próbuje przywrócić pierwszy tor. Zniszczyć go albo trafić z osuszonego H w T przed naprawą. T utrwala przekierowanie i odcina szynę. Wejść do K.
4. **B, synchronizacja.** Z K strzelić poziomo w drugi odbiornik T na wysokości galerii, co uruchamia 18 s cyklu. Przekroczyć ^ z naprężoną liną. Impuls rozpędza drugi rezonator.
5. Puścić linę i za przegrodą odwrócić grawitację w locie. Tu pole kończy się na osi ^. Nacisnąć G przed końcem cyklu. Zgodność faz zatrzaskuje pomost do J i odryglowuje X.
6. Zejść do J i przejść do X. Przy nieudanej próbie wrócić dolnym pomostem : do T i po schodach do K.

Dron patroluje dolny pomost. Ruch windy blokuje otwarta klapa załadunku, która zamyka się po pełnym wjeździe skrzyni. P pozostaje mechanicznie zablokowana po kalibracji. G ignoruje impuls bez napięcia ^ w tym samym cyklu. Zanik pomostu zrzuca na schody przy T. Spóźnienie zeruje tylko cykl B.

## L10 · Central Core · 25–35 min

Odłączyć redundancję, przełamać osłonę AI i odzyskać kontrolę. Nowość stanowi wykorzystanie wspólnej osłony do obrony i ataku. A wymaga pomarańczowej do dwóch płyt, czerwonej do generatora C i niebieskiej do U. B wymaga zielonej do ^, fioletowej do G, czerwonej do F oraz żółtej do oka O.

~~~
  C----=----P      G----F
  |         =      |    |
  S----H----Q---#K-^----J
       ~    |           |
       U~~~~+      X#---O
~~~

1. **A, izolacja.** Z H dotrzeć do Q. Przyciągnąć pierwszą skrzynię na Q. Płyta zasila windę do P. Wyjść na niej i odepchnąć drugą skrzynię na P. Razem odsłaniają generator C, górna skrzynia przecina wiązkę na drodze do niego.
2. Przejechać pomostem do C, odłączyć generator. Naprawczy na odcinku P–C może wznowić zasilanie. Zniszczyć go albo przed hakiem przesunąć drugą skrzynię na dalszy koniec szerokiej P, gdzie dodatkowy styk odcina szynę.
3. Odłączenie zalewa H po 3 s. Wrócić z C przez S w niebieskiej, przepłynąć H–U–Q. U przekierowuje chłodziwo, zatrzaskuje odłączenie i osusza dojście do K. Obie płyty muszą być obciążone w chwili impulsu U.
4. **B, osłona.** Z K przebyć na linie studnię ^. Napięcie otwiera na 15 s osłonę G. Za osią kotwy kończy się pole. Puścić linę, odwrócić grawitację w locie i docisnąć G. Otwiera to dojście do F i wyłącza pole wokół niego.
5. Zhakować zabezpieczenie F. Ciągła tarcza oka przechodzi w cykl 3 s zamknięcia i 4 s odsłonięcia. Zejść do J, gdzie zapis obejmuje oba wyłączone systemy.
6. **Konfrontacja.** Przy O pomarańczową przesuwać zapasową stalową osłonę między dwoma zagłębieniami. Zasłonić dolny laser, wskoczyć na skrzynię i strzelać ponad nią w otwarte oko. Po każdym trafieniu emiter zmienia stronę po ostrzeżeniu 3 s. Trzy trafienia w osobnych oknach wygaszają AI i otwierają X.

Bojowy na galerii P, naprawczy przy C, dron w studni nad prawym lądowiskiem. Boczna nisza przy O chroni podczas zmiany strony. Osłona oka pochłania nadmiarowe pociski. Naprawa przed U przywraca niski stan i dostęp do C. Upływ czasu przy G otwiera rynnę do K. Utrata osłony przy O przywraca ją w środkowym gnieździe, śmierć odtwarza J z pełnym zdrowiem AI. Nie ma połączenia z X przez dno syfonu.
