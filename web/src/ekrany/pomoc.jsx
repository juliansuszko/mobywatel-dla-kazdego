/* „Pomóż mi, Aniu”: prośba Haliny, telefon Anny, zatwierdzenie, kto ma dostęp */
import { useState } from 'react';
import { OSOBA, PISMO, SPRAWY_POMOCY, TRUDNOSCI, nieWidzi } from '../dane.js';
import { useStan, idz, dopisz } from '../stan.jsx';
import { H1, Lead, Btn, Gotowe, Dane, Punkty, Wiersz, Karta, Wybor } from '../ui.jsx';
import { start } from './start.jsx';

const wielka = s => s[0].toUpperCase() + s.slice(1);

const zakres = k => ({ p, potwierdz }) => ({
  tytul: 'Co zobaczy ' + OSOBA.bliska, hero: ['eye', 'green'], tresc: <>
    <H1>Co zobaczy {OSOBA.bliska}?</H1>
    <Lead>Sprawa: <b>{SPRAWY_POMOCY[k].nazwa}</b>.</Lead>
    <Karta id="zw" ton="ok" ikona="check" tytul={OSOBA.bliska + ' zobaczy'}><Punkty lista={SPRAWY_POMOCY[k].widzi} /></Karta>
    <Karta id="zn" ikona="shield" tytul={OSOBA.bliska + ' nie zobaczy'}><Punkty lista={nieWidzi(p)} /></Karta>
    <Punkty lista={[
      <><b>{OSOBA.bliska} niczego nie wyśle sama.</b> Każdy wniosek najpierw trafi {p('do Ciebie', 'do Pani')} do zatwierdzenia.</>,
      <><b>Dostęp skończy się sam</b>, gdy sprawa będzie załatwiona, najpóźniej za 30 dni.</>,
      p('Możesz', 'Może Pani') + ' go odebrać w każdej chwili.',
      ...(k === 'dowod' ? [<><b>Odcisków palców i podpisu nikt nie złoży za {p('Ciebie', 'Panią')}.</b> Do tego trzeba spotkać się z urzędnikiem osobiście, w urzędzie albo u siebie w domu.</>] : [])
    ]} />
    <Btn w="big" onClick={() => potwierdz('#/prosba/wyslana', 'prosba:' + k)}>Tak, poproś {OSOBA.bliskaBier}</Btn>
    <Btn href="#/prosba" w="second">Nie, wróć</Btn>
  </>
});

/* przycisk, który po dotknięciu zamienia się w potwierdzenie (telefon Anny) */
function Jednorazowy({ w, ikona, tekst, potem, toastTekst }) {
  const { toast } = useStan();
  const [zrobione, setZrobione] = useState(false);
  if (zrobione) return <p><span className="tag ok">{potem}</span></p>;
  return <Btn w={w} ikona={ikona} onClick={() => { setZrobione(true); toast(toastTekst); }}>{tekst}</Btn>;
}

