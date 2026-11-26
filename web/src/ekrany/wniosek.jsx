/* Samodzielny wniosek o nowy dowód.
   Zasady: jedno pytanie na ekran, dane wpisane z rejestru, postęp zapisywany po każdym kroku,
   na każdym kroku wyjście awaryjne (pomoc bliskiej osoby albo człowieka), nic nie wysyła się bez podpisu. */
import Ikona from '../ikony.jsx';
import { OSOBA, URZEDY, KROKI_WNIOSKU as KROKI } from '../dane.js';
import { useStan, idz, ma } from '../stan.jsx';
import sprawy from './sprawy.jsx';
import { H1, Lead, Btn, Gotowe, Dane, Punkty, Wiersz, WierszAkcja, Wybor, Zaznacz, Kroki } from '../ui.jsx';



/* nagłówek kroku: pasek postępu, numer i informacja, że postęp jest zapisany */
const Krok = ({ n }) => <>
  <Kroki n={n} z={4} />
  <span className="tag">Krok {n} z 4</span>
</>;

/* na każdym kroku: spokojna informacja, że można przerwać, i wyjście awaryjne */
function Wyjscie() {
  const { p } = useStan();
  return <>
    <p className="muted small">Zapisujemy na bieżąco. {p('Możesz przerwać i wrócić', 'Można przerwać i wrócić')} w dowolnej chwili, z ekranu startowego.</p>
    <ul className="list">
      <Wiersz href="#/prosba/dowod" ikona="heart" tytul={'Poproś ' + OSOBA.bliskaBier + ', żeby dokończyła'} opis="Zobaczy tylko ten wniosek" />
      <Wiersz href="#/konsultant" ikona="phone" tytul="Porozmawiaj z człowiekiem" opis={'Konsultant zobaczy, na którym kroku ' + p('jesteś', 'Pani jest')} />
    </ul>
  </>;
}

/* zaznacz krok jako zrobiony i przejdź dalej */
const dalej = (zmien, n, cel, zmiana) => {
  zmien(d => { d.ws = { ...d.ws, ...zmiana, krok: Math.max(d.ws?.krok || 0, n) }; });
  idz(cel);
};

function Zdjecie() {
  const { S, p, zmien } = useStan();
  const foto = S.ws?.foto;
  const wybierz = f => zmien(d => { d.ws = { ...d.ws, foto: f }; });
  return <>
    <Krok n={2} />
    <H1>Zdjęcie do dowodu</H1>
    <Lead>Musi być aktualne, zrobione najwyżej 6 miesięcy temu. {p('Sprawdzimy je za Ciebie', 'Sprawdzimy je za Panią')}, zanim cokolwiek wyślemy.</Lead>
    {!foto && <>
      <ul className="list">
        <WierszAkcja ikona="eye" tytul="Zrobię zdjęcie telefonem" opis="Podpowiemy, jak stanąć i gdzie patrzeć" onClick={() => wybierz('aparat')} />
        <WierszAkcja ikona="card" tytul="Mam zdjęcie od fotografa" opis="Wystarczy sfotografować je telefonem" onClick={() => wybierz('papier')} />
      </ul>
      <p className="muted small">W prototypie zdjęcie jest udawane.</p>
    </>}
    {foto && <>
      <div className="photocheck">
        <div className="pc-img" aria-hidden="true"><Ikona n="user" /></div>
        <div>
          <b>Zdjęcie spełnia wymagania</b>
          <ul>
            <li><Ikona n="check" />Twarz dobrze widoczna</li>
            <li><Ikona n="check" />Jasne, gładkie tło</li>
            <li><Ikona n="check" />Oczy otwarte, bez ciemnych okularów</li>
          </ul>
        </div>
      </div>
      <Btn w="big" onClick={() => dalej(zmien, 2, '#/wniosek/odbior')}>Dalej</Btn>
      <Btn w="second" onClick={() => wybierz(null)}>Zrób inne zdjęcie</Btn>
    </>}
    <Wyjscie />
  </>;
}

