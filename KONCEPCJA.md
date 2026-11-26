# Koncepcja (robocza): mObywatel dla każdego

(Wcześniejsza nazwa robocza: „mObywatel po ludzku”. Zgłaszamy jako Koło Naukowe AI Red Team Lab PJATK.)

> Prosty i dostępny mObywatel, który sam mówi, co jest ważne, i pozwala bezpiecznie poprosić o pomoc bliską osobę.

## 0. Główny przekaz (ustalone 8.11)

1. **Senior jako pełnoprawny użytkownik**, a nie tylko „mama kogoś, kto za nią załatwia”.
2. **„Nie musisz wiedzieć, o co zapytać.”** Aplikacja sama podpowiada sprawy i uprawnienia.
3. **AI w tle, nie zamiast interfejsu.** Prototyp ministra stawia na zasadę „AI zamiast menu”. My mówimy: prosty interfejs, który działa bez AI, a AI (Bielik) pomaga tylko tam, gdzie naprawdę jest potrzebne.

### Dlaczego AI nie na pierwszym planie
- Senior potrzebuje przewidywalności: ten sam przycisk zawsze w tym samym miejscu. Rozmowa za każdym razem wygląda inaczej.
- Model może się pomylić, a w sprawach urzędowych pomyłka kosztuje. Interfejs z przyciskami daje pewność.
- Puste pole tekstowe wymaga wiedzy, o co zapytać, a właśnie tej wiedzy brakuje.
- Aplikacja państwowa musi działać zawsze, także gdy model jest niedostępny.

### Gdzie AI naprawdę pomaga (i tylko tam)
- **„Wyjaśnij mi to”**: przekład urzędowego pisma na prosty język.
- **„Powiedz własnymi słowami”**: ktoś mówi „boję się, że ktoś weźmie na mnie kredyt”, a aplikacja wskazuje gotową sprawę (zastrzeżenie PESEL). AI tylko wskazuje drogę, a sprawę załatwia się zwykłymi, przewidywalnymi ekranami.
- AI niczego nie robi samo i zawsze pokazuje, skąd ma informację.

## 1. Problem

Prototyp ministra zastępuje menu rozmową z asystentem. To wygodne dla kogoś, kto **wie, o co zapytać**, dobrze widzi i sprawnie pisze. Zostają trzy grupy osób:

1. **Nie wiem, że mogę.** Ktoś, kto nie wie, że może zastrzec PESEL, nigdy o to nie zapyta. Puste pole „Co chcesz załatwić?” niczego mu nie podpowie.
2. **Nie dam rady sam.** Senior ze słabszym wzrokiem, drżącymi rękami albo lękiem przed „zepsuciem czegoś”. Dziś sprawy załatwiają za niego dzieci, często na jego telefonie i z jego hasłem.
3. **Interfejs nie jest dla mnie.** Osoba niewidoma (czytnik ekranu), z niepełnosprawnością ruchową, intelektualną albo po udarze. Dla niej czat z dymkami, chipami i kartami bywa trudny.

## 2. Dla kogo (persony)

| Osoba | Kim jest | Czego potrzebuje |
|---|---|---|
| **Halina, 76 lat** | wdowa, słabszy wzrok, córka mieszka w innym mieście | dużego tekstu, jednej rzeczy na ekranie, pewności, że nic nie zepsuje, pomocy córki |
| **Anna, 48 lat** | córka Haliny | bezpiecznie pomagać mamie zdalnie, bez pożyczania hasła |
| **Tomasz, 41 lat** | niewidomy, korzysta z czytnika ekranu | aplikacji, która działa z VoiceOver i TalkBack od pierwszego ekranu, a głos jest równorzędny z dotykiem |

## 3. Zasady projektu

1. **Zero pustego pola.** Ekran główny to „Co teraz ważne”: najwyżej 3 sprawy, każda z jednym dużym przyciskiem. Rozmowa jest dodatkiem, a nie jedyną drogą.
2. **Aplikacja przychodzi do Ciebie.** Przypomina o terminach (dowód, OC, przegląd, podatek) i podpowiada uprawnienia, o których ktoś nie wie: zastrzeżenie PESEL, ulgi i świadczenia.
3. **Jedna rzecz na ekranie.** Duży tekst, duże przyciski (co najmniej 56–64 px), wysoki kontrast, bez ikon bez podpisów.
4. **Prosty język.** Każde urzędowe pismo i komunikat ma wersję „po ludzku”, którą przygotowuje Bielik.
5. **Nic nie dzieje się przez przypadek.** Każdy krok można cofnąć, a czynność nieodwracalna jest wyraźnie oznaczona i ma opcję „Zapytaj bliską osobę”.
6. **Pomoc bliskiej osoby zamiast pożyczonego hasła.** Pełnomocnictwo z zakresem i terminem, które można odwołać. Właściciel konta zatwierdza każdą czynność jednym przyciskiem albo głosem.
7. **Dostępność od pierwszego dnia.** Semantyczny HTML, poprawne etykiety dla czytników, obsługa klawiaturą, cel WCAG 2.2 AA.
8. **Wygoda ustawiana pokazem, nie menu.** Przy pierwszym uruchomieniu: „Tak jest wygodnie?”, pokazujemy tekst w kilku rozmiarach, możliwość czytania na głos i wysoki kontrast.

