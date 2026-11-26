# Mapa ekranów (wersja 1)

Persona pokazowa: **Halina Nowicka, 76 lat, Radom** (dane fikcyjne). Córka: **Anna**.
Dzień pokazu w aplikacji: 8 listopada 2026.

## Technika
- Aktualna wersja: **React + Vite** w folderze `web/` (`npm run dev` → http://127.0.0.1:8810, `npm run build` → statyczny folder `web/dist/`, gotowy do wrzucenia pod dowolny adres).
- `?reset` w adresie czyści stan pokazu.
- Folder `app/` to poprzednia wersja w czystym JS, zostawiona do porównania.
- Ekrany: `web/src/ekrany/*.jsx` (każda trasa zwraca `tytul`, `hero`, `tresc`), stan i mowa: `web/src/stan.jsx`, dane pokazowe: `web/src/dane.js`.

## Zasady wyglądu
- Krój **Inter**, tekst bazowy 20 px w jednostkach względnych, więc rośnie razem z ustawieniami telefonu.
- Jasnoszare tło, białe karty z miękkim cieniem, kolorowe kafelki ikon (granat: sprawy, czerwień: terminy, bursztyn: „Czy wiesz, że…”, zieleń: pomoc bliskiej osoby).
- Dokumenty jako karty jak w portfelu (własne gradienty, bez godła i logo), ale ułożone jedna pod drugą, nie w nakładającym się stosie.
- Na komputerze aplikacja jest w ramce telefonu, a pasek „Pokaz” jest poza telefonem.
- Kontrast białego tekstu na kolorowych kartach: co najmniej 5,1:1 (sprawdzone).
- Przyciski co najmniej 56 px wysokości, zawsze z napisem. Ikona nigdy nie występuje sama.
- Jedna główna czynność na ekranie: duży przycisk na dole treści.
- Zawsze widoczne: „Wstecz” z napisem, „Czytaj na głos” i dolne menu z 4 podpisanymi pozycjami.
- Nawigacja przez adresy, więc systemowy przycisk „wstecz” działa jak należy.

## Ekrany

| # | Ekran | Co na nim jest |
|---|---|---|
| 0 | **Witaj: wygoda** (3 kroki) | rozmiar tekstu pokazany na przykładzie, czytanie na głos, wysoki kontrast; każdy krok można pominąć |
| 1 | **Start** | „Dzień dobry, Halino” i „Co teraz ważne”: najwyżej 3 karty, pod nimi duży przycisk „Powiedz, czego potrzebujesz” |
| 2 | **Powiedz własnymi słowami** | mikrofon albo pisanie, przykładowe zdania; gdy aplikacja nie zrozumie: lista spraw i kontakt z człowiekiem (nigdy ślepa uliczka) |
| 3 | **Czy wiesz, że… PESEL** | 3 proste zdania: co to daje, czego nie blokuje, że można cofnąć |
| 3a | Potwierdzenie | podsumowanie, „Tak, zastrzegam”, „Nie, wróć” |
| 3b | Gotowe | co się zmieniło, jak cofnąć |
| 4 | **Pismo po ludzku** | wyjaśnienie prostym językiem (przygotowane przez ludzi, bez AI), kwota i termin dużymi literami, „Zobacz oryginał” |
| 4a | Oryginał pisma | pełny urzędowy tekst |
| 4b | Zapłać | podsumowanie płatności, potwierdzenie |
| 4c | Przypomnij mi | wybór: dzień przed, 3 dni przed |
| 5 | **Dokumenty** | lista dokumentów (nie stos kart), każdy z dużym napisem i stanem ważności |
| 5a | Mój dowód | dane dużym tekstem, przycisk „Pokaż do sprawdzenia” |
| 6 | **Sprawy** | wszystkie sprawy w prostych grupach, zawsze z podpisem |
| 7 | **Pomoc** | „Poproś Annę o pomoc” (wersja 2), „Zadzwoń do konsultanta”, ustawienia wygody |

## Wersja 2: „Pomóż mi, Aniu” (zrobione 8.11)

Pasek „Pokaz” na górze przełącza między telefonem Haliny i telefonem Anny (telefon Anny ma zielony kolor akcji).

| # | Kto | Ekran | Co na nim jest |
|---|---|---|---|
| 8 | Halina | **W czym Anna ma pomóc?** | wybór jednej sprawy (dowód albo pismo) |
| 8a | Halina | **Co zobaczy Anna?** | co Anna zobaczy, czego nie zobaczy, że niczego nie wyśle sama, że dostęp skończy się sam |
| 8b | Halina | Prośba wysłana | link „Pokaz: zobacz, co widzi Anna” |
| 9 | Anna | **Start Anny** | „Mama prosi Cię o pomoc: wniosek o nowy dowód” |
| 9a | Anna | **Wniosek dla mamy** | dane z rejestru, zdjęcie, urząd odbioru; jedyny przycisk to „Wyślij mamie do zatwierdzenia” |
| 10 | Halina | **Sprawdź wniosek** (karta na starcie) | podsumowanie, co dalej, „Tak, wyślij” albo „Coś jest nie tak” (wiadomość do Anny) |
| 10a | Halina | Gotowe i **oś czasu sprawy** | wniosek wysłany, wizyta w urzędzie do 8 grudnia, odbiór |
| 11 | Halina | **Kto ma dostęp do moich spraw** | Anna i zakres, „Odbierz dostęp”, dziennik „Co się działo” |

## Wersja 3: „Dla każdego” (zrobione 9.11)
- Zamiast ustawień: **„Co sprawia Ci trudność?”** (wzrok, brak wzroku, słuch, ręce, urzędowy język, pamięć, wyjście z domu). Zaznaczenie zmienia wygląd *i działanie*: konsultant najpierw czat i tłumacz migowy, pismo w prostych zdaniach, start z jedną sprawą naraz, dowód bez wychodzenia z domu (wizyta urzędnika).
- **Dowód na jedno dotknięcie** ze startu i ekran „Pokaż do sprawdzenia” (duże dane i kod, bez oddawania telefonu). To samo dla legitymacji emeryta.
- Sprawy podzielone na „Do załatwienia” i „Załatwione”, z potwierdzeniem zapłaty.
- „Jak rozpoznać oszusta” w Pomocy.
- Szczegóły: „Anuluj” przy każdym potwierdzeniu, komunikaty widoczne 6 s, jeden format dat, mniej przycisków na ekranie pisma, bez żargonu (e-Doręczenia, BLIK).

## Wersja 3.1 (zrobione 11.11)
- **Forma „Pani”** domyślnie, z wyborem w powitaniu („Jak mamy się zwracać?”) i w Pomocy. Telefon Anny po imieniu.
- **Samodzielny wniosek o dowód**: 4 kroki (dane z rejestru, zdjęcie ze sprawdzeniem, miejsce odbioru z informacją o dostępności, podpis). Postęp zapisany po każdym kroku; przerwany wniosek wraca na start jako „Dokończ wniosek” i otwiera się od razu na właściwym kroku. Na każdym kroku wyjście: pomoc Anny albo konsultant.
- Poprawka merytoryczna: odciski palców i wzór podpisu pobiera się **przy składaniu wniosku**, osobiście (w urzędzie albo w domu). Odbiór osobiście; gdy urzędnik przyjął wniosek w domu, dowód może odebrać pełnomocnik.
- Do sprawdzenia w przepisach przed pokazem: wydanie dowodu w miejscu pobytu, tłumacz PJM przy odbiorze, terminy.

## Wersja 4 (kolejny krok)
- ~~Podłączenie Bielika~~: decyzja z 26.11, nie dodajemy Bielika ani innej AI. Prototyp działa na prostych regułach i tekstach przygotowanych przez ludzi.
- Samodzielny wniosek o dowód (bez pomocy Anny).
- Publikacja pod publicznym linkiem.
