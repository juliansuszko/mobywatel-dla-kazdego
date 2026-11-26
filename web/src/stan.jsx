import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { OSOBA, PISMO, SPRAWY_POMOCY } from './dane.js';

/* prosba: null | 'dowod' | 'pismo'
   wniosek: 'brak' | 'do_zatwierdzenia' | 'wyslany'
   dostep: czy Anna ma teraz dostęp; log: dziennik dostępu (najnowsze na górze) */
const DOMYSLNY = {
  onboarded: false, scale: 1, contrast: false, voice: false, pesel: false, oplacone: false, przypomnienie: null,
  prosba: null, wniosek: 'brak', dostep: false, uwagi: null, foto: false, log: [],
  trudnosci: [], duze: false, prosty: false, wizytaDom: false,
  peselPytanie: false, peselOdp: false, /* Halina zapytała Annę o zastrzeżenie PESEL; Anna odpisała */
  ws: null, /* samodzielny wniosek w toku: {krok, foto, urzad, tlumacz} */
  urzad: 'radom', /* gdzie odbiór nowego dowodu */
  forma: 'pani' /* 'pani' | 'ty': jak aplikacja zwraca się do Haliny; domyślnie z szacunkiem */
};
const KLUCZ = 'pl-stan';

function wczytaj() {
  try {
    if (new URLSearchParams(location.search).has('reset')) {
      localStorage.removeItem(KLUCZ);
      history.replaceState(null, '', location.pathname + location.hash); /* odświeżenie strony nie kasuje już postępu */
      return { ...DOMYSLNY };
    }
    return { ...DOMYSLNY, ...JSON.parse(localStorage.getItem(KLUCZ) || '{}') };
  } catch (e) { return { ...DOMYSLNY }; }
}

const godz = () => new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
/* wpis w dzienniku zapamiętuje obie formy, żeby po zmianie formy dziennik też mówił spójnie */
export const dopisz = (d, kto, ty, pani = ty) => { d.log = [{ kiedy: 'dziś, ' + godz(), kto, ty, pani }, ...d.log]; };

/* forma zwracania się: p('Masz pismo', 'Ma Pani pismo') */
export const forma = S => (ty, pani) => S.forma === 'ty' ? ty : pani;

/* skutki potwierdzonych czynności */
function wykonaj(d, akcja) {
  if (akcja.startsWith('prosba:')) {
    d.prosba = akcja.split(':')[1]; d.dostep = true;
    const sprawa = ' o pomoc: ' + SPRAWY_POMOCY[d.prosba].nazwa + '.';
    dopisz(d, 'Ty', 'poprosiłaś ' + OSOBA.bliskaBier + sprawa, 'poprosiła ' + OSOBA.bliskaBier + sprawa);
    return;
  }
  if (akcja === 'wniosekSam') {
    d.wniosek = 'wyslany'; d.urzad = d.ws?.urzad || 'radom'; d.ws = { ...d.ws, krok: 4 };
    dopisz(d, 'Ty', 'złożyłaś wniosek o nowy dowód.', 'złożyła wniosek o nowy dowód.');
    return;
  }
  if (akcja === 'zatwierdz') { d.wniosek = 'wyslany'; if (d.trudnosci.includes('dom')) d.urzad = 'dom'; dopisz(d, 'Ty', 'zatwierdziłaś i wysłałaś wniosek o nowy dowód.', 'zatwierdziła i wysłała wniosek o nowy dowód.'); return; }
  if (akcja === 'pesel') dopisz(d, 'Ty', 'zastrzegłaś PESEL.', 'zastrzegła PESEL.');
  if (akcja === 'oplacone') dopisz(d, 'Ty', 'zapłaciłaś ' + PISMO.kwota + ' podatku od domu.', 'zapłaciła ' + PISMO.kwota + ' podatku od domu.');
  if (akcja === 'wizytaDom') dopisz(d, 'Ty', 'poprosiłaś urząd o wizytę urzędnika w domu.', 'poprosiła urząd o wizytę urzędnika w domu.');
  d[akcja] = true;
}

