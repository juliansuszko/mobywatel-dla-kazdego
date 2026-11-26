/* 1. Start: „Co teraz ważne”. Aplikacja sama podsuwa sprawy, nie trzeba wiedzieć, o co zapytać. */
import Ikona from '../ikony.jsx';
import { OSOBA, PISMO, SPRAWY_POMOCY, dalszyKrok } from '../dane.js';
import { ma } from '../stan.jsx';
import { H1, Btn, Karta, Wiersz } from '../ui.jsx';

/* sprawy w kolejności ważności: {karta, wiersz} (wiersz to skrót na liście „Później”) */
function sprawyStartu(S, p) {
  const k = [];
  const dom = ma(S, 'dom');
  if (S.wniosek === 'do_zatwierdzenia') k.push({
    wiersz: ['#/zatwierdz', 'heart', 'Sprawdź wniosek od ' + OSOBA.bliskaDop],
    karta: <Karta key="ask" id="k0" ton="ask" tag={'Od ' + OSOBA.bliskaDop} tagTon="ok" ikona="heart"
      tytul={OSOBA.bliska + ' przygotowała ' + p('Twój', 'Pani') + ' wniosek o nowy dowód'}>
      <p>{p('Sprawdź go. Nic nie zostanie wysłane, dopóki go nie zatwierdzisz.', 'Proszę go sprawdzić. Nic nie zostanie wysłane bez Pani zgody.')}</p>
      <Btn href="#/zatwierdz">Sprawdź wniosek</Btn>
    </Karta>
  });
  else if (S.prosba && S.dostep && S.wniosek === 'brak') k.push({
    wiersz: ['#/dostep', 'heart', 'Prośba o pomoc do ' + OSOBA.bliskaDop],
    karta: <Karta key="czeka" id="k0" tag="Prośba wysłana" ikona="heart" tytul={p('Poprosiłaś ', 'Poprosiła Pani ') + OSOBA.bliskaBier + ' o pomoc'}>
      <p>Sprawa: {SPRAWY_POMOCY[S.prosba].nazwa}. Damy {p('Ci', 'Pani')} znać, gdy {OSOBA.bliska} coś przygotuje.</p>
      <Btn href="#/dostep" w="second">Kto ma dostęp do moich spraw</Btn>
    </Karta>
  });
  if (!S.oplacone) k.push({
    wiersz: ['#/pismo', 'mail', 'Zapłać podatek od domu do 15 listopada'],
    karta: <Karta key="pismo" id="k1" ton="warn" tag="Termin: 15 listopada" tagTon="warn" ikona="mail" tytul={p('Masz', 'Ma Pani') + ' pismo z urzędu miasta'}>
      <p>Chodzi o ostatnią ratę podatku od domu: <b>{PISMO.kwota}</b>.</p>
      <Btn href="#/pismo">Wyjaśnij mi to pismo</Btn>
    </Karta>
  });
  if (S.wniosek === 'wyslany') k.push({
    wiersz: ['#/dowod/status', 'id', 'Nowy dowód: teraz wizyta'],
    karta: <Karta key="wizyta" id="k2" tag="Wniosek wysłany" ikona="id" tytul="Nowy dowód: teraz wizyta">
      <p>{S.urzad === 'dom' || S.wizytaDom
        ? 'Urząd zadzwoni, żeby umówić dzień. Urzędnik przyjedzie ' + p('do Ciebie', 'do Pani') + ' i pobierze odciski palców i wzór podpisu.'
        : 'Krótka wizyta w urzędzie: odciski palców i wzór podpisu. Napiszemy z propozycją terminu.'}</p>
      <Btn href="#/dowod/status" w="second">Zobacz, co dalej</Btn>
    </Karta>
  });
  else if (S.wniosek === 'brak' && S.ws?.krok > 0 && S.ws.krok < 4) k.push({
    wiersz: [dalszyKrok(S), 'id', 'Dokończ wniosek o dowód'],
    karta: <Karta key="dokoncz" id="k2" tag={'Zrobione ' + S.ws.krok + ' z 4'} ikona="id" tytul="Dokończ wniosek o nowy dowód">
      <p>Zapisaliśmy, gdzie {p('przerwałaś', 'Pani przerwała')}. {4 - S.ws.krok === 1 ? 'Został 1 krok' : 'Zostały ' + (4 - S.ws.krok) + ' kroki'}.</p>
      <Btn href={dalszyKrok(S)}>Dokończ wniosek</Btn>
    </Karta>
  });
  else if (S.wniosek === 'brak') k.push({
    wiersz: ['#/dowod', 'id', 'Nowy dowód: obecny ważny do 12 stycznia'],
    karta: <Karta key="dowod" id="k2" tag="Ważny do 12 stycznia" ikona="id" tytul={'Kończy się ' + p('Twój', 'Pani') + ' dowód osobisty'}>
      <p>{dom
        ? <>Gdy choroba albo niepełnosprawność nie pozwala przyjść do urzędu, nowy dowód da się załatwić <b>bez wychodzenia z domu</b>: wniosek w aplikacji, urzędnik przyjdzie {p('do Ciebie', 'do Pani')}, a dowód odbierze bliska osoba.</>
        : <>Jest ważny do <b>{OSOBA.dowodDo}</b>. Warto zacząć wcześniej, bo trzeba dwa razy pójść do urzędu.</>}</p>
      <Btn href="#/dowod" w="second">Co muszę zrobić?</Btn>
    </Karta>
  });
  if (!S.pesel) k.push({
    wiersz: ['#/pesel', 'bulb', 'Zastrzeżenie PESEL'],
    karta: <Karta key="pesel" id="k3" ton="tip" tag={S.peselOdp ? OSOBA.bliska + ' odpisała' : S.peselPytanie ? 'Czekamy na odpowiedź ' + OSOBA.bliskaDop : p('Czy wiesz, że…', 'Czy wie Pani, że…')} ikona="bulb" tytul={p('Możesz zastrzec swój PESEL', 'Może Pani zastrzec swój PESEL')}>
      <p>{S.peselOdp
        ? <>{OSOBA.bliska}: „Tak, warto. To nic nie kosztuje i można cofnąć.”</>
        : S.peselPytanie
          ? <>{p('Zapytałaś', 'Zapytała Pani')} {OSOBA.bliskaBier}. Odpowiedź pokażemy tutaj.</>
          : <>Wtedy oszust nie weźmie kredytu na {p('Twoje', 'Pani')} dane. Zajmuje to minutę i można to cofnąć.</>}</p>
      <Btn href="#/pesel" w="second">Dowiedz się więcej</Btn>
    </Karta>
  });
  return k;
}