function Odbior() {
  const { S, p, zmien } = useStan();
  const dom = ma(S, 'dom'), sluch = ma(S, 'sluch');
  const wybrany = S.ws?.urzad || (dom ? 'dom' : null);
  const tlumacz = S.ws?.tlumacz ?? sluch;
  const opcje = dom ? ['dom', 'radom', 'ustronie'] : ['radom', 'ustronie'];
  return <>
    <Krok n={3} />
    <H1>Gdzie {p('odbierzesz', 'odbierze Pani')} dowód?</H1>
    <Lead>Odbiór to jedyna wizyta. Wtedy urząd pobiera odciski palców i wzór podpisu, dlatego trzeba być osobiście.</Lead>
    {opcje.map(k => {
      const u = URZEDY[k];
      return <Wybor key={k} wybrany={wybrany === k}
        ex={k === 'dom' ? p('U Ciebie w domu', 'U Pani w domu') : u.nazwa}
        lbl={k === 'dom' ? 'Urzędnik przywiezie dowód i pobierze odciski palców i wzór podpisu. Tak można, gdy choroba albo niepełnosprawność nie pozwala przyjść.' : u.gdzie + '. ' + u.dostep.join(', ') + '.'}
        onClick={() => zmien(d => { d.ws = { ...d.ws, urzad: k }; })} />;
    })}
    {wybrany !== 'dom' && <Zaznacz wl={tlumacz} ikona="ucho" tytul="Tłumacz języka migowego przy odbiorze"
      opis="Bezpłatny. Zamówimy go wcześniej" onClick={() => zmien(d => { d.ws = { ...d.ws, tlumacz: !tlumacz }; })} />}
    <Btn w="big" aria-disabled={wybrany ? undefined : 'true'}
      onClick={() => wybrany && dalej(zmien, 3, '#/wniosek/podpis', { urzad: wybrany, tlumacz: wybrany !== 'dom' && tlumacz })}>Dalej</Btn>
    {!wybrany && <p className="muted small">{p('Wybierz', 'Proszę wybrać')} jedno miejsce.</p>}
    <Wyjscie />
  </>;
}

