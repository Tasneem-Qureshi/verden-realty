import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/overlays.css';

import { renderApp } from './scripts/render.js';
import { initInteractions } from './scripts/interactions.js';
import { initMotion, playHeroReveal } from './scripts/motion.js';

renderApp();
initInteractions(() => {
  playHeroReveal();
});
initMotion();
