/* Sprawy Haliny: PESEL, pismo, dowód, dokumenty, lista spraw, konsultant */
import Ikona from '../ikony.jsx';
import { OSOBA, PISMO, URZEDY, dalszyKrok } from '../dane.js';
import { idz, ma } from '../stan.jsx';
import { H1, Lead, Btn, Gotowe, Dane, Punkty, Wiersz, DOK } from '../ui.jsx';

/* krótka informacja, że ekran jest dopasowany do zaznaczonej trudności (żeby zmiana nie była zagadką) */
const Dopasowane = ({ children }) => <p className="fit"><Ikona n="check" /><span>{children}</span></p>;

const peselGotowe = ({ p, zmien, toast }) => ({
  tytul: 'Gotowe', tresc: <>
    <Gotowe>Gotowe. {p('Twój', 'Pani')} PESEL jest zastrzeżony.</Gotowe>
    <Lead>Od teraz bank sprawdzi zastrzeżenie, zanim komukolwiek da kredyt na {p('Twoje', 'Pani')} dane.</Lead>
    <p>{p('Gdy będziesz chciała sama wziąć kredyt, cofniesz zastrzeżenie tutaj w kilka sekund.', 'Gdy będzie Pani chciała sama wziąć kredyt, cofnie Pani zastrzeżenie tutaj w kilka sekund.')}</p>
    <Btn href="#/start" w="big">Wróć na start</Btn>
    <Btn w="plain" onClick={() => { zmien(d => { d.pesel = false; }); idz('#/pesel'); toast('Zastrzeżenie PESEL cofnięte'); }}>
      Cofnij zastrzeżenie
    </Btn>
  </>
});

/* po zapłacie: potwierdzenie, które można pokazać albo wysłać */
const pismoGotowe = ({ p, toast }) => ({
  tytul: 'Zapłacone', tresc: <>
    <Gotowe>Zapłacone. Dziękujemy.</Gotowe>
    <Lead>Za śmieci do końca marca {p('nie masz', 'nie ma Pani')} już nic do zapłacenia.</Lead>
    <h2>Potwierdzenie zapłaty</h2>
    <Dane wiersze={[
      ['Komu', PISMO.od],
      ['Za co', 'Opłata za śmieci, styczeń–marzec 2027'],
      ['Kwota', PISMO.kwota],
      ['Kiedy', '8 grudnia 2026'],
      ['Numer potwierdzenia', 'RD/2026/12/48213']
    ]} />
    <p className="muted small">Potwierdzenie zostaje w zakładce Sprawy, w części „Załatwione”.</p>
    <Btn href="#/start" w="big">Wróć na start</Btn>
    <Btn w="second" ikona="wyslij" onClick={() => toast('Wysłano potwierdzenie do ' + OSOBA.bliskaDop)}>Wyślij potwierdzenie {OSOBA.bliskaCel}</Btn>
  </>
});

const LIST = `Szanowna Pani,

uprzejmie przypominam, iż zgodnie z uchwałą Rady Miejskiej w sprawie terminu, częstotliwości i trybu uiszczania opłaty za gospodarowanie odpadami komunalnymi, opłatę za I kwartał 2027 r. należy wnieść w terminie do dnia 15 stycznia 2027 r. Kwota opłaty wynosi 111,00 zł.

W przypadku niedotrzymania terminu płatności od zaległości z tytułu opłaty naliczane będą odsetki za zwłokę zgodnie z art. 53 ustawy z dnia 29 sierpnia 1997 r. Ordynacja podatkowa.

Wpłaty należy dokonać na indywidualny rachunek bankowy wskazany w decyzji lub za pośrednictwem usługi ePłatności.

(Pismo fikcyjne, przygotowane do prototypu.)`;

/* udawany kod do sprawdzenia dokumentu: stały wzór, trzy narożniki jak w prawdziwym kodzie QR */
function Kod() {
  const n = 25, kw = [];
  let x = 48213;
  const rnd = () => (x = (x * 16807) % 2147483647) / 2147483647;
  const naroznik = (r, c) => [[0, 0], [0, n - 7], [n - 7, 0]].some(([a, b]) => r >= a && r < a + 7 && c >= b && c < b + 7);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (naroznik(r, c)) continue;
    if (rnd() > 0.52) kw.push(<rect key={r * n + c} x={c} y={r} width="1" height="1" />);
  }
  const ramka = (a, b) => <g key={a + '-' + b}><rect x={b} y={a} width="7" height="7" /><rect x={b + 1} y={a + 1} width="5" height="5" fill="#fff" /><rect x={b + 2} y={a + 2} width="3" height="3" /></g>;
  return <svg className="qr" viewBox={`0 0 ${n} ${n}`} aria-hidden="true" shapeRendering="crispEdges" fill="#111" stroke="none">
    {kw}{ramka(0, 0)}{ramka(0, n - 7)}{ramka(n - 7, 0)}
  </svg>;
}

