/* O projekcie: czym jest prototyp, jakie ma podejście, czego nie rozwiązuje. Pisane dla jury i każdego, kto dostanie link. */
import { H1, Lead, Btn, Punkty } from '../ui.jsx';

const OTWARTE = [
  ['Pomoc bliskiej osoby można nadużyć.',
    'Anna niczego nie wyśle sama, każdy jej krok trafia do dziennika, a dostęp wygasa. To jednak nie chroni przed presją w domu, kiedy ktoś stoi obok seniora i mówi, co ma zatwierdzić.',
    'Do rozważenia: sygnał alarmowy ukryty w aplikacji i kontakt z człowiekiem przy nietypowych zmianach.'],
  ['Trudności to dane o zdrowiu.',
    'To, że ktoś nie widzi albo nie wychodzi z domu, jest informacją wrażliwą. W prototypie zostaje tylko w przeglądarce.',
    'W prawdziwej usłudze trzeba rozstrzygnąć, czy w ogóle ją przechowywać, gdzie i kto może ją zobaczyć.'],
  ['Prawo sprawdziliśmy tylko częściowo.',
    'Wiemy, że wniosku o dowód nie złoży za dorosłego pełnomocnik, bo odciski palców i wzór podpisu trzeba złożyć osobiście, w urzędzie albo w domu. Gotowy dowód pełnomocnik odbierze tylko w szczególnych przypadkach, na przykład gdy urzędnik przyjął wniosek w domu w trybie specjalnym, przeznaczonym dla osób, które przez ciężką chorobę albo niepełnosprawność nie mogą przyjść do urzędu. Bliska osoba może za to pomóc przygotować wniosek.',
    'Przed wdrożeniem każdy taki komunikat musi sprawdzić prawnik i urząd.'],
  ['Prosty język to dodatkowa praca.',
    'Każde pismo w dwóch wersjach, urzędowej i prostej, to więcej pracy dla urzędów. Automatyczne tłumaczenie przez model językowy kusi, ale potrafi zgubić kwotę albo termin.',
    'Kwoty i terminy powinny zawsze pochodzić z danych urzędu, a oryginał pisma być jeden dotyk dalej.'],
  ['Nie każdy ma smartfon.',
    'Ten prototyp pomaga tym, którzy mają telefon, choćby z pomocą bliskiej osoby. Nie pomoże komuś, kto telefonu nie ma.',
    'Potrzebny jest równoległy kanał: telefon do konsultanta i zwykłe okienko w urzędzie.']
];

export default {
  'o-projekcie': () => ({
    tytul: 'O projekcie', tresc: <>
      <H1>O projekcie</H1>
      <Lead>„mObywatel dla każdego” to klikalny prototyp, w którym Koło Naukowe AI Red Team Lab PJATK pokazuje, jak mObywatel mógłby działać dla osób starszych i osób z niepełnosprawnościami. To nie jest aplikacja rządowa ani jej część. Wszystkie osoby, urzędy, adresy i kwoty są zmyślone.</Lead>

      <h2>Nasze podejście</h2>
      <p>Nie dokładamy efektownych funkcji. Chcemy, żeby każdy szczegół był przemyślany dla osoby, która boi się urzędowych spraw albo ma kłopot z telefonem.</p>
      <Punkty lista={[
        <><b>Nie trzeba wiedzieć, o co zapytać.</b> Ekran startowy sam pokazuje, co jest ważne teraz: termin płatności, kończący się dowód, możliwość zastrzeżenia PESEL.</>,
        <><b>Aplikacja dopasowuje się do człowieka.</b> Zamiast ustawień pyta, co sprawia trudność. To zmienia nie tylko wygląd, ale też działanie: osoba, która nie słyszy, widzi na pierwszym miejscu czat i wideorozmowę z tłumaczem języka migowego zamiast telefonu, a osoba, która nie wychodzi z domu, drogę bez wychodzenia.</>,
        <><b>Bliska osoba pomaga bez pożyczania hasła.</b> Widzi tylko jedną sprawę, niczego nie wysyła sama, a dostęp wygasa.</>,
        <><b>Zawsze jest wyjście.</b> Na każdym kroku można przerwać, cofnąć albo porozmawiać z człowiekiem.</>,
        <><b>Szacunek w języku.</b> Domyślnie „Pani” i „Pan”, prostymi zdaniami, bez urzędowego żargonu.</>
      ]} />

      <h2>Co można przeklikać</h2>
      <Punkty lista={[
        'Halina, 76 lat: pismo z urzędu wyjaśnione prosto i opłacone, z potwierdzeniem.',
        'Zastrzeżenie PESEL podpowiedziane, zanim ktoś pomyśli o oszustach.',
        'Nowy dowód: samodzielny wniosek w 4 krokach albo z pomocą córki. Przerwany wniosek wraca na start.',
        'Dowód „do sprawdzenia” na poczcie czy w aptece, bez oddawania telefonu.',
        'Przełącznik u góry pokazuje też telefon córki, która pomaga.'
      ]} />

      <h2>Jak to działa</h2>
      <p>Wyjaśnienie pisma prostym językiem napisali ludzie: w prawdziwej usłudze przygotowałby je urząd razem z pismem. Zdania wpisane własnymi słowami rozpoznają proste reguły, a gdy aplikacja nie zrozumie, proponuje listę spraw albo rozmowę z człowiekiem.</p>
      <p>Czytanie na głos i rozpoznawanie mowy używają funkcji wbudowanych w przeglądarkę. Rozpoznawanie mowy w niektórych przeglądarkach przesyła nagranie do ich producenta.</p>

      <h2>Jak to sprawdzamy</h2>
      <Punkty lista={[
        'Automatyczny test dostępności (axe-core) na wszystkich ekranach, w zwykłym trybie i w wysokim kontraście.',
        'Tekst rośnie razem z ustawieniami telefonu, a główne przyciski mają co najmniej 56 pikseli wysokości.',
        'Każdą ścieżkę przeszliśmy ręcznie w obu formach zwracania się i z różnymi trudnościami.'
      ]} />

      <h2>Czego ten prototyp nie rozwiązuje</h2>
      <ul className="otwarte">
        {OTWARTE.map(([tytul, opis, co]) => (
          <li key={tytul}><b>{tytul}</b>{opis}<span className="co">{co}</span></li>
        ))}
      </ul>

      <h2>Kto to zrobił</h2>
      <p>Koło Naukowe AI Red Team Lab, Polsko-Japońska Akademia Technik Komputerowych. Prototyp przygotowaliśmy na konkurs na lepszy prototyp mObywatela.</p>
      <p>Przy pisaniu kodu korzystaliśmy z asystenta AI (Claude). Koncepcję, decyzje i sprawdzenie ekranów zrobiliśmy sami.</p>

      <h2>Kod i licencje</h2>
      <p>Kod napisaliśmy od nowa w React i Vite (licencja MIT). Krój pisma to Inter (licencja SIL Open Font License). Z prototypu mobywatel.ai Janusza Cieszyńskiego (licencja MIT) nie przejęliśmy kodu: posłużył nam do analizy i porównania. Nie używamy godła, logo ani grafik aplikacji mObywatel.</p>
      <p>Kod źródłowy: <a href="https://github.com/juliansuszko/mobywatel-dla-kazdego">github.com/juliansuszko/mobywatel-dla-kazdego</a></p>

      <Btn href="#/start" w="big">Przejdź do prototypu</Btn>
    </>
  })
};