export const start = ({ S, p }) => {
  const wszystkie = sprawyStartu(S, p);
  /* przy kłopotach z pamięcią: jedna sprawa naraz, reszta jako krótka lista */
  const naraz = ma(S, 'pamiec') ? 1 : 3;
  const teraz = wszystkie.slice(0, naraz);
  const pozniej = wszystkie.slice(naraz);
  return {
    tytul: 'Start', tresc: <>
      <div className="greet">
        <div><span className="when">Niedziela, 8 listopada</span><H1>Dzień dobry, {p('', 'Pani ')}{OSOBA.wolacz}</H1></div>
        <span className="avatar" aria-hidden="true">HN</span>
      </div>
      <a className="quick" href="#/dokument/dowod/pokaz">
        <Ikona n="id" />
        <span className="t"><b>Pokaż dowód osobisty</b><small>Na poczcie, w aptece, w banku</small></span>
        <Ikona n="go" className="go" />
      </a>
      <a className="say" href="#/powiedz"><Ikona n="mic" /><span>{p('Powiedz, czego potrzebujesz', 'W czym możemy Pani pomóc?')}<small>Zwykłymi słowami, głosem albo pisząc</small></span></a>
      <div className="sectionhead">
        <h2>{naraz === 1 ? 'Najważniejsze teraz' : 'Co teraz ważne'}</h2>
        {teraz.length > 0 && <span className="count">{wszystkie.length} {wszystkie.length === 1 ? 'sprawa' : 'sprawy'}</span>}
      </div>
      {teraz.map(s => s.karta)}
      {!wszystkie.length && <p className="muted">Wszystko załatwione. Gdy coś się pojawi, pokażemy to tutaj.</p>}
      {pozniej.length > 0 && <>
        <h2>Później</h2>
        <ul className="list">{pozniej.map(s => <Wiersz key={s.wiersz[0]} href={s.wiersz[0]} ikona={s.wiersz[1]} tytul={s.wiersz[2]} />)}</ul>
      </>}
      <Btn href="#/sprawy" w="plain">Wszystkie sprawy, także załatwione</Btn>
    </>
  };
};

export default { start };
