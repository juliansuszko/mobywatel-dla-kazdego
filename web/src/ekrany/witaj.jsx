/* 0. Powitanie i dopasowanie aplikacji: forma zwracania się, trudności, wygoda. */
import Ikona from '../ikony.jsx';
import { OSOBA, TRUDNOSCI, skutki } from '../dane.js';
import { useStan, czytaj, mowaDostepna, ma, przelaczTrudnosc } from '../stan.jsx';
import { H1, Lead, Btn, Wybor, Zaznacz, Kroki } from '../ui.jsx';

const ROZMIARY = [[1, 'Duży'], [1.2, 'Bardzo duży'], [1.4, 'Największy']];

/* Jak się zwracać: pokazujemy na przykładzie, jak będzie brzmiała aplikacja. */
export function Forma() {
  const { S, zmien } = useStan();
  return <div role="group" aria-label="Forma zwracania się">
    <Wybor wybrany={S.forma === 'pani'} ex={'„Dzień dobry, Pani ' + OSOBA.wolacz + '. Ma Pani pismo z urzędu.”'} lbl="Na „Pani”"
      onClick={() => zmien(d => { d.forma = 'pani'; })} />
    <Wybor wybrany={S.forma === 'ty'} ex={'„Dzień dobry, ' + OSOBA.wolacz + '. Masz pismo z urzędu.”'} lbl="Po imieniu"
      onClick={() => zmien(d => { d.forma = 'ty'; })} />
  </div>;
}

/* Lista trudności. Każde zaznaczenie od razu zmienia aplikację, więc widać skutek. */
export function Trudnosci() {
  const { S, zmien } = useStan();
  return <div role="group" aria-label="Co sprawia trudność">
    {TRUDNOSCI.map(t => (
      <Zaznacz key={t.k} wl={ma(S, t.k)} ikona={t.ikona} tytul={t.tytul} opis={t.opis}
        onClick={() => {
          zmien(d => przelaczTrudnosc(d, t.k));
          if (t.k === 'niewidomy' && !ma(S, 'niewidomy')) czytaj('Dobrze. Będę czytać wszystko na głos.');
        }} />
    ))}
  </div>;
}

/* Ustawienia wygody z podglądem. Tu każdy może poprawić to, co dobraliśmy. */
export function Ustawienia() {
  const { S, zmien } = useStan();
  const przelacz = (klucz, tytul, opis) => (
    <Zaznacz wl={S[klucz]} tytul={tytul} opis={(S[klucz] ? 'Włączone. ' : 'Wyłączone. ') + opis}
      onClick={() => zmien(d => { d[klucz] = !d[klucz]; })} />
  );
  return <>
    <h2>Rozmiar tekstu</h2>
    {ROZMIARY.map(([s, l]) => (
      <Wybor key={s} wybrany={S.scale === s} ex="Tak będzie wyglądał tekst" lbl={l}
        styl={{ fontSize: (s / S.scale).toFixed(3) + 'em' }} onClick={() => zmien(d => { d.scale = s; })} />
    ))}
    <h2>Wygoda</h2>
    {mowaDostepna && przelacz('voice', 'Czytanie na głos', 'Aplikacja przeczyta każdy ekran.')}
    {przelacz('contrast', 'Wysoki kontrast', 'Jasny tekst na czarnym tle.')}
    {przelacz('duze', 'Większe przyciski', 'Łatwiej trafić palcem.')}
    {przelacz('prosty', 'Prosty język', 'Pisma krótkimi zdaniami.')}
  </>;
}

/* co jeszcze zmieniło się w działaniu (nie tylko wygląd) */
function CoSieZmienilo() {
  const { S, p } = useStan();
  const sk = skutki(p);
  const lista = S.trudnosci.filter(k => sk[k]);
  if (!lista.length) return null;
  return <section className="card ok" aria-labelledby="skutki">
    <h2 id="skutki"><Ikona n="check" />Co jeszcze dopasowaliśmy</h2>
    <ul className="points">{lista.map(k => <li key={k}>{sk[k]}</li>)}</ul>
  </section>;
}