## 4. Scenariusze pokazowe (do przeklikania)

**S1. „Czy wiesz, że możesz…” (proaktywność i zastrzeżenie PESEL)**
Halina otwiera aplikację i widzi kartę: „Dowód kończy się za 2 miesiące”, a pod nią: „Czy wiesz, że możesz zastrzec PESEL? To chroni przed kredytem wziętym na Twoje dane.” Zastrzeżenie zajmuje jeden ekran, prosty opis i jeden przycisk. Na końcu dostaje informację, że zastrzeżenie można cofnąć w każdej chwili.

**S2. „Nie rozumiem tego pisma” (Bielik i prosty język)**
Halina dostaje pismo z urzędu gminy. Dotyka „Wyjaśnij mi to” i Bielik streszcza: „Masz zapłacić 230 zł podatku od domu do 15 listopada.” Do wyboru: „Zapłać”, „Przypomnij mi”, „Poproś Annę o pomoc”.

**S3. „Pomóż mi, Aniu” (pomoc bliskiej osoby)**
Halina prosi córkę o pomoc przy wniosku o dowód. Anna widzi tylko to, na co mama się zgodziła, wypełnia wniosek, a mama zatwierdza go dużym przyciskiem „Tak, wyślij”. Mama widzi w historii, co i kiedy zrobiła Anna.

**S4. Tomasz i czytnik ekranu (dostępność)**
Te same sprawy w trybie „Prowadź mnie głosem”: aplikacja czyta, co jest ważne, a Tomasz odpowiada głosem albo gestem. Do pokazu w Sejmie: krótkie nagranie ekranu z dźwiękiem.

## 5. Rola Bielika

> **Decyzja z 26.11: nie dodajemy Bielika.** Prototyp nie używa żadnej AI. Prosty język pisma przygotowują ludzie (w prawdziwej usłudze: urząd razem z pismem), a zdania wpisane własnymi słowami rozpoznają proste reguły. Poniższy opis zostaje jako historia pomysłu.

- Przekład urzędowych pism i komunikatów na prosty język.
- Rozumienie, czego chce użytkownik, gdy mówi albo pisze własnymi słowami.
- Krótkie, ciepłe odpowiedzi w prostym języku, na przykład dla trybu głosowego.
- Pod publicznym linkiem: gotowe odpowiedzi z możliwością przełączenia na żywego Bielika (sposób hostingu do ustalenia).

## 6. Jak pokażemy przewagę nad prototypem ministra

- Test tych samych spraw w obu prototypach: ile kroków, ile miejsc, w których osoba się gubi, czy działa z czytnikiem ekranu.
- Test z prawdziwym seniorem (na przykład z babcią lub dziadkiem) i cytat z tego testu w opisie zgłoszenia.
- Wynik automatycznego testu dostępności (Lighthouse lub axe) obu prototypów.

## 7. Harmonogram (termin zgłoszeń do sprawdzenia: 30.11 czy 1.12?)

| Kiedy | Co |
|---|---|
| 5–9.11 | koncepcja, przeklikanie prototypu ministra z perspektywy Haliny i Tomasza, szkice ekranów |
| 10–16.11 | budowa: ekran główny, ustawienia wygody, S1 i S2 |
| 17–23.11 | S3, S4, podłączenie Bielika |
| 24–27.11 | test z seniorem, poprawki, test dostępności |
| 28–29.11 | publikacja pod linkiem, film, opis zgłoszenia (do 4000 znaków) |

## Otwarte pytania

- Nazwa i własna identyfikacja wizualna (bez godła i logo mObywatela).
- Sposób uruchomienia Bielika na żywo pod publicznym linkiem.
- Czy uda się przetestować prototyp z prawdziwym seniorem lub osobą niewidomą?