/* ---------- mowa: czytanie na głos wbudowane w przeglądarkę, bez kluczy ---------- */
export const mowaDostepna = typeof window !== 'undefined' && 'speechSynthesis' in window;
export const rozpoznawanieMowy = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);

export function czytaj(tekst) {
  if (!mowaDostepna) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(tekst);
  u.lang = 'pl-PL'; u.rate = 0.95;
  const glos = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith('pl'));
  if (glos) u.voice = glos;
  speechSynthesis.speak(u);
}
export const ucisz = () => { if (mowaDostepna) speechSynthesis.cancel(); };

export const idz = cel => { location.hash = cel; };

/* czy osoba zaznaczyła daną trudność */
export const ma = (S, k) => S.trudnosci.includes(k);

/* zaznaczenie trudności włącza pasujące ustawienie wygody; odznaczenie je wyłącza */
const USTAWIENIE = {
  wzrok: [d => { if (d.scale < 1.2) d.scale = 1.2; }, d => { d.scale = 1; }],
  niewidomy: [d => { d.voice = true; }, d => { d.voice = false; }],
  rece: [d => { d.duze = true; }, d => { d.duze = false; }],
  jezyk: [d => { d.prosty = true; }, d => { d.prosty = false; }]
};
export function przelaczTrudnosc(d, k) {
  const wl = !d.trudnosci.includes(k);
  d.trudnosci = wl ? [...d.trudnosci, k] : d.trudnosci.filter(x => x !== k);
  USTAWIENIE[k]?.[wl ? 0 : 1](d);
}

const Kontekst = createContext(null);
export const useStan = () => useContext(Kontekst);

export function StanProvider({ children }) {
  const [S, setS] = useState(wczytaj);
  const [toastTekst, setToast] = useState(null);
  const [toastOut, setToastOut] = useState(false);
  const [nakladka, setNakladka] = useState(null); /* {tekst, odcisk, przycisk} */
  const nakladkaTimer = useRef();
  useEffect(() => () => clearTimeout(nakladkaTimer.current), []);

  useEffect(() => { try { localStorage.setItem(KLUCZ, JSON.stringify(S)); } catch (e) {} }, [S]);

  /* zmień stan: dostajesz kopię i zmieniasz ją jak zwykły obiekt */
  const zmien = useCallback(fn => setS(prev => { const d = { ...prev }; fn(d); return d; }), []);

  const toastRef = useRef();
  /* komunikat zostaje 6 sekund: tyle, żeby spokojnie przeczytać go dwa razy */
  const toast = useCallback(tekst => {
    setToast(tekst); setToastOut(false);
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => { setToastOut(true); toastRef.current = setTimeout(() => setToast(null), 250); }, 6000);
  }, []);

  /* udawane potwierdzenie biometrią, potem skutek i przejście dalej */
  /* zawsze można się wycofać: „Anuluj” zatrzymuje czynność, zanim cokolwiek zostanie wysłane */
  const potwierdz = (cel, akcja) => {
    setNakladka({ tekst: forma(S)('Przyłóż palec albo wpisz kod PIN', 'Proszę przyłożyć palec albo wpisać kod PIN'), odcisk: true, przycisk: 'Anuluj' });
    clearTimeout(nakladkaTimer.current);
    nakladkaTimer.current = setTimeout(() => {
      setNakladka(null);
      if (akcja) zmien(d => wykonaj(d, akcja));
      idz(cel);
    }, 2000);
  };
  const polaczenie = (tekst, ms) => {
    setNakladka({ tekst, odcisk: false, przycisk: 'Rozłącz' });
    clearTimeout(nakladkaTimer.current);
    nakladkaTimer.current = setTimeout(() => setNakladka(null), ms);
  };
  const zamknijNakladke = () => {
    const bylo = nakladka?.odcisk;
    clearTimeout(nakladkaTimer.current); setNakladka(null);
    if (bylo) toast('Anulowano. Nic nie zostało wysłane.');
  };

  const wartosc = { S, p: forma(S), zmien, toast, toastTekst, toastOut, nakladka, potwierdz, polaczenie, zamknijNakladke };
  return <Kontekst.Provider value={wartosc}>{children}</Kontekst.Provider>;
}