export default {
  /* początek: co będzie potrzebne i ile to trwa; jeśli wniosek był przerwany, wracamy do miejsca przerwania */
  'wniosek': ctx => {
    const { S, p } = ctx;
    if (S.wniosek !== 'brak') return sprawy['dowod/status'](ctx);
    const krok = S.ws?.krok || 0;
    return {
      tytul: 'Wniosek o dowód', hero: ['id', 'blue'], tresc: <>
        <H1>Wniosek o nowy dowód</H1>
        <Lead>To 4 krótkie kroki, około 5 minut. Dane {p('wpiszemy za Ciebie', 'wpiszemy za Panią')}.</Lead>
        <Punkty ol lista={[
          <><b>Sprawdzenie danych</b> z rejestru.</>,
          <><b>Zdjęcie</b>: telefonem albo od fotografa.</>,
          <><b>Miejsce odbioru</b> dowodu.</>,
          <><b>Podpis w telefonie</b>: odciskiem palca albo kodem PIN.</>
        ]} />
        <p>Nic nie zostanie wysłane, dopóki {p('nie podpiszesz', 'nie podpisze Pani')} wniosku w ostatnim kroku.</p>
        {krok > 0 && krok < 4
          ? <><Btn href={'#/' + KROKI[krok]} w="big">Dokończ od kroku {krok + 1}</Btn>
              <Btn href="#/wniosek/dane" w="second">Zacznij od początku</Btn></>
          : <Btn href="#/wniosek/dane" w="big">Zaczynamy</Btn>}
      </>
    };
  },

  'wniosek/dane': ({ p, zmien }) => ({
    tytul: 'Twoje dane', tresc: <>
      <Krok n={1} />
      <H1>{p('Czy Twoje dane się zgadzają?', 'Czy dane się zgadzają?')}</H1>
      <Lead>{p('Wpisaliśmy je za Ciebie z rejestru PESEL.', 'Wpisaliśmy je za Panią z rejestru PESEL.')}</Lead>
      <Dane wiersze={[
        ['Imię i nazwisko', OSOBA.imie + ' ' + OSOBA.nazwisko],
        ['Data urodzenia', OSOBA.urodzona],
        ['PESEL', OSOBA.pesel],
        ['Adres', OSOBA.adres],
        ['Powód wniosku', 'Kończy się ważność dowodu']
      ]} />
      <Btn w="big" onClick={() => dalej(zmien, 1, '#/wniosek/zdjecie')}>Tak, wszystko się zgadza</Btn>
      <Btn href="#/wniosek/dane-blad" w="second">Coś się nie zgadza</Btn>
      <Wyjscie />
    </>
  }),

  'wniosek/dane-blad': ({ p }) => ({
    tytul: 'Coś się nie zgadza', hero: ['chat', 'blue'], tresc: <>
      <H1>Co się nie zgadza?</H1>
      <Lead>Dane w rejestrze poprawia urząd, nie aplikacja. Najczęściej wystarczy jeden telefon.</Lead>
      <ul className="list">
        <Wiersz href="#/konsultant" ikona="phone" tytul="Adres albo nazwisko" opis="Konsultant powie, co zrobić, i zapisze sprawę" />
        <Wiersz href="#/konsultant" ikona="phone" tytul="Coś innego" opis="Porozmawiaj z człowiekiem" />
      </ul>
      <p className="muted small">{p('Twój', 'Pani')} wniosek poczeka. Po poprawce dokończymy go od tego miejsca.</p>
    </>
  }),

  'wniosek/zdjecie': () => ({ tytul: 'Zdjęcie', tresc: <Zdjecie /> }),
  'wniosek/odbior': () => ({ tytul: 'Miejsce odbioru', tresc: <Odbior /> }),

  'wniosek/podpis': ({ S, p, potwierdz }) => {
    const u = URZEDY[S.ws?.urzad || 'radom'];
    return {
      tytul: 'Sprawdź i podpisz', tresc: <>
        <Krok n={4} />
        <H1>{p('Sprawdź i podpisz wniosek', 'Proszę sprawdzić i podpisać wniosek')}</H1>
        <Dane wiersze={[
          ['Wniosek', 'Nowy dowód osobisty'],
          ['Dla', OSOBA.imie + ' ' + OSOBA.nazwisko],
          ['Zdjęcie', 'Dodane dziś, spełnia wymagania'],
          ['Odbiór', S.ws?.urzad === 'dom' ? p('U Ciebie w domu', 'U Pani w domu') : u.nazwa],
          ...(S.ws?.tlumacz ? [['Przy odbiorze', 'Tłumacz języka migowego']] : []),
          ['Opłata', 'Bezpłatnie']
        ]} />
        <p>{p('Podpiszesz', 'Podpisze Pani')} odciskiem palca albo kodem PIN, tak jak przy logowaniu.</p>
        <Btn w="big" onClick={() => potwierdz('#/wniosek/gotowe', 'wniosekSam')}>Podpisz i wyślij</Btn>
        <Btn href="#/wniosek/odbior" w="second">Wróć i popraw</Btn>
      </>
    };
  },

  'wniosek/gotowe': ({ S, p }) => {
    const dom = S.urzad === 'dom';
    return {
      tytul: 'Wniosek wysłany', tresc: <>
        <Gotowe>Gotowe. Wniosek jest wysłany.</Gotowe>
        <Lead>Urząd przygotuje dowód, zwykle w ciągu 30 dni. {p('Napiszemy do Ciebie', 'Napiszemy do Pani')}, gdy będzie gotowy.</Lead>
        <p>{dom
          ? 'Wtedy urząd zadzwoni, żeby umówić dzień, w którym urzędnik przywiezie dowód.'
          : 'Miejsce odbioru: ' + URZEDY[S.urzad || 'radom'].nazwa + '. ' + p('Pójdziesz tam raz', 'Pójdzie Pani tam raz') + ', a urząd pobierze wtedy odciski palców i wzór podpisu.'}</p>
        <p className="muted small">Obecny dowód jest ważny do {OSOBA.dowodDo}. Do tego czasu {p('możesz', 'może Pani')} go normalnie używać.</p>
        <Btn href="#/dowod/status" w="big">Zobacz, co dalej</Btn>
        <Btn href="#/start" w="second">Wróć na start</Btn>
      </>
    };
  }
};
