import { Component, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { StanProvider } from './stan.jsx';
import App from './App.jsx';
/* krój Inter dołączony do strony: bez zapytań do Google Fonts, adres IP odwiedzającego nie trafia do Google */
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './style.css';

/* Gdyby coś się zepsuło: zamiast pustego ekranu spokojny komunikat i droga powrotu. */
class Zabezpieczenie extends Component {
  state = { blad: false };
  static getDerivedStateFromError() { return { blad: true }; }
  componentDidCatch(e) { console.error(e); }
  render() {
    if (!this.state.blad) return this.props.children;
    return (
      <div className="device"><main id="tresc" tabIndex={0}>
        <h1>Coś poszło nie tak</h1>
        <p className="lead">To błąd aplikacji, nie użytkownika. Nic nie zostało wysłane.</p>
        <a className="btn big" href="#/start" onClick={() => setTimeout(() => location.reload(), 0)}>Wróć na start</a>
      </main></div>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Zabezpieczenie>
      <StanProvider>
        <App />
      </StanProvider>
    </Zabezpieczenie>
  </StrictMode>
);