/* dokument pokazywany osobie, która go sprawdza: duże dane i kod, nie trzeba oddawać telefonu */
const pokaz = (rodzaj, wiersze, tytul) => ({ p }) => ({
  tytul, nav: false, tresc: <>
    <H1 className="sr">{tytul} do sprawdzenia</H1>
    <div className="verify">
      <div className="vk">{rodzaj}</div>
      <div className="vphoto" aria-hidden="true"><Ikona n="user" /></div>
      <div className="vname">{OSOBA.imie} {OSOBA.nazwisko}</div>
      <dl>{wiersze.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}</dl>
      <Kod />
      <div className="kod" aria-label="Kod do sprawdzenia: 4 8 2 1 3 6">482 136</div>
      <div className="live">Dokument aktualny, sprawdzony dziś</div>
    </div>
    <p className="muted small">Osoba sprawdzająca zeskanuje kod swoim telefonem albo przepisze liczby. {p('Nie musisz', 'Nie musi Pani')} oddawać jej telefonu do ręki.</p>
    <Btn w="big" onClick={() => history.back()}>Gotowe</Btn>
  </>
});

export default {
  /* 3. PESEL: „Czy wiesz, że…” */
  'pesel': ctx => { const { p } = ctx; return ctx.S.pesel ? peselGotowe(ctx) : {
    tytul: 'Zastrzeżenie PESEL', hero: ['shield', 'amber'], tresc: <>
      <span className="tag">{p('Czy wiesz, że…', 'Czy wie Pani, że…')}</span>
      <H1>{p('Możesz', 'Może Pani')} zastrzec swój PESEL</H1>
      <Lead>Oszuści wyłudzają kredyty na cudze dane. Gdy PESEL jest zastrzeżony, bank nie da im kredytu na {p('Ciebie', 'Panią')}.</Lead>
      <h2>Co warto wiedzieć</h2>
      <Punkty lista={[
        <><b>Do lekarza, apteki i urzędu {p('pójdziesz', 'pójdzie Pani')} jak zwykle.</b> Zastrzeżenie im nie przeszkadza.</>,
        <><b>{p('Możesz', 'Może Pani')} to cofnąć w każdej chwili</b>, na przykład gdy {p('sama będziesz', 'sama będzie Pani')} brać kredyt.</>,
        <b>To nic nie kosztuje.</b>
      ]} />
      <Btn href="#/pesel/potwierdz" w="big" ikona="shield">Zastrzeż mój PESEL</Btn>
      {ctx.S.peselOdp
        ? <p className="fit"><Ikona n="heart" /><span>{OSOBA.bliska} odpisała: „Tak, warto. To nic nie kosztuje i można cofnąć.”</span></p>
        : <Btn href="#/pesel/zapytaj" w="second" ikona="heart">Najpierw zapytam {OSOBA.bliskaBier}</Btn>}
      <Btn href="#/start" w="plain">Nie teraz</Btn>
      <p className="source">Źródło: Rejestr Zastrzeżeń PESEL, gov.pl</p>
    </>
  }; },
  'pesel/potwierdz': ({ p, potwierdz }) => ({
    tytul: 'Potwierdź', hero: ['shield', 'amber'], tresc: <>
      <H1>{p('Sprawdź i potwierdź', 'Proszę sprawdzić i potwierdzić')}</H1>
      <Dane wiersze={[
        ['Co zrobimy', 'Zastrzeżemy ' + p('Twój', 'Pani') + ' PESEL'],
        [p('Twój PESEL', 'Pani PESEL'), OSOBA.pesel.slice(0, 6) + '•••' + OSOBA.pesel.slice(-2)],
        ['Od kiedy', 'Od teraz'],
        ['Do kiedy', p('Dopóki sama tego nie cofniesz', 'Dopóki Pani tego nie cofnie')]
      ]} />
      <Btn w="big" onClick={() => potwierdz('#/pesel/gotowe', 'pesel')}>Tak, zastrzegam</Btn>
      <Btn href="#/pesel" w="second">Nie, wróć</Btn>
    </>
  }),
  'pesel/gotowe': peselGotowe,

  /* pytanie do bliskiej osoby: bez dostępu do spraw, tylko wiadomość, bo decyzja należy do Haliny */
  'pesel/zapytaj': ({ p, zmien, polaczenie }) => ({
    tytul: 'Zapytaj ' + OSOBA.bliskaBier, hero: ['heart', 'green'], tresc: <>
      <H1>Zapytaj {OSOBA.bliskaBier}</H1>
      <Lead>{OSOBA.bliska} dostanie krótką wiadomość, czym jest zastrzeżenie PESEL, i będzie mogła odpisać.</Lead>
      <p>Nie zobaczy {p('Twoich', 'Pani')} danych ani dokumentów. Decyzja i tak należy do {p('Ciebie', 'Pani')}.</p>
      <Btn w="big" ikona="wyslij" onClick={() => { zmien(d => { d.peselPytanie = true; }); idz('#/pesel/zapytana'); }}>Wyślij pytanie do {OSOBA.bliskaDop}</Btn>
      <Btn w="second" ikona="phone" onClick={() => polaczenie('Dzwonię do ' + OSOBA.bliskaDop + '… (połączenie udawane)', 2000)}>Zadzwoń do {OSOBA.bliskaDop}</Btn>
      <Btn href="#/pesel" w="plain">Wróć</Btn>
    </>
  }),
  'pesel/zapytana': ({ p }) => ({
    tytul: 'Pytanie wysłane', tresc: <>
      <Gotowe>Wysłaliśmy pytanie do {OSOBA.bliskaDop}</Gotowe>
      <Lead>Gdy odpisze, {p('zobaczysz', 'zobaczy Pani')} odpowiedź na ekranie startowym. Do tego czasu nic się nie zmienia.</Lead>
      <Btn href="#/start" w="big">Wróć na start</Btn>
      <Btn href="#/anna" w="second">Pokaz: zobacz, co widzi {OSOBA.bliska}</Btn>
    </>
  }),

  /* 4. Pismo po ludzku: jedna główna czynność, reszta niżej */
  'pismo': ctx => { const { p } = ctx; return ctx.S.oplacone ? pismoGotowe(ctx) : {
    tytul: 'Pismo z urzędu', hero: ['mail', 'red'], tresc: <>
      <span className="tag warn">Termin: {PISMO.termin}</span>
      <H1>Pismo z urzędu, wyjaśnione prosto</H1>
      <div className="sender"><Ikona n="mail" /><span><b>{PISMO.od}</b><span>Przyszło 1 grudnia do {p('Twojej', 'Pani')} skrzynki w aplikacji</span></span></div>
      {ctx.S.prosty ? <>
        <ul className="easy">
          <li><Ikona n="mail" />Urząd miasta przysłał list.</li>
          <li><Ikona n="home" />To opłata za odbiór śmieci z {p('Twojego', 'Pani')} domu.</li>
          <li><Ikona n="card" />Trzeba zapłacić {PISMO.kwota}.</li>
          <li><Ikona n="clock" />Termin: 15 stycznia.</li>
          <li><Ikona n="check" />Nic więcej nie trzeba robić.</li>
        </ul>
      </> : <>
        <Lead>Urząd miasta przypomina o <b>opłacie za odbiór śmieci</b> z {p('Twojego', 'Pani')} domu za styczeń, luty i marzec.</Lead>
        <div className="facts">
          <div className="fact"><span>Ile zapłacić</span><b>{PISMO.kwota}</b></div>
          <div className="fact"><span>Do kiedy</span><b>{PISMO.termin}</b></div>
        </div>
        <p>Po terminie urząd może doliczyć odsetki. Nic więcej nie trzeba robić.</p>
      </>}
      <Btn href="#/pismo/zaplac" w="big" ikona="card">Zapłać {PISMO.kwota}</Btn>
      <Btn href="#/pismo/przypomnij" w="second" ikona="clock">Przypomnij mi później</Btn>
      <h2>Inne możliwości</h2>
      <ul className="list">
        <Wiersz href="#/prosba/pismo" ikona="heart" tytul={'Poproś ' + OSOBA.bliskaBier + ' o pomoc'} opis="Zobaczy tylko to jedno pismo" />
        <Wiersz href="#/pismo/oryginal" ikona="eye" tytul="Zobacz oryginał pisma" opis="Pełny tekst z urzędu" />
      </ul>
      <p className="ai noread"><Ikona n="chat" /><span>To wyjaśnienie prostym językiem. Wiążący jest oryginał pisma.</span></p>
    </>
  }; },
  'pismo/oryginal': () => ({
    tytul: 'Oryginał pisma', tresc: <>
      <H1>Oryginał pisma</H1>
      <p className="muted small">Od: {PISMO.od}. Przyszło {PISMO.odebrane}.</p>
      <div className="letter">{LIST}</div>
      <Btn href="#/pismo" w="big">Wróć do wyjaśnienia</Btn>
    </>
  }),
  'pismo/zaplac': ({ p, potwierdz }) => ({
    tytul: 'Zapłać', hero: ['card', 'blue'], tresc: <>
      <H1>{p('Sprawdź i zapłać', 'Proszę sprawdzić i zapłacić')}</H1>
      <Dane wiersze={[
        ['Za co', 'Opłata za śmieci, styczeń–marzec 2027'],
        ['Komu', PISMO.od],
        ['Kwota', PISMO.kwota],
        ['Skąd', p('Z Twojego', 'Z Pani') + ' konta w banku']
      ]} />
      <p className="muted small">Dane do przelewu wpiszemy {p('za Ciebie', 'za Panią')}. W prototypie płatność jest udawana.</p>
      <Btn w="big" onClick={() => potwierdz('#/pismo/gotowe', 'oplacone')}>Tak, płacę {PISMO.kwota}</Btn>
      <Btn href="#/pismo" w="second">Nie, wróć</Btn>
    </>
  }),
  'pismo/gotowe': pismoGotowe,
  'pismo/przypomnij': ({ p, zmien }) => {
    const wybierz = dzien => { zmien(d => { d.przypomnienie = dzien; }); idz('#/pismo/przypomniane'); };
    return {
      tytul: 'Przypomnienie', hero: ['clock', 'blue'], tresc: <>
        <H1>{p('Kiedy mam Ci przypomnieć?', 'Kiedy przypomnieć?')}</H1>
        <Lead>Termin płatności to {PISMO.termin}.</Lead>
        <Btn w="big second" onClick={() => wybierz('12 stycznia')}>3 dni wcześniej, 12 stycznia</Btn>
        <Btn w="big second" onClick={() => wybierz('14 stycznia')}>Dzień wcześniej, 14 stycznia</Btn>
      </>
    };
  },
  'pismo/przypomniane': ({ S, p }) => ({
    tytul: 'Przypomnimy', tresc: <>
      <Gotowe>Przypomnimy {p('Ci', 'Pani')} {S.przypomnienie || ''}</Gotowe>
      <Lead>{ma(S, 'pamiec')
        ? <>{p('Dostaniesz', 'Dostanie Pani')} powiadomienie w telefonie. To samo przypomnienie dostanie {OSOBA.bliska}, {p('bo zaznaczyłaś, że łatwo zapominasz', 'bo zaznaczyła Pani, że łatwo zapomina')}.</>
        : <>{p('Dostaniesz', 'Dostanie Pani')} powiadomienie w telefonie.</>}</Lead>
      <Btn href="#/start" w="big">Wróć na start</Btn>
    </>
  }),

  /* Nowy dowód: informacja dopasowana do trudności */
  'dowod': ({ S, p }) => {
    const dom = ma(S, 'dom'), sluch = ma(S, 'sluch');
    return {
      tytul: 'Nowy dowód', hero: ['id', 'blue'], tresc: <>
        <span className="tag">Ważny do {OSOBA.dowodDo}</span>
        <H1>Jak dostać nowy dowód</H1>
        {dom && <Dopasowane>{p('Zaznaczyłaś, że trudno Ci', 'Zaznaczyła Pani, że trudno Pani')} wyjść z domu. Pokazujemy drogę bez wychodzenia.</Dopasowane>}
        <Lead>{dom ? 'To cztery kroki. Żaden nie wymaga wyjścia z domu.' : 'To cztery kroki. Dwa wymagają pójścia do urzędu.'}</Lead>
        <Punkty ol lista={[
          <><b>Wniosek w aplikacji</b>, około 5 minut. Dane wpiszemy {p('za Ciebie', 'za Panią')}.</>,
          dom
            ? <><b>Urzędnik przyjedzie {p('do Ciebie', 'do Pani')}</b> i pobierze odciski palców i wzór podpisu. To tryb specjalny: tylko gdy ciężka choroba albo niepełnosprawność nie pozwala przyjść do urzędu. Prośbę wyślemy razem z wnioskiem.</>
            : <><b>Krótka wizyta w urzędzie</b>: odciski palców i wzór podpisu. Tego nikt nie zrobi za {p('Ciebie', 'Panią')}.</>,
          <><b>Urząd przygotuje dowód</b>, zwykle w ciągu 30 dni.</>,
          dom
            ? <><b>Gotowy dowód odbierze bliska osoba</b> z pełnomocnictwem, na przykład {OSOBA.bliska}.</>
            : <><b>Odbiór dowodu</b> w tym samym urzędzie.</>
        ]} />
        {sluch && !dom && <Dopasowane>W urzędzie {p('masz', 'ma Pani')} prawo do bezpłatnego tłumacza języka migowego. Zamówimy go razem z wnioskiem.</Dopasowane>}
        {S.ws?.krok > 0 && S.ws.krok < 4
          ? <Btn href={dalszyKrok(S)} w="big" ikona="id">Dokończ wniosek (zrobione {S.ws.krok} z 4)</Btn>
          : <Btn href="#/wniosek" w="big" ikona="id">Złóż wniosek</Btn>}
        <Btn href="#/prosba/dowod" w="second" ikona="heart">Poproś {OSOBA.bliskaBier} o pomoc</Btn>
        <Btn href="#/dowod/przypomniane" w="second" ikona="clock">Przypomnij mi 4 stycznia</Btn>
      </>
    };
  },
  'dowod/przypomniane': ({ S, p }) => {
    const po = S.wniosek === 'wyslany';
    return {
      tytul: 'Przypomnimy', tresc: <>
        <Gotowe>{po ? 'Przypomnimy dzień przed wizytą' : 'Przypomnimy ' + p('Ci', 'Pani') + ' 4 stycznia'}</Gotowe>
        <Lead>{po ? p('Dostaniesz', 'Dostanie Pani') + ' powiadomienie z adresem urzędu i godziną. Przypomnimy też o odbiorze dowodu.' : 'Wtedy zostanie jeszcze ponad miesiąc, żeby spokojnie złożyć wniosek o nowy dowód.'}</Lead>
        <Btn href="#/start" w="big">Wróć na start</Btn>
      </>
    };
  },
  'dowod/status': ({ S, p, potwierdz }) => {
    const dom = S.urzad === 'dom' || S.wizytaDom;
    return {
      tytul: 'Nowy dowód: postęp', hero: ['id', 'blue'], tresc: <>
        <H1>Nowy dowód: co dalej</H1>
        <ol className="timeline">
          <li className="done"><b>Wniosek wysłany</b><span>Dziś</span></li>
          {dom
            ? <li className="now"><b>Urzędnik przyjedzie {p('do Ciebie', 'do Pani')}</b><span>Tryb specjalny. Urząd zadzwoni, żeby ustalić wizytę. Urzędnik pobierze odciski palców i wzór podpisu</span></li>
            : <li className="now"><b>Wizyta: {URZEDY[S.urzad || 'radom'].nazwa}</b><span>Odciski palców i wzór podpisu. Napiszemy z propozycją terminu</span></li>}
          <li><b>Urząd przygotuje dowód</b><span>Zwykle do 30 dni</span></li>
          {dom
            ? <li><b>Odbiór: bliska osoba z pełnomocnictwem</b><span>Na przykład {OSOBA.bliska}. {p('Nie musisz', 'Nie musi Pani')} wychodzić z domu</span></li>
            : <li><b>Odbiór: {URZEDY[S.urzad || 'radom'].nazwa}</b><span>Napiszemy, gdy dowód będzie gotowy</span></li>}
        </ol>
        <p className="muted small">Obecny dowód jest ważny do {OSOBA.dowodDo}. Do tego czasu {p('możesz', 'może Pani')} go normalnie używać.</p>
        {!dom && ma(S, 'dom') && <Btn w="big" ikona="home" onClick={() => potwierdz('#/dowod/wizyta', 'wizytaDom')}>Poproś o wizytę urzędnika w domu</Btn>}
        {!dom && <Btn href="#/dowod/przypomniane" w={ma(S, 'dom') ? 'second' : 'big'} ikona="clock">Przypomnij mi o wizycie</Btn>}
        <Btn href="#/start" w="second">Wróć na start</Btn>
      </>
    };
  },
  'dowod/wizyta': ({ p }) => ({
    tytul: 'Prośba wysłana', tresc: <>
      <Gotowe>Urząd przyjął {p('Twoją', 'Pani')} prośbę</Gotowe>
      <Lead>Urząd Miasta Radomia zadzwoni {p('do Ciebie', 'do Pani')}, żeby umówić dzień wizyty.</Lead>
      <p>To tryb specjalny dla osób, które przez ciężką chorobę albo niepełnosprawność nie mogą przyjść do urzędu. Urzędnik przyjedzie z urządzeniem do pobrania odcisków palców i wzoru podpisu. Warto mieć pod ręką obecny dowód osobisty.</p>
      <p>Gotowy dowód może potem odebrać za {p('Ciebie', 'Panią')} bliska osoba z pełnomocnictwem, na przykład {OSOBA.bliska}.</p>
      <Btn href="#/start" w="big">Wróć na start</Btn>
    </>
  }),

  /* 5. Dokumenty: lista, szczegóły i „Pokaż do sprawdzenia” */
  'dokumenty': ({ p }) => ({
    tytul: 'Dokumenty', tresc: <>
      <H1>{p('Twoje', 'Pani')} dokumenty</H1>
      <ul className="docs"><li>{DOK.dowod(true)}</li><li>{DOK.leg(true)}</li><li>{DOK.auto(true)}</li></ul>
    </>
  }),
  'dokument/dowod': () => ({
    tytul: 'Dowód osobisty', tresc: <>
      <H1 className="sr">Dowód osobisty</H1>
      {DOK.dowod(false)}
      <Btn href="#/dokument/dowod/pokaz" w="big" ikona="eye">Pokaż do sprawdzenia</Btn>
      <h2>Dane z dowodu</h2>
      <Dane wiersze={[
        ['Imię i nazwisko', OSOBA.imie + ' ' + OSOBA.nazwisko],
        ['Data urodzenia', OSOBA.urodzona],
        ['PESEL', OSOBA.pesel],
        ['Numer dowodu', OSOBA.dowod],
        ['Ważny do', OSOBA.dowodDo]
      ]} />
      <Btn href="#/dowod" w="second">Kończy się ważność. Co zrobić?</Btn>
    </>
  }),
  'dokument/dowod/pokaz': pokaz('mDowód · dowód osobisty', [
    ['Data urodzenia', OSOBA.urodzona], ['PESEL', OSOBA.pesel], ['Numer', OSOBA.dowod], ['Ważny do', OSOBA.dowodDo]
  ], 'Dowód'),
  'dokument/legitymacja': () => ({
    tytul: 'Legitymacja emeryta', tresc: <>
      <H1 className="sr">Legitymacja emeryta</H1>
      {DOK.leg(false)}
      <Btn href="#/dokument/legitymacja/pokaz" w="big" ikona="eye">Pokaż do sprawdzenia</Btn>
      <p className="muted small">Przydaje się przy zniżkach, na przykład w autobusie albo w muzeum.</p>
      <h2>Dane z legitymacji</h2>
      <Dane wiersze={[
        ['Imię i nazwisko', OSOBA.imie + ' ' + OSOBA.nazwisko],
        ['Numer świadczenia', 'K-01/204 518'],
        ['Wydał', 'ZUS, Oddział w Radomiu'],
        ['Ważna', 'Bezterminowo']
      ]} />
    </>
  }),
  'dokument/legitymacja/pokaz': pokaz('ZUS · legitymacja emeryta', [
    ['Numer świadczenia', 'K-01/204 518'], ['Ważna', 'Bezterminowo']
  ], 'Legitymacja'),
  'dokument/auto': ({ p }) => ({
    tytul: 'Samochód', tresc: <>
      <H1 className="sr">Fiat Panda</H1>
      {DOK.auto(false)}
      <h2>Dane pojazdu</h2>
      <Dane wiersze={[
        ['Pojazd', 'Fiat Panda 1.2, 2014'],
        ['Numer rejestracyjny', 'WR 4521H'],
        ['Ubezpieczenie OC', 'Ważne do 3 maja 2027'],
        ['Badanie techniczne', 'Ważne do 21 marca 2027']
      ]} />
      <p className="muted small">Przypomnimy {p('Ci', 'Pani')} miesiąc przed końcem OC i badania technicznego.</p>
    </>
  }),

  /* 6. Sprawy: co jest do zrobienia, a co już załatwione */
  'sprawy': ({ S, p }) => {
    const doZrobienia = [], zalatwione = [];
    (S.pesel ? zalatwione : doZrobienia).push(<Wiersz key="p" href="#/pesel" ikona="shield" tytul="Zastrzeżenie PESEL"
      opis={S.pesel ? 'Zastrzeżony. Można cofnąć w każdej chwili' : 'Ochrona przed kredytem na cudze dane'} />);
    (S.oplacone ? zalatwione : doZrobienia).push(<Wiersz key="o" href="#/pismo" ikona="mail" tytul="Opłata za śmieci"
      opis={S.oplacone ? 'Zapłacone 8 grudnia. Zobacz potwierdzenie' : PISMO.kwota + ', termin 15 stycznia'} />);
    doZrobienia.push(<Wiersz key="d" href={S.wniosek === 'wyslany' ? '#/dowod/status' : S.ws?.krok > 0 ? dalszyKrok(S) : '#/dowod'} ikona="id" tytul="Nowy dowód osobisty"
      opis={S.wniosek === 'wyslany' ? 'Wniosek wysłany. Urząd przygotowuje dowód' : S.wniosek === 'do_zatwierdzenia' ? 'Wniosek czeka na ' + p('Twoje', 'Pani') + ' zatwierdzenie' : S.ws?.krok > 0 ? 'Wniosek rozpoczęty: zrobione ' + S.ws.krok + ' z 4' : 'Obecny jest ważny do ' + OSOBA.dowodDo} />);
    return {
      tytul: 'Sprawy', tresc: <>
        <H1>{p('Twoje', 'Pani')} sprawy</H1>
        <h2>Do załatwienia</h2>
        <ul className="list">{doZrobienia}</ul>
        <h2>Załatwione</h2>
        {zalatwione.length ? <ul className="list">{zalatwione}</ul> : <p className="muted">Jeszcze nic. Każda załatwiona sprawa zostanie tutaj na zawsze, z potwierdzeniem.</p>}
        <h2>Nie ma tu {p('Twojej', 'Pani')} sprawy?</h2>
        <Btn href="#/powiedz" w="second" ikona="mic">{p('Powiedz, czego potrzebujesz', 'W czym możemy pomóc?')}</Btn>
      </>
    };
  },

  /* konsultant: osoba, która nie słyszy, dostaje najpierw czat i tłumacza języka migowego */
  'konsultant': ({ S, p, polaczenie }) => {
    const sluch = ma(S, 'sluch');
    const zadzwon = <Btn key="t" w={sluch ? 'second' : 'big'} ikona="phone" onClick={() => polaczenie('Łączę z konsultantem… (połączenie udawane)', 4000)}>Zadzwoń teraz</Btn>;
    const czat = <Btn key="c" w={sluch ? 'big' : 'second'} ikona="chat" onClick={() => polaczenie('Otwieram czat z konsultantem… (udawane)', 4000)}>Napisz do konsultanta</Btn>;
    const pjm = <Btn key="m" w="second" ikona="eye" onClick={() => polaczenie('Łączę z tłumaczem języka migowego przez wideo… (udawane)', 4000)}>Wideorozmowa z tłumaczem języka migowego</Btn>;
    return {
      tytul: 'Konsultant', hero: ['phone', 'blue'], tresc: <>
        <H1>Porozmawiaj z człowiekiem</H1>
        {sluch && <Dopasowane>{p('Zaznaczyłaś, że słabo słyszysz', 'Zaznaczyła Pani, że słabo słyszy')}. Dlatego najpierw proponujemy czat i tłumacza.</Dopasowane>}
        <Lead>{p('Konsultant pomoże Ci krok po kroku. Za Twoją zgodą zobaczy, na którym ekranie jesteś, więc nie musisz niczego tłumaczyć od początku.', 'Konsultant pomoże Pani krok po kroku. Za Pani zgodą zobaczy, na którym ekranie Pani jest, więc nie trzeba niczego tłumaczyć od początku.')}</Lead>
        {sluch ? [czat, pjm, zadzwon] : [zadzwon, czat, pjm]}
        <p className="muted small">W prototypie połączenia są udawane.</p>
      </>
    };
  }
};
