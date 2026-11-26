/* Dane pokazowe. Wszystkie osoby i dokumenty są fikcyjne. */

export const OSOBA = {
  imie: 'Halina', wolacz: 'Halino', nazwisko: 'Nowicka', pesel: '50031412346', urodzona: '14 marca 1950',
  dowod: 'AYK 204517', dowodDo: '12 lutego 2027', adres: 'ul. Słoneczna 4 m. 2, 26-600 Radom',
  bliska: 'Anna', bliskaBier: 'Annę', bliskaDop: 'Anny', bliskaCel: 'Annie', bliskaNarz: 'Anną', bliskaRola: 'córka'
};

export const PISMO = {
  kwota: '111 zł', termin: '15 stycznia 2027', od: 'Urząd Miasta Radomia', co: 'opłata za śmieci', odebrane: '1 grudnia 2026'
};

export const SPRAWY_POMOCY = {
  dowod: { nazwa: 'wniosek o nowy dowód', widzi: ['imię, nazwisko i PESEL', 'adres zamieszkania', 'dane obecnego dowodu'], ikona: 'id' },
  pismo: { nazwa: 'pismo z urzędu miasta', widzi: ['treść tego jednego pisma', 'kwotę i termin płatności'], ikona: 'mail' }
};

export const nieWidzi = p => [p('Twoich', 'Pani') + ' pozostałych dokumentów', 'innych pism i płatności', p('Twojego', 'Pani') + ' konta w banku'];

/* Rozumienie zwykłych słów: proste reguły, bez sztucznej inteligencji (decyzja z 26.11).
   Gdy żadna reguła nie pasuje, aplikacja proponuje listę spraw albo człowieka. */
export const norm = t => t.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, '');

export const INTENCJE = [
  { re: /kredyt|pozycz|oszus|wyludz|pesel|zastrz|ukradl|kradzi|moje dane|bank|chwilowk/, href: '#/pesel', ikona: 'shield',
    tytul: 'Zastrzeż PESEL', opis: 'Ochrona przed kredytem wziętym na cudze dane' },
  { re: /pism|list|nie rozumiem|wezwan|decyzj|urzad|podat|zaplac|placi|oplat|rachun|smiec|odpad/, href: '#/pismo', ikona: 'mail',
    tytul: 'Pismo z urzędu, wyjaśnione prosto', opis: 'Opłata za śmieci: ' + PISMO.kwota + ' do 15 stycznia' },
  { re: /dowod|dokument|wazn|konczy|wygas|nowy dowod/, href: '#/dowod', ikona: 'id',
    tytul: 'Nowy dowód osobisty', opis: 'Obecny jest ważny do ' + OSOBA.dowodDo },
  { re: /pomoc|pomoz|corka|ania|anna|syn|wnuk|nie umiem|nie potrafie|nie wiem jak|trudn|sily|nie moge|isc do urzedu|niewidom|nie widze/,
    href: '#/pomoc', ikona: 'heart', tytul: 'Poproś bliską osobę o pomoc', opis: 'Anna (córka) pomoże w wybranej sprawie' },
  { re: /konsultant|czlowiek|zadzwon|telefon|infolin|porozmawiac/, href: '#/konsultant', ikona: 'phone',
    tytul: 'Porozmawiaj z konsultantem', opis: 'Prawdziwy człowiek, przez telefon' }
];

export const rozpoznaj = t => { const n = norm(t); return INTENCJE.filter(i => i.re.test(n)); };

/* przerwany wniosek: od razu do kroku, na którym ktoś skończył (bez klikania przez wstęp) */
export const KROKI_WNIOSKU = ['wniosek/dane', 'wniosek/zdjecie', 'wniosek/odbior', 'wniosek/podpis'];
export const dalszyKrok = S => '#/' + KROKI_WNIOSKU[Math.min(S.ws?.krok || 0, 3)];

/* miejsca wizyty (odciski palców i wzór podpisu) i odbioru dowodu (dane pokazowe) */
export const URZEDY = {
  radom: { nazwa: 'Urząd Miasta Radomia', gdzie: 'Centrum, 1,2 km od domu', dostep: ['podjazd i winda', 'pętla indukcyjna dla osób słabosłyszących'] },
  filia: { nazwa: 'Filia urzędu, punkt obsługi mieszkańców', gdzie: '2,8 km od domu, zwykle krótsza kolejka', dostep: ['wejście bez schodów', 'parking przy wejściu'] },
  dom: { nazwa: 'W domu', gdzie: 'Urzędnik przyjedzie do domu', dostep: [] }
};

export const PRZYKLADY = [
  'Boję się, że ktoś weźmie na mnie kredyt',
  'Nie rozumiem pisma, które dostałam',
  'Kończy mi się dowód',
  'Chcę, żeby córka mi pomogła'
];

/* „Co Ci sprawia trudność?”: każda trudność zmienia działanie aplikacji, nie tylko wygląd.
   Część z nich włącza też ustawienie wygody (patrz przelaczTrudnosc w stan.jsx). */
export const TRUDNOSCI = [
  { k: 'wzrok', ikona: 'eye', tytul: 'Słabo widzę', opis: 'Większy tekst od razu' },
  { k: 'niewidomy', ikona: 'speaker', tytul: 'Nie widzę albo widzę bardzo słabo', opis: 'Aplikacja czyta wszystko na głos' },
  { k: 'sluch', ikona: 'ucho', tytul: 'Słabo słyszę albo nie słyszę', opis: 'Zamiast dzwonienia: czat i tłumacz języka migowego' },
  { k: 'rece', ikona: 'dlon', tytul: 'Trudno mi trafić w przyciski', opis: 'Większe przyciski i więcej czasu na wszystko' },
  { k: 'jezyk', ikona: 'chat', tytul: 'Urzędowy język jest dla mnie trudny', opis: 'Pisma krótkimi, prostymi zdaniami' },
  { k: 'pamiec', ikona: 'clock', tytul: 'Łatwo zapominam o sprawach', opis: 'Jedna sprawa naraz i przypomnienia' },
  { k: 'dom', ikona: 'home', tytul: 'Trudno mi wyjść z domu', opis: 'Co da się załatwić bez wychodzenia' }
];

/* co jeszcze zmienia się w działaniu aplikacji (pokazywane po wyborze, żeby było jasne, co się stało) */
export const skutki = p => ({
  sluch: 'Przy kontakcie z konsultantem najpierw zaproponujemy czat i wideorozmowę z tłumaczem języka migowego, a nie telefon.',
  pamiec: 'Na ekranie startowym pokażemy jedną najważniejszą sprawę, a resztę schowamy niżej.',
  dom: 'Przy każdej sprawie powiemy, czy da się ją załatwić bez wychodzenia z domu. Na przykład po nowy dowód urzędnik może przyjść ' + p('do Ciebie.', 'do Pani.'),
  jezyk: 'Pisma z urzędów pokażemy w krótkich, prostych zdaniach.',
  rece: 'Przyciski będą większe, a komunikaty nie będą znikać za szybko.'
});
