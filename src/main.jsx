import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/global.css';
import faviconUrl from './Asserts/Bodith logo 1.jpeg';

const faviconEl = document.getElementById('app-favicon');
if (faviconEl) {
  faviconEl.href = faviconUrl;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