export default {
  'witaj': ({ p }) => ({
    tytul: 'Witaj', nav: false, tresc: (
      <div className="welcome">
        <div className="appmark" aria-hidden="true"><Ikona n="heart" /></div>
        <H1>mObywatel <span>dla każdego</span></H1>
        <Lead>Sprawy urzędowe prosto, spokojnie i bez zgadywania.</Lead>
        <ul className="feats">
          <li><Ikona n="bulb" /><span><b>Sami przypomnimy</b> o ważnych terminach i o tym, co {p('Ci', 'Pani')} przysługuje.</span></li>
          <li><Ikona n="chat" /><span><b>Wytłumaczymy pisma</b> zwykłymi słowami.</span></li>
          <li><Ikona n="heart" /><span><b>Bliska osoba pomoże</b> bezpiecznie, bez pożyczania hasła.</span></li>
        </ul>
        <Btn href="#/witaj/1" w="big">Zaczynamy</Btn>
        <p className="small muted"><a href="#/o-projekcie">Czym jest ten prototyp?</a></p>
      </div>
    )
  }),

  'witaj/1': () => ({
    tytul: 'Jak się zwracać', nav: false, tresc: <>
      <Kroki n={1} z={3} />
      <H1>Dzień dobry. Jak mamy się zwracać?</H1>
      <Lead>Tak będzie mówić cała aplikacja. Można to zmienić w każdej chwili.</Lead>
      <Forma />
      <Btn href="#/witaj/2" w="big">Dalej</Btn>
    </>
  }),

  'witaj/2': ({ p }) => ({
    tytul: 'Co sprawia trudność', nav: false, tresc: <>
      <Kroki n={2} z={3} />
      <H1>{p('Co sprawia Ci trudność?', 'Co sprawia Pani trudność?')}</H1>
      <Lead>{p('Zaznacz', 'Proszę zaznaczyć')} wszystko, co pasuje. Dopasujemy do tego aplikację. Nikomu tego nie przekazujemy.</Lead>
      <Trudnosci />
      <Btn href="#/witaj/3" w="big">Dalej</Btn>
      <p className="muted small">Nic z tych rzeczy? {p('Po prostu naciśnij', 'Wystarczy nacisnąć')} „Dalej”.</p>
    </>
  }),

  'witaj/3': ({ S, p, zmien }) => ({
    tytul: 'Tak ustawiliśmy aplikację', nav: false, tresc: <>
      <Kroki n={3} z={3} />
      <H1>{S.trudnosci.length ? 'Tak ustawiliśmy aplikację' : p('Sprawdź, czy tak jest wygodnie', 'Czy tak jest wygodnie?')}</H1>
      <Lead>Zmiany widać od razu. {p('Popraw, jeśli coś nie pasuje.', 'Jeśli coś nie pasuje, można to poprawić.')}</Lead>
      <CoSieZmienilo />
      <Ustawienia />
      <Btn href="#/start" w="big" onClick={() => zmien(d => { d.onboarded = true; })}>Gotowe</Btn>
      <p className="muted small">Wszystko {p('zmienisz', 'można zmienić')} później w zakładce Pomoc.</p>
    </>
  })
};

/* ekran w zakładce Pomoc: to samo w jednym miejscu */
export const wygoda = {
  'wygoda': ({ p }) => ({
    tytul: 'Dopasowanie aplikacji', hero: ['gear', 'blue'], tresc: <>
      <H1>{p('Dopasuj aplikację do siebie', 'Dopasowanie aplikacji')}</H1>
      <Lead>Każda zmiana działa od razu.</Lead>
      <h2>Jak mamy się zwracać</h2>
      <Forma />
      <h2>{p('Co sprawia Ci trudność', 'Co sprawia Pani trudność')}</h2>
      <Trudnosci />
      <CoSieZmienilo />
      <Ustawienia />
    </>
  })
};
