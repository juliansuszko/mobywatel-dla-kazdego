/* Wspólne klocki interfejsu. */
import Ikona from './ikony.jsx';

/* Każdy ekran ma jeden nagłówek h1; po zmianie ekranu fokus trafia właśnie na niego. */
export const H1 = ({ children, className }) => <h1 tabIndex={-1} className={className}>{children}</h1>;

export const Lead = ({ children }) => <p className="lead">{children}</p>;

/* Wiersz listy: ikona, tytuł, opis i strzałka. */
export function Wiersz({ href, ikona, tytul, opis }) {
  return (
    <li>
      <a className="row" href={href}>
        <Ikona n={ikona} />
        <span className="t"><b>{tytul}</b>{opis && <span>{opis}</span>}</span>
        <Ikona n="go" className="go" />
      </a>
    </li>
  );
}

/* Wiersz listy, który wykonuje czynność (zamiast przechodzić pod adres). */
export function WierszAkcja({ ikona, tytul, opis, onClick }) {
  return (
    <li>
      <button type="button" className="row" onClick={onClick}>
        <Ikona n={ikona} />
        <span className="t"><b>{tytul}</b>{opis && <span>{opis}</span>}</span>
        <Ikona n="go" className="go" />
      </button>
    </li>
  );
}

/* Przycisk-link. warianty: second, plain, danger, big (łączone spacją) */
export function Btn({ href, w = '', ikona, children, ...reszta }) {
  const cls = ('btn ' + w).trim();
  const tresc = <>{ikona && <Ikona n={ikona} />}{children}</>;
  return href
    ? <a className={cls} href={href} {...reszta}>{tresc}</a>
    : <button type="button" className={cls} {...reszta}>{tresc}</button>;
}

/* Karta sprawy na ekranie startowym i w telefonie Anny. */
export function Karta({ id, ton = '', tag, tagTon = '', ikona, tytul, children }) {
  return (
    <section className={('card ' + ton).trim()} aria-labelledby={id}>
      {tag && <span className={('tag ' + tagTon).trim()}>{tag}</span>}
      <h2 id={id}>{ikona && <Ikona n={ikona} />}{tytul}</h2>
      {children}
    </section>
  );
}

/* Ekran „gotowe”: duży znak potwierdzenia i nagłówek. */
export const Gotowe = ({ children }) => (
  <div className="done"><Ikona n="check" className="ok" /><H1>{children}</H1></div>
);

export const Dane = ({ wiersze }) => (
  <dl className="data">{wiersze.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}</dl>
);

export const Punkty = ({ lista, ol }) => {
  const Tag = ol ? 'ol' : 'ul';
  return <Tag className="points">{lista.map((x, i) => <li key={i}>{x}</li>)}</Tag>;
};

/* Duży wybór z kółkiem zaznaczenia (rozmiar tekstu, kontrast, zdjęcie). */
export function Wybor({ wybrany, ex, lbl, styl, ...reszta }) {
  return (
    <button type="button" className="choice" aria-pressed={!!wybrany} {...reszta}>
      <span className="ex" style={styl}>{ex}</span>
      {lbl && <span className="lbl">{lbl}</span>}
    </button>
  );
}

/* Pole do zaznaczenia (można wybrać kilka): ikona, tytuł, opis i kwadratowy znacznik. */
export function Zaznacz({ wl, ikona, tytul, opis, onClick }) {
  return (
    <button type="button" className="choice multi ikon" aria-pressed={!!wl} onClick={onClick}>
      {ikona && <Ikona n={ikona} />}
      <span className="ex">{tytul}</span>
      {opis && <span className="lbl">{opis}</span>}
    </button>
  );
}

export const Kroki = ({ n, z = 3 }) => (
  <div className="steps" aria-hidden="true">{Array.from({ length: z }, (_, i) => <i key={i} className={i < n ? 'on' : ''} />)}</div>
);

/* Karty dokumentów jak w portfelu: link na liście, zwykły blok na ekranie szczegółów. */
function KartaDok({ href, klasa, rodzaj, tytul, kto, status, ostrzezenie, link }) {
  const Tag = link ? 'a' : 'div';
  return (
    <Tag className={'doc ' + klasa} href={link ? href : undefined}>
      <span className="dh"><span><span className="dk">{rodzaj}</span><span className="dt" style={{ display: 'block' }}>{tytul}</span></span></span>
      <span className="db">
        <span className="photo" aria-hidden="true"><Ikona n={klasa === 'doc-auto' ? 'car' : 'user'} /></span>
        <span>
          <span className="who" style={{ display: 'block' }}>{kto}</span>
          <span className={'st' + (ostrzezenie ? ' warn' : '')}><Ikona n={ostrzezenie ? 'clock' : 'check'} />{status}</span>
        </span>
      </span>
    </Tag>
  );
}

export const DOK = {
  dowod: link => <KartaDok link={link} href="#/dokument/dowod" klasa="doc-dowod" rodzaj="mDowód" tytul="Dowód osobisty"
    kto="HALINA NOWICKA" status="Ważny do 12 stycznia 2027" ostrzezenie />,
  leg: link => <KartaDok link={link} href="#/dokument/legitymacja" klasa="doc-leg" rodzaj="ZUS" tytul="Legitymacja emeryta"
    kto="HALINA NOWICKA" status="Ważna bezterminowo" />,
  auto: link => <KartaDok link={link} href="#/dokument/auto" klasa="doc-auto" rodzaj="Pojazd" tytul="Fiat Panda"
    kto="WR 4521H" status="OC i badanie ważne" />
};
