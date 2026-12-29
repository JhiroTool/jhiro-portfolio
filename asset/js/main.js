import { renderApp } from './components.js';
import { initInteractions } from './interactions.js';

const app = document.getElementById('app');

if (!app) {
    throw new Error('Portfolio mount point not found.');
}

app.innerHTML = renderApp();
initInteractions();
