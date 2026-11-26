# Audyt prototypu ministra: prostota i dostępność

Data: 8.11.2026. Wersja: lokalna, bez kluczy API, czyli tryb scenariuszy. **Taką samą wersję widzi jury pod publicznym linkiem.**
Perspektywa: Halina (76 lat, słabszy wzrok) i Tomasz (niewidomy, czytnik ekranu).
Narzędzia: przeklikanie w przeglądarce, pomiary w DOM, automatyczny test axe-core 4.10 (WCAG 2.2 AA i dobre praktyki).

## Najważniejsze liczby (do opisu zgłoszenia)

| Co sprawdziliśmy | Wynik w prototypie ministra |
|---|---|
| Pytania zadane własnymi słowami, które prototyp zrozumiał | **0 z 5** („Boję się, że ktoś weźmie na mnie kredyt”, „Nie rozumiem pisma, które dostałam”, „Mama nie ma siły iść do urzędu”, „Jestem niewidoma, pomóż mi”, „Co mi się należy?”) |
| Czy aplikacja sama podpowiada zastrzeżenie PESEL? | **Nie.** Opcja jest schowana w szczegółach mDowodu albo trzeba wpisać dokładnie „zastrzeż PESEL” |
| Rozmiary tekstu | **108** deklaracji w pikselach, **0** względnych. Powiększenie tekstu w ustawieniach telefonu nic nie zmienia (sprawdzone) |
| Typowy rozmiar tekstu | 12–16 px, najmniejszy około 10 px |
| Przyciski w nagłówku | 38–40 px, same ikony bez podpisów (skaner, skrzynka, historia, nowa rozmowa) |
| Najmniejsze przyciski | 28–29 px („Pokaż dane”, „+ Nowa rozmowa”), zalecane minimum to 44–48 px |
| Błędy axe-core (WCAG 2.2 AA i dobre praktyki) | **8 rodzajów**: 1 krytyczny, 4 poważne, 3 umiarkowane |
| Kontrast | **35 elementów** z tekstem na gradientach i zdjęciach, których test nie umiał zweryfikować (do ręcznego sprawdzenia) |
| Tryb lub widok dla seniora | **Brak.** 84-letnia Halina występuje tylko jako mama innej persony |

## Co działa dobrze (nie kopiujemy, ale musimy to przebić)

- **Jest proaktywność terminów.** Kafelek „Do załatwienia” pokazuje pismo z urzędu skarbowego, koniec OC i podatek. Proaktywność sama w sobie nie wystarczy jako nasz wyróżnik. Musimy pójść dalej: **podpowiadać uprawnienia, o których ktoś nie wie**, a nie tylko terminy.
- **Zastrzeżenie PESEL, gdy już się o nie zapyta, jest świetne:** jedna karta, prosty opis skutków („do lekarza, apteki czy urzędu pójdziesz jak dotąd”) i dwa przyciski.
- **Pismo z urzędu skarbowego:** asystent sam znajduje faktury w plikach, przygotowuje odpowiedź i wysyła przez e-Doręczenia. Bardzo mocny scenariusz.
- Karty potwierdzenia ze źródłem danych i informacją, co da się cofnąć.

## Znalezione problemy

### 1. Ślepa uliczka dla kogoś, kto nie zna słów urzędowych
W wersji pod linkiem rozmowa działa na słowach kluczowych. Każde z 5 pytań zadanych zwykłymi słowami kończy się odpowiedzią „Tego w tej wersji jeszcze nie załatwię” i podpowiedziami bez związku z pytaniem, na przykład „Kupuję używane auto”. Pytanie „Nie rozumiem **pisma**” nie działa, bo wzorzec szuka słowa „pismo”.
Osoba, która boi się wyłudzenia kredytu, nie dowie się, że może zastrzec PESEL.

### 2. Tekst nie powiększa się razem z ustawieniami telefonu
Wszystkie rozmiary czcionek są w pikselach. Senior, który ma w telefonie ustawiony duży tekst, zobaczy w aplikacji drobny tekst 12–16 px.

### 3. Małe cele dotyku i nakładające się karty
- Ikony w nagłówku mają 38–40 px, a przyciski „Pokaż dane” i „+ Nowa rozmowa” 28–29 px.
- Karty w stosie przykrywają się. axe wykrył 5 celów dotyku, z których widoczny jest pasek o wysokości **1 px**.
- To trudne dla osoby z drżeniem rąk.

### 4. Problemy dla czytnika ekranu (axe-core)
- **Krytyczny:** menu bez wymaganych elementów potomnych (`aria-required-children`).
- **Poważne:** okno dialogowe bez nazwy, element ukryty dla czytnika, ale nadal osiągalny klawiszem Tab, przycisk zagnieżdżony w przycisku (karta mDowodu), za małe cele dotyku.
- **Umiarkowane:** brak głównego obszaru strony (`main`), brak nagłówka pierwszego stopnia, treść poza obszarami nawigacyjnymi.

### 5. Ikony bez podpisów
Pięć ikon w nagłówku ma etykiety tylko dla czytnika ekranu. Osoba widząca, ale niepewna, nie wie, co oznacza ikona skanera czy historii.

### 6. Urzędowy język zamiast prostego
Wyjaśnienie pisma brzmi: „Urząd prosi o udokumentowanie ulgi termomodernizacyjnej z zeznania PIT-37 za 2025 r.” To streszczenie, ale nie przekład na prosty język. Brakuje wersji typu „Urząd chce zobaczyć faktury za docieplenie domu, bo odliczyłaś je od podatku”.

### 7. Senior nie jest użytkownikiem
Halina (84 lata) jest w danych tylko jako mama Ewy, która może zobaczyć jej recepty dzięki upoważnieniu w IKP. Nie ma widoku dla samej Haliny ani pełnomocnictwa w aplikacji, z którym bliska osoba pomaga, a senior zatwierdza.

## Wnioski dla naszego prototypu

1. **Proaktywność uprawnień, nie tylko terminów:** „Czy wiesz, że możesz…” (PESEL, ulgi, świadczenia).
2. **Żadnych ślepych uliczek:** aplikacja rozumie proste zdania, a gdy nie rozumie, proponuje prostą listę spraw albo kontakt z człowiekiem. (Pierwotnie planowaliśmy do tego Bielika; 26.11 zdecydowaliśmy, że prototyp działa bez AI.)
3. **Tekst w jednostkach względnych** i przełącznik rozmiaru: 18–20 px na start, z możliwością powiększenia do 200% bez rozjeżdżania się układu.
4. **Cele dotyku co najmniej 56 px,** bez nakładających się kart.
5. **Ikony zawsze z podpisem.**
6. **Prosty język** w każdym komunikacie, z przyciskiem „Wyjaśnij prościej”.
7. **Senior jako pełnoprawny użytkownik** plus pełnomocnictwo dla bliskiej osoby.
8. **Mierzalny cel:** 0 błędów axe-core, przejście scenariuszy z czytnikiem ekranu i test z prawdziwym seniorem.

## Zastrzeżenie (żeby porównanie było uczciwe)

Badaliśmy wersję skryptową, czyli tę, którą widzi jury. Pełna wersja z modelem AI zrozumiałaby więcej pytań zadanych zwykłymi słowami. Problemy 2–7 dotyczą jednak samego interfejsu, więc występują w obu wersjach.