function TelefonAnny() {
  const { S, polaczenie, zmien, toast } = useStan();
  /* pytanie mamy o PESEL: zwykła wiadomość, bez dostępu do jej spraw */
  const pytanie = S.peselPytanie && !S.pesel && (S.peselOdp
    ? <Karta id="ap" tag="Odpisano" tagTon="ok" ikona="check" tytul="Odpisałaś mamie w sprawie PESEL">
        <p>„Tak, warto. To nic nie kosztuje i można cofnąć.” Mama zobaczy to na swoim ekranie startowym.</p>
      </Karta>
    : <Karta id="ap" ton="ask" tag="Pytanie od mamy" tagTon="ok" ikona="shield" tytul="Mama pyta: czy zastrzec PESEL?">
        <p>Aplikacja podpowiedziała mamie, że może zastrzec PESEL. Wtedy nikt nie weźmie kredytu na jej dane. To nic nie kosztuje i można to cofnąć w każdej chwili.</p>
        <p className="muted small">Nie widzisz danych mamy. Decyzję podejmie mama.</p>
        <Btn onClick={() => { zmien(d => { d.peselOdp = true; }); toast('Wysłano mamie odpowiedź'); }}>Odpisz: „Tak, warto”</Btn>
        <Btn w="second" ikona="phone" onClick={() => polaczenie('Dzwonię do mamy… (połączenie udawane)', 2000)}>Zadzwoń do mamy</Btn>
      </Karta>);
  let tresc;
  if (!S.dostep && pytanie) tresc = null;
  else if (!S.dostep) tresc = <>
    <Lead>Nie masz teraz próśb o pomoc od mamy.</Lead>
    <p className="muted">W pokazie: wróć na telefon Haliny i poproś Annę o pomoc w zakładce Pomoc.</p>
  </>;
  else if (S.prosba === 'dowod' && S.wniosek === 'brak') tresc =
    <Karta id="a1" ton="ask" tag="Nowa prośba" tagTon="ok" ikona="heart" tytul="Mama prosi Cię o pomoc: wniosek o nowy dowód">
      <p>Dowód mamy jest ważny do {OSOBA.dowodDo}. Dane mamy są już wpisane z rejestru.</p>
      <Btn href="#/anna/wniosek">Pomóż mamie</Btn>
    </Karta>;
  else if (S.prosba === 'dowod' && S.wniosek === 'do_zatwierdzenia') tresc =
    <Karta id="a2" tag="Czeka na mamę" ikona="clock" tytul="Wniosek czeka na zatwierdzenie przez mamę">
      <p>Gdy mama go zatwierdzi, dostaniesz powiadomienie.</p>
    </Karta>;
  else if (S.prosba === 'dowod') tresc =
    <Karta id="a3" tag="Zatwierdzone" tagTon="ok" ikona="check" tytul="Mama zatwierdziła i wysłała wniosek">
      {S.urzad === 'dom' ? <>
        <p>Urzędnik przyjedzie do mamy i pobierze odciski palców i wzór podpisu. Potem urząd przygotuje dowód, zwykle w ciągu 30 dni. Gotowy dowód możesz odebrać za mamę z pełnomocnictwem.</p>
        <Jednorazowy w="second" tekst="Zaproponuj, że będziesz u mamy w czasie wizyty" toastTekst="Wysłano mamie wiadomość"
          potem="Wysłano mamie: „Będę u Ciebie, gdy przyjdzie urzędnik”" />
      </> : <>
        <p>Teraz mama pójdzie na krótką wizytę do urzędu: odciski palców i wzór podpisu. Potem urząd przygotuje dowód, zwykle w ciągu 30 dni.</p>
        <Jednorazowy w="second" tekst="Zaproponuj, że zawieziesz mamę do urzędu" toastTekst="Wysłano mamie wiadomość"
          potem="Wysłano mamie: „Zawiozę Cię do urzędu”" />
      </>}
    </Karta>;
  else tresc =
    <Karta id="a4" ton="ask" tag="Nowa prośba" tagTon="ok" ikona="mail" tytul="Mama prosi o pomoc: pismo z urzędu miasta">
      <p>To ostatnia rata podatku od domu mamy: <b>{PISMO.kwota}</b> do {PISMO.termin}.</p>
      <Btn ikona="phone" onClick={() => polaczenie('Dzwonię do mamy… (połączenie udawane)', 2000)}>Zadzwoń do mamy</Btn>
      <Jednorazowy w="second" tekst="Przypomnij mamie o płatności" toastTekst="Mama dostanie przypomnienie"
        potem="Mama dostanie przypomnienie 14 listopada" />
    </Karta>;
  return <><H1>Dzień dobry, Anno</H1>{pytanie}{tresc}</>;
}

