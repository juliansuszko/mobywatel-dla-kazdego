/* 2. Powiedz własnymi słowami. Gdy aplikacja nie zrozumie: lista spraw i człowiek, nigdy ślepa uliczka. */
import { useEffect, useRef, useState } from 'react';
import Ikona from '../ikony.jsx';
import { PRZYKLADY, rozpoznaj } from '../dane.js';
import { useStan, czytaj, rozpoznawanieMowy } from '../stan.jsx';
import { H1, Lead, Btn, Wiersz } from '../ui.jsx';

function Wynik({ trafienia }) {
  const { p } = useStan();
  if (trafienia.length) return <>
    <h2 tabIndex={-1}>{p('Chyba chodzi Ci o to:', 'Chyba chodzi Pani o to:')}</h2>
    <ul className="list">{trafienia.slice(0, 2).map(i => <Wiersz key={i.href} {...i} />)}</ul>
    <Btn href="#/sprawy" w="plain">To nie to. Pokaż wszystkie sprawy</Btn>
  </>;
  return <>
    <h2 tabIndex={-1}>Nie jestem pewna, o co chodzi</h2>
    <p>{p('Wybierz sprawę z listy albo porozmawiaj z człowiekiem.', 'Proszę wybrać sprawę z listy albo porozmawiać z człowiekiem.')}</p>
    <Btn href="#/sprawy">Pokaż wszystkie sprawy</Btn>
    <Btn href="#/konsultant" w="second" ikona="phone">Porozmawiaj z konsultantem</Btn>
  </>;
}

function Powiedz() {
  const { S, p } = useStan();
  const [tekst, setTekst] = useState('');
  const [trafienia, setTrafienia] = useState(null);
  const [slucha, setSlucha] = useState(false);
  const [info, setInfo] = useState('');
  const wynikRef = useRef(null);
  const licznik = useRef(0);
  const [proba, setProba] = useState(0);

  const szukaj = t => { setTrafienia(rozpoznaj(t)); setProba(++licznik.current); };

  /* po każdym wyniku: fokus na jego nagłówek, a przy włączonym czytaniu przeczytaj go */
  useEffect(() => {
    if (!proba || !wynikRef.current) return;
    wynikRef.current.querySelector('h2')?.focus();
    if (S.voice) czytaj(wynikRef.current.innerText);
  }, [proba]);

  const sluchaj = () => {
    const R = rozpoznawanieMowy; if (!R) return;
    const r = new R(); r.lang = 'pl-PL'; r.interimResults = false;
    setSlucha(true); setInfo('');
    r.onresult = ev => { const t = ev.results[0][0].transcript; setTekst(t); szukaj(t); };
    r.onend = () => setSlucha(false);
    r.onerror = () => setInfo(p('Nie usłyszałam. Spróbuj jeszcze raz albo napisz.', 'Nie usłyszałam. Proszę spróbować jeszcze raz albo napisać.'));
    r.start();
  };

  return <>
    <H1>{p('Powiedz, czego potrzebujesz', 'W czym możemy Pani pomóc?')}</H1>
    <Lead>Zwykłymi słowami, głosem albo pisząc. {p('Nie musisz', 'Nie musi Pani')} znać nazwy sprawy.</Lead>
    {rozpoznawanieMowy && (
      <button type="button" className={'mic' + (slucha ? ' on' : '')} onClick={sluchaj}>
        <Ikona n="mic" /><span>{slucha ? 'Słucham…' : p('Mów', 'Proszę mówić')}</span>
      </button>
    )}
    <p className="sr" aria-live="polite">{info}</p>
    <form onSubmit={e => { e.preventDefault(); const v = tekst.trim(); if (v) szukaj(v); }}>
      <label className="l" htmlFor="tekst">{p('Albo napisz:', 'Albo proszę napisać:')}</label>
      <textarea id="tekst" value={tekst} onChange={e => setTekst(e.target.value)}
        placeholder="Na przykład: boję się, że ktoś weźmie na mnie kredyt" />
      <button className="btn big" type="submit">Szukaj pomocy</button>
    </form>
    <div ref={wynikRef} aria-live="polite">{trafienia && <Wynik trafienia={trafienia} />}</div>
    <h2>{p('Albo wybierz przykład', 'Albo proszę wybrać przykład')}</h2>
    <div className="chips">
      {PRZYKLADY.map(t => <Btn key={t} w="second" onClick={() => { setTekst(t); szukaj(t); }}>„{t}”</Btn>)}
    </div>
  </>;
}

export default {
  'powiedz': ({ p }) => ({ tytul: p('Powiedz, czego potrzebujesz', 'W czym pomóc'), hero: ['mic', 'blue'], tresc: <Powiedz /> })
};
