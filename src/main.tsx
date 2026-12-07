import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const appRoot = document.getElementById('app-root');

if (!appRoot) {
  throw new Error('Missing #app-root mount element.');
}

createRoot(appRoot).render(
  <StrictMode>
    <App />
  </StrictMode>
);
