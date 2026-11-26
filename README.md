# mObywatel dla każdego (prototyp)

Klikalny prototyp Koła Naukowego AI Red Team Lab PJATK na konkurs na lepszy prototyp mObywatela.

**Prototyp online: https://mobywatel-dla-kazdego.netlify.app/**

Pokazuje aplikację, która dopasowuje się do człowieka: do osoby starszej, niewidomej, głuchej,
z drżeniem rąk albo do kogoś, kto nie wychodzi z domu.

**To nie jest aplikacja rządowa ani jej część.** Wszystkie osoby, urzędy, adresy i kwoty są zmyślone.
Nie używamy godła, logo ani grafik aplikacji mObywatel.

## Co można przeklikać

- **„Co sprawia Pani trudność?”** zamiast ustawień. Zaznaczenie zmienia działanie aplikacji, nie tylko wygląd.
- **Ekran startowy, który sam mówi, co jest ważne**: termin płatności, kończący się dowód, możliwość zastrzeżenia PESEL.
- **Pismo z urzędu prostym językiem**, z oryginałem obok, zapłatą i potwierdzeniem.
- **Nowy dowód**: samodzielny wniosek w 4 krokach (postęp zapisywany, przerwany wniosek wraca na start) albo z pomocą córki, która widzi tylko tę jedną sprawę i niczego nie wysyła sama.
- **Dowód „do sprawdzenia”** na poczcie czy w aptece, bez oddawania telefonu.
- Forma „Pani” domyślnie, z wyborem formy po imieniu.

Pokaz zaczyna się od początku po dopisaniu `?reset` do adresu.

## Uruchomienie

Potrzebny jest Node.js 20 lub nowszy.

```bash
cd web
npm install
npm run dev      # http://127.0.0.1:8810
npm run build    # gotowa strona w web/dist
```

Prototyp online stoi na Netlify (zawartość folderu `web/dist`). W repozytorium jest też
gotowa publikacja na GitHub Pages (`.github/workflows/pages.yml`).

## Struktura

- `web/src/ekrany/`: ekrany (każda trasa zwraca tytuł i treść)
- `web/src/stan.jsx`: stan pokazu, forma zwracania się, czytanie na głos
- `web/src/dane.js`: dane pokazowe
- `KONCEPCJA.md`, `EKRANY.md`: koncepcja i mapa ekranów
- `AUDYT-PROTOTYPU-MINISTRA.md`: analiza prototypu mobywatel.ai, z którym się porównujemy

## Jak to działa

Wyjaśnienia pism napisali ludzie, a zdania wpisane własnymi słowami rozpoznają proste reguły.
Gdy aplikacja nie zrozumie, proponuje listę spraw albo rozmowę z człowiekiem.

Przy pisaniu kodu korzystaliśmy z asystenta AI (Claude). Koncepcję, decyzje i sprawdzenie ekranów
zrobiliśmy sami.

## Licencje

Kod: MIT (plik `LICENSE`). Krój pisma Inter: SIL Open Font License. React i Vite: MIT.
Z prototypu mobywatel.ai Janusza Cieszyńskiego (MIT) nie przejęliśmy kodu; posłużył do analizy i porównania.
