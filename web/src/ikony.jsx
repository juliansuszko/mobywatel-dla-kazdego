/* Ikony liniowe 24x24. Zawsze dekoracyjne (aria-hidden): obok każdej ikony stoi napis. */
const SCIEZKI = {
  type: <path d="M4 18l4.5-12L13 18M5.7 13.5h5.6M15 18v-4.5a2.5 2.5 0 0 1 5 0V18M15 15.5h5" />,
  speaker: <><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></>,
  contrast: <><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor" /></>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  chat: <path d="M4.5 5.5h15v10h-9l-4.5 3.5v-3.5H4.5z" />,
  sparkle: <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z" />,
  shield: <><path d="M12 3.5l7 2.5v5.5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6z" /><path d="M9 12l2.2 2.2L15.5 10" /></>,
  mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="M4.5 7.5l7.5 5.5 7.5-5.5" /></>,
  id: <><rect x="3" y="5.5" width="18" height="13" rx="2" /><circle cx="8.5" cy="11" r="2" /><path d="M5.8 16c.6-1.6 1.6-2.3 2.7-2.3s2.1.7 2.7 2.3M14 10h4M14 13.5h4" /></>,
  mic: <><rect x="9" y="3.5" width="6" height="11" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5" /></>,
  go: <path d="M9 5l7 7-7 7" />,
  back: <path d="M15 5l-7 7 7 7" />,
  check: <><circle cx="12" cy="12" r="9" /><path d="M7.5 12.5l3 3 6-6.5" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  phone: <path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 0 0 5.7 5.7l1.3-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 6a2 2 0 0 1 2-2z" />,
  user: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 19.5c1.2-3.3 3.8-5 7-5s5.8 1.7 7 5" /></>,
  card: <><rect x="3" y="6" width="18" height="12.5" rx="2" /><path d="M3 10h18M7 15h4" /></>,
  bulb: <path d="M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-.6c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.5z" />,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6" /></>,
  car: <><path d="M5 16.5V12l2-4.5h10l2 4.5v4.5M5 16.5h14M5 16.5v2M19 16.5v2M3.5 11.5h17" /><circle cx="8" cy="14" r=".5" /><circle cx="16" cy="14" r=".5" /></>,
  heart: <path d="M12 19.5s-7-4.3-7-9.3A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.2c0 5-7 9.3-7 9.3z" />,
  home: <path d="M4 11l8-6.5 8 6.5V20h-5.5v-5h-5v5H4z" />,
  ucho: <path d="M7.5 9.5a5 5 0 0 1 10 0c0 3-2.5 4-3 6s-1.3 3.5-3.3 3.5A2.8 2.8 0 0 1 8.5 16.3M10.5 10a2 2 0 0 1 4 0c0 1.2-1 1.6-1.5 2.3" />,
  dlon: <path d="M9 11.5V5.5a1.5 1.5 0 0 1 3 0V10M12 9a1.5 1.5 0 0 1 3 0v2M15 10.5a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-.6a5 5 0 0 1-4-2l-2.6-3.6a1.5 1.5 0 0 1 2.4-1.8L9 15" />,
  ostrzezenie: <><path d="M12 4l9 15.5H3z" /><path d="M12 10v4M12 16.8h.01" /></>,
  wyslij: <path d="M4 12l16-7.5-6 16-2.5-6.5z M11.5 14L20 4.5" />,
  lista: <><path d="M9 6h11M9 12h11M9 18h11" /><path d="M4 6h.01M4 12h.01M4 18h.01" /></>,
  pytanie: <><circle cx="12" cy="12" r="8.5" /><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4M12 16.8h.01" /></>,
  odcisk: <path d="M12 11v3.5c0 2-.6 3.8-1.6 5.3M8.6 9.4A3.5 3.5 0 0 1 15.5 11v1.5M15.5 15.5c-.2 1.6-.7 3.1-1.4 4.4M5.5 16.5c.6-1.6 1-3.4 1-5.5a5.5 5.5 0 0 1 9.6-3.7M18.2 10c.2.6.3 1.3.3 2 0 1-.1 2-.2 3M4.2 9.6A8 8 0 0 1 16.6 4.6" />
};

export default function Ikona({ n, className }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24">{SCIEZKI[n]}</svg>;
}
