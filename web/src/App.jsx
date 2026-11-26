/* Rama aplikacji: pasek pokazu, telefon, górny pasek, treść ekranu, dolne menu, nakładki. */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Ikona from './ikony.jsx';
import { useStan, czytaj, ucisz, mowaDostepna } from './stan.jsx';
import witaj, { wygoda } from './ekrany/witaj.jsx';
import start from './ekrany/start.jsx';
import powiedz from './ekrany/powiedz.jsx';
import sprawy from './ekrany/sprawy.jsx';
import pomoc from './ekrany/pomoc.jsx';
import wniosek from './ekrany/wniosek.jsx';
import projekt from './ekrany/projekt.jsx';

const EKRANY = { ...witaj, ...wygoda, ...start, ...powiedz, ...sprawy, ...pomoc, ...wniosek, ...projekt };

/* trasa z adresu: #/pismo/zaplac -> 'pismo/zaplac' */
const odczytajTrase = () => location.hash.replace(/^#\/?/, '') || 'start';
function useTrasa() {
  const [t, setT] = useState(odczytajTrase);
  useEffect(() => {
    const f = () => setT(odczytajTrase());
    addEventListener('hashchange', f);
    return () => removeEventListener('hashchange', f);
  }, []);
  return t;
}

const ZAKLADKI = [
  ['start', 'Start', 'home'],
  ['dokumenty', 'Dokumenty', 'id'],
  ['sprawy', 'Sprawy', 'lista'],
  ['pomoc', 'Pomoc', 'pytanie']
];
const zakladkaDla = t => t.startsWith('dokument') ? 'dokumenty' : t === 'sprawy' ? 'sprawy'
  : ['pomoc', 'konsultant', 'wygoda', 'bezpieczenstwo', 'dostep', 'o-projekcie'].includes(t) ? 'pomoc' : t === 'start' ? 'start' : '';

/* tekst ekranu do czytania na głos; pomija elementy oznaczone .noread */
function czytajEkran(main) {
  if (!main) return;
  const t = [...main.querySelectorAll('h1, p, li, dt, dd, .fact, .card h2')].filter(e => !e.closest('.noread'))
    .map(e => e.innerText.trim()).filter(Boolean).join('. ');
  czytaj(t);
}

export default function App() {
  const ctx = useStan();
  const { S, zmien, toastTekst, toastOut, nakladka, zamknijNakladke } = ctx;
  const trasa = useTrasa();
  const mainRef = useRef(null);
  const [tytulUkryty, setTytulUkryty] = useState(true);

  /* bez ustawień wygody zaczynamy od powitania */
  const przekieruj = !S.onboarded && trasa === 'start';
  useLayoutEffect(() => { if (przekieruj) location.replace('#/witaj'); }, [przekieruj]);

  const ekran = (EKRANY[trasa] || EKRANY.start)(ctx);
  const anna = !!ekran.anna;
  const witajTrasa = trasa.startsWith('witaj');
  const marka = trasa === 'start' || witajTrasa;
  const brand = anna && trasa === 'anna' ? <>Telefon Anny <small>pomaga mamie</small></>
    : marka ? <>mObywatel <small>dla każdego</small></> : ekran.tytul;

  /* ustawienia wygody i kolor telefonu Anny działają na całą stronę */
  useEffect(() => {
    const h = document.documentElement;
    h.style.setProperty('--scale', S.scale);
    h.classList.toggle('contrast', !!S.contrast);
    h.classList.toggle('anna', anna);
    h.classList.toggle('duze', !!S.duze);
  }, [S.scale, S.contrast, S.duze, anna]);

  useEffect(() => { document.title = ekran.tytul + ' · mObywatel dla każdego (prototyp)'; }, [ekran.tytul]);

  /* po zmianie ekranu: fokus na nagłówek, czytanie na głos, tytuł w pasku po przewinięciu nagłówka */
  useEffect(() => {
    const main = mainRef.current; if (!main) return;
    main.scrollTop = 0;
    const h1 = main.querySelector('h1');
    h1?.focus({ preventScroll: true });
    let t;
    if (S.voice) t = setTimeout(() => czytajEkran(main), 250); else ucisz();

    const zwykly = !marka && !(anna && trasa === 'anna') && h1 && !h1.classList.contains('sr');
    setTytulUkryty(!!zwykly || trasa === 'witaj');
    let obs;
    if (zwykly && 'IntersectionObserver' in window) {
      /* tytuł w pasku tylko wtedy, gdy nagłówek uciekł do góry (nie gdy jest jeszcze niżej na małym ekranie) */
      obs = new IntersectionObserver(([e]) =>
        setTytulUkryty(e.isIntersecting || e.boundingClientRect.top > (e.rootBounds?.top ?? 0)), { root: main, threshold: 0 });
      obs.observe(h1);
    }
    return () => { clearTimeout(t); obs?.disconnect(); };
  }, [trasa]);

  const przelaczCzytanie = () => {
    const wlacz = !S.voice;
    zmien(d => { d.voice = wlacz; });
    if (wlacz) czytajEkran(mainRef.current); else ucisz();
  };
  const wstecz = () => { history.length > 1 ? history.back() : (location.hash = '#/start'); };
  const zakladka = zakladkaDla(trasa);
  const bezMenu = ekran.nav === false || anna;

  if (przekieruj) return null;

  return <>
    <a className="skip" href="#tresc" onClick={e => { e.preventDefault(); mainRef.current?.focus(); }}>Przejdź do treści</a>
    <aside className="demo" aria-label="Pokaz: czyj telefon oglądasz" hidden={witajTrasa}>
      <span aria-hidden="true">Pokaz:</span>
      <button type="button" aria-pressed={!anna} onClick={() => { location.hash = '#/start'; }}>Telefon Haliny</button>
      <button type="button" aria-pressed={anna} onClick={() => { location.hash = '#/anna'; }}>Telefon Anny</button>
    </aside>
    <div className="device">
      <div className="statusbar" aria-hidden="true">
        <span>9:41</span>
        <span className="ic">
          <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
          <svg viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor" strokeWidth="1" opacity=".5" /><rect x="2.5" y="2.5" width="16" height="7" rx="1.5" /><rect x="23.5" y="4" width="2" height="4" rx="1" opacity=".5" /></svg>
        </span>
      </div>
      {/* zawsze widoczne: to prototyp, nie prawdziwa usługa (uczciwość wobec każdego, kto dostanie link) */}
      <aside className="proto" aria-label="Informacja o prototypie">
        <span>Prototyp Koła AI Red Team Lab PJATK. To nie jest aplikacja rządowa, dane są fikcyjne.</span>
        {trasa !== 'o-projekcie' && <a href="#/o-projekcie">O projekcie</a>}
      </aside>
      <header className="top">
        <button type="button" id="back" className={'topbtn' + (trasa === 'start' || trasa === 'witaj' ? ' hide' : '')} onClick={wstecz}>
          <Ikona n="back" /><span>Wstecz</span>
        </button>
        <span className={'brand' + (tytulUkryty ? ' faded' : '')}>{brand}</span>
        <button type="button" id="read" className="topbtn" aria-pressed={!!S.voice} onClick={przelaczCzytanie} disabled={!mowaDostepna}>
          <Ikona n="speaker" /><span>Czytaj</span>
        </button>
      </header>
      {/* tabIndex 0: treść da się przewinąć klawiaturą także na ekranach bez przycisków */}
      <main id="tresc" tabIndex={0} className="enter" ref={mainRef} key={trasa}>
        {ekran.hero && <div className={'hero ' + ekran.hero[1]} aria-hidden="true"><Ikona n={ekran.hero[0]} /></div>}
        {ekran.tresc}
      </main>
      <nav className={'nav' + (bezMenu ? ' hide' : '')} aria-label="Menu główne">
        {ZAKLADKI.map(([k, nazwa, ik]) => (
          <a key={k} href={'#/' + k} aria-current={zakladka === k ? 'page' : undefined}><Ikona n={ik} /><span>{nazwa}</span></a>
        ))}
      </nav>
      <div className="overlay" hidden={!nakladka}>
        <div className="ovbox" role="status" aria-live="assertive">
          {nakladka?.odcisk && <Ikona n="odcisk" className="fp" />}
          <p>{nakladka?.tekst}{nakladka?.odcisk && <small>W pokazie potwierdzi się samo za chwilę.</small>}</p>
          {nakladka && <button type="button" className="btn second" onClick={zamknijNakladke}>{nakladka.przycisk}</button>}
        </div>
      </div>
      <p className="sr" aria-live="polite">{toastTekst}</p>
      <div className={'toast' + (toastOut ? ' out' : '')} aria-hidden="true" hidden={!toastTekst}>{toastTekst}</div>
      <div className="homeind" aria-hidden="true" />
    </div>
  </>;
}
