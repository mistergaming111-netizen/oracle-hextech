import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { getLang } from './lib/i18n';
import { startLive } from './lib/live';
import { applyTheme } from './lib/theme';
import { healStale, warm } from './lib/page';

healStale('hx:heal');
warm();
applyTheme();
startLive();

const boot = getLang() === 'en' ? import('./data/en').then((m) => m.applyEnglish()) : Promise.resolve();

void boot.finally(() => {
  document.documentElement.lang = getLang();
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
});
