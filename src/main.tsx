import { initTracking } from './utils/tracking';

initTracking();

import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// El HTML ya viene con contenido, así que React lo aprovecha. Con "reducir movimiento" el primer
// dibujo es distinto al del HTML; en ese caso se dibuja desde cero para evitar diferencias.
const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
if (root.hasChildNodes() && !reduceMotion) hydrateRoot(root, app);
else createRoot(root).render(app);