export default {
  /* 7. Pomoc */
  'pomoc': ({ S, p }) => ({
    tytul: 'Pomoc', tresc: <>
      <H1>Pomoc</H1>
      <Karta id="pa" ikona="heart" tytul={`${OSOBA.bliska} (${OSOBA.bliskaRola}) może ${p('Ci', 'Pani')} pomóc`}>
        <p>{OSOBA.bliska} zobaczy tylko tę sprawę, przy której {p('prosisz', 'prosi Pani')} o pomoc. Nic nie wyśle bez {p('Twojej', 'Pani')} zgody.</p>
        {S.dostep
          ? <p><span className="tag ok">{OSOBA.bliska} pomaga: {SPRAWY_POMOCY[S.prosba].nazwa}</span></p>
          : <Btn href="#/prosba">Poproś {OSOBA.bliskaBier} o pomoc</Btn>}
      </Karta>
      <ul className="list">
        <Wiersz href="#/wygoda" ikona="gear" tytul="Dopasowanie aplikacji"
          opis={S.trudnosci.length === 1 ? 'Dopasowana: ' + TRUDNOSCI.find(t => t.k === S.trudnosci[0]).tytul.toLowerCase()
            : S.trudnosci.length ? 'Dopasowana do ' + S.trudnosci.length + ' trudności' : 'Forma, tekst, czytanie na głos, przyciski'} />
        <Wiersz href="#/konsultant" ikona="phone" tytul="Porozmawiaj z człowiekiem" opis="Telefon, czat albo tłumacz języka migowego" />
        <Wiersz href="#/dostep" ikona="shield" tytul="Kto ma dostęp do moich spraw" opis={S.dostep ? OSOBA.bliska + ', do jednej sprawy' : 'Nikt poza ' + p('Tobą', 'Panią')} />
        <Wiersz href="#/bezpieczenstwo" ikona="ostrzezenie" tytul="Jak rozpoznać oszusta" opis="Czego prawdziwy urząd nigdy nie zrobi" />
        <Wiersz href="#/o-projekcie" ikona="bulb" tytul="O projekcie" opis="Prototyp Koła AI Red Team Lab PJATK" />
      </ul>
    </>
  }),

  /* Bezpieczeństwo: seniorzy są celem oszustów, więc mówimy wprost, czego urząd nigdy nie robi */
  'bezpieczenstwo': ({ p }) => ({
    tytul: 'Jak rozpoznać oszusta', hero: ['ostrzezenie', 'amber'], tresc: <>
      <H1>Jak rozpoznać oszusta</H1>
      <Lead>Prawdziwy mObywatel i prawdziwy urząd <b>nigdy</b>:</Lead>
      <Punkty lista={[
        <><b>nie poprosi o hasło do banku, kod BLIK ani PIN do karty,</b></>,
        <><b>nie przyśle SMS-a z linkiem</b> do zapłaty albo „dopłaty”,</>,
        <><b>nie zadzwoni z prośbą</b> o zainstalowanie programu albo przelanie pieniędzy „na bezpieczne konto”,</>,
        <><b>nie będzie {p('Cię', 'Pani')} poganiać</b> ani straszyć policją czy komornikiem przez telefon.</>
      ]} />
      <Karta id="co" ton="tip" ikona="phone" tytul="Ktoś tak zrobił?">
        <p>{p('To oszust. Rozłącz się albo nie odpisuj. Zadzwoń do ' + OSOBA.bliskaDop + ' albo na numer z odwrotu swojej karty bankowej.', 'To oszust. Najlepiej się rozłączyć albo nie odpisywać, a potem zadzwonić do ' + OSOBA.bliskaDop + ' albo na numer z odwrotu swojej karty bankowej.')}</p>
      </Karta>
      <p>Wszystkie prawdziwe sprawy z urzędów {p('zobaczysz', 'zobaczy Pani')} tutaj, w aplikacji, na ekranie startowym.</p>
      <Btn href="#/pesel" w="second" ikona="shield">Zastrzeż PESEL dla spokoju</Btn>
    </>
  }),

  /* 8. Prośba o pomoc: wybór sprawy i zakres dostępu */
  'prosba': ({ S, p }) => {
    const sprawy = Object.entries(SPRAWY_POMOCY)
      .filter(([k]) => !(k === 'pismo' && S.oplacone) && !(k === 'dowod' && S.wniosek !== 'brak'));
    return {
      tytul: 'Poproś o pomoc', hero: ['heart', 'green'], tresc: <>
        <H1>W czym {OSOBA.bliska} ma {p('Ci', 'Pani')} pomóc?</H1>
        <Lead>{OSOBA.bliska} zobaczy tylko sprawę, którą {p('wybierzesz', 'Pani wybierze')}.</Lead>
        {sprawy.length
          ? <ul className="list">{sprawy.map(([k, s]) => <Wiersz key={k} href={'#/prosba/' + k} ikona={s.ikona} tytul={wielka(s.nazwa)} />)}</ul>
          : <p>Teraz nie ma spraw, przy których potrzebna jest pomoc.</p>}
      </>
    };
  },
  'prosba/dowod': zakres('dowod'),
  'prosba/pismo': zakres('pismo'),
  'prosba/wyslana': ({ p }) => ({
    tytul: 'Prośba wysłana', tresc: <>
      <Gotowe>Wysłaliśmy prośbę do {OSOBA.bliskaDop}</Gotowe>
      <Lead>{OSOBA.bliska} dostała powiadomienie w telefonie. Gdy coś przygotuje, {p('zobaczysz', 'zobaczy Pani')} to na ekranie startowym.</Lead>
      <Btn href="#/start" w="big">Wróć na start</Btn>
      <Btn href="#/anna" w="second">Pokaz: zobacz, co widzi {OSOBA.bliska}</Btn>
    </>
  }),

  /* 11. Kto ma dostęp + dziennik */
  'dostep': ({ S, p, zmien, toast }) => ({
    tytul: 'Kto ma dostęp', hero: ['shield', 'blue'], tresc: <>
      <H1>Kto ma dostęp do moich spraw</H1>
      {S.dostep
        ? <Karta id="da" ikona="heart" tytul={`${OSOBA.bliska} (${OSOBA.bliskaRola})`}>
            <p>Sprawa: <b>{SPRAWY_POMOCY[S.prosba].nazwa}</b>. Dostęp skończy się sam po załatwieniu sprawy, najpóźniej za 30 dni.</p>
            <Btn w="danger" onClick={() => {
              zmien(d => { d.dostep = false; dopisz(d, 'Ty', 'odebrałaś ' + OSOBA.bliskaCel + ' dostęp.', 'odebrała ' + OSOBA.bliskaCel + ' dostęp.'); });
              toast('Dostęp odebrany');
            }}>Odbierz dostęp</Btn>
          </Karta>
        : <Lead>Teraz nikt poza {p('Tobą', 'Panią')} nie ma dostępu do {p('Twoich', 'Pani')} spraw.</Lead>}
      <h2>Co się działo</h2>
      {S.log.length
        ? <ol className="log">{S.log.map((l, i) => <li key={i}><span className="kiedy">{l.kiedy}</span><b>{l.kto === 'Ty' ? p('Ty', 'Pani') : l.kto}</b> {p(l.ty ?? l.co, l.pani ?? l.co)}</li>)}</ol>
        : <p className="muted">Na razie nic.</p>}
    </>
  }),

  /* 9. Telefon Anny (pokaz) */
  'anna': () => ({ tytul: 'Telefon Anny', anna: true, tresc: <TelefonAnny /> }),
  'anna/wniosek': ({ S, zmien, toast }) => {
    const wyslij = () => {
      if (!S.foto) { toast('Najpierw dodaj zdjęcie mamy'); return; }
      zmien(d => { d.wniosek = 'do_zatwierdzenia'; dopisz(d, OSOBA.bliska, 'przygotowała wniosek o nowy dowód i wysłała go Tobie do zatwierdzenia.', 'przygotowała wniosek o nowy dowód i wysłała go Pani do zatwierdzenia.'); });
      idz('#/anna/wyslane');
    };
    return {
      tytul: 'Wniosek dla mamy', hero: ['id', 'blue'], anna: true, tresc: <>
        <span className="tag">Pomagasz mamie</span>
        <H1>Wniosek o nowy dowód dla mamy</H1>
        <Lead>Dane mamy wpisaliśmy z rejestru. Sprawdź je i uzupełnij dwie rzeczy.</Lead>
        <Dane wiersze={[
          ['Imię i nazwisko', OSOBA.imie + ' ' + OSOBA.nazwisko],
          ['PESEL', OSOBA.pesel],
          ['Adres', OSOBA.adres],
          ['Powód', 'Kończy się ważność dowodu']
        ]} />
        <fieldset className="pick"><legend>1. Zdjęcie mamy</legend>
          <p className="small muted">Musi być aktualne, zrobione najwyżej 6 miesięcy temu.</p>
          <Wybor wybrany={S.foto}
            ex={S.foto ? 'Dodano zdjęcie z 6 listopada 2026' : 'Dodaj zdjęcie'}
            lbl={S.foto ? 'Dotknij, aby zmienić' : 'Z aparatu albo z galerii (w pokazie: udawane)'}
            onClick={() => zmien(d => { d.foto = true; dopisz(d, OSOBA.bliska, 'dodała Twoje zdjęcie do wniosku.', 'dodała Pani zdjęcie do wniosku.'); })} />
        </fieldset>
        <fieldset className="pick"><legend>2. Gdzie mama złoży odciski palców i podpis</legend>
          <Wybor wybrany ex="Urząd Miasta Radomia" lbl="Najbliżej domu mamy. Tu pójdzie na krótką wizytę, a potem odbierze dowód." />
        </fieldset>
        <Btn w="big" aria-disabled={S.foto ? undefined : 'true'} onClick={wyslij}>Wyślij mamie do zatwierdzenia</Btn>
        <p className="small muted">{S.foto ? 'Nie możesz wysłać wniosku sama. Zatwierdzi go mama.' : 'Najpierw dodaj zdjęcie.'}</p>
      </>
    };
  },
  'anna/wyslane': () => ({
    tytul: 'Wysłane do mamy', anna: true, tresc: <>
      <Gotowe>Wniosek czeka na mamę</Gotowe>
      <Lead>Mama zobaczy go na ekranie startowym i zatwierdzi jednym przyciskiem.</Lead>
      <Btn href="#/start" w="big">Pokaz: wróć na telefon Haliny</Btn>
    </>
  }),

  /* 10. Halina zatwierdza */
  'zatwierdz': ctx => { const { p, S } = ctx; return ctx.S.wniosek !== 'do_zatwierdzenia' ? start(ctx) : {
    tytul: 'Sprawdź wniosek', hero: ['id', 'green'], tresc: <>
      <span className="tag ok">Przygotowała {OSOBA.bliska}</span>
      <H1>{p('Sprawdź swój wniosek o nowy dowód', 'Proszę sprawdzić swój wniosek o nowy dowód')}</H1>
      <Dane wiersze={[
        ['Imię i nazwisko', OSOBA.imie + ' ' + OSOBA.nazwisko],
        ['Adres', OSOBA.adres],
        ['Zdjęcie', 'Dodane przez ' + OSOBA.bliskaBier + ', 6 listopada 2026'],
        ['Wizyta i odbiór', S.trudnosci.includes('dom') ? p('Urzędnik przyjedzie do Ciebie', 'Urzędnik przyjedzie do Pani') : 'Urząd Miasta Radomia']
      ]} />
      <h2>Co będzie dalej</h2>
      <Punkty ol lista={[
        S.trudnosci.includes('dom') ? <><b>Urzędnik przyjedzie {p('do Ciebie', 'do Pani')}</b> w trybie specjalnym i pobierze odciski palców i wzór podpisu. Urząd zadzwoni, żeby ustalić wizytę.</> : <><b>Krótka wizyta w urzędzie</b>: odciski palców i wzór podpisu. Napiszemy z propozycją terminu.</>,
        'Urząd przygotuje dowód, zwykle w ciągu 30 dni.',
        'Gdy dowód będzie gotowy, napiszemy ' + p('do Ciebie', 'do Pani') + ' i do ' + OSOBA.bliskaDop + '.'
      ]} />
      <Btn w="big" onClick={() => ctx.potwierdz('#/zatwierdz/gotowe', 'zatwierdz')}>Tak, wszystko się zgadza. Wyślij</Btn>
      <Btn href="#/zatwierdz/uwagi" w="second">Coś jest nie tak</Btn>
    </>
  }; },
  'zatwierdz/uwagi': ({ p, zmien }) => {
    const uwaga = t => {
      zmien(d => { d.uwagi = t; d.foto = false; d.wniosek = 'brak'; dopisz(d, 'Ty', 'odesłałaś wniosek do poprawki: „' + t + '”.', 'odesłała wniosek do poprawki: „' + t + '”.'); });
      idz('#/zatwierdz/uwagi-wyslane');
    };
    return {
      tytul: 'Co jest nie tak', hero: ['chat', 'blue'], tresc: <>
        <H1>Co jest nie tak?</H1>
        <Lead>Napiszemy do {OSOBA.bliskaDop}, żeby to poprawiła. Wniosek nie zostanie wysłany.</Lead>
        {['Zdjęcie mi się nie podoba', 'Wolę inny urząd', 'Chcę najpierw porozmawiać z ' + OSOBA.bliskaNarz]
          .map(t => <Btn key={t} w="second" onClick={() => uwaga(t)}>{t}</Btn>)}
      </>
    };
  },
  'zatwierdz/uwagi-wyslane': ({ S, p }) => ({
    tytul: 'Wysłano', tresc: <>
      <Gotowe>Napisaliśmy do {OSOBA.bliskaDop}</Gotowe>
      <Lead>{p('Twoja', 'Pani')} wiadomość: „{S.uwagi || ''}”. Wniosek poczeka na poprawki.</Lead>
      <Btn href="#/start" w="big">Wróć na start</Btn>
    </>
  }),
  'zatwierdz/gotowe': ({ S, p }) => ({
    tytul: 'Wniosek wysłany', tresc: <>
      <Gotowe>Gotowe. Wniosek o dowód jest wysłany.</Gotowe>
      <Lead>{S.trudnosci.includes('dom')
        ? <>Razem z wnioskiem poszła prośba o wizytę w domu. Urząd zadzwoni, żeby ją ustalić. <b>Urzędnik przyjedzie {p('do Ciebie', 'do Pani')}</b> i pobierze odciski palców i wzór podpisu. Gotowy dowód może odebrać {OSOBA.bliska} z pełnomocnictwem.</>
        : <>Teraz <b>krótka wizyta w urzędzie</b>: odciski palców i wzór podpisu. Napiszemy z propozycją terminu. Potem urząd przygotuje dowód, zwykle w ciągu 30 dni.</>}</Lead>
      <p>{OSOBA.bliska} dostała wiadomość, że wniosek poszedł. Jej dostęp do tej sprawy skończy się po odbiorze dowodu.</p>
      <Btn href="#/dowod/status" w="big">Zobacz, co dalej</Btn>
      <Btn href="#/dostep" w="second">Zobacz, co robiła {OSOBA.bliska}</Btn>
    </>
  })
};
