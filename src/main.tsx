import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { applyMotionOverride } from './lib/motion';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/sections.css';
import './styles/experience.css';
import './styles/pages.css';
import './styles/desktop.css';

applyMotionOverride();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
