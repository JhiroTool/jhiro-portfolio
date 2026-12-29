import { renderApp } from './components.js';
import { initInteractions } from './interactions.js';

const app = document.getElementById('app');

if (!app) {
    throw new Error('Portfolio mount point not found.');
}

// ── Light refined intro: letters rise, dot pops, line draws, curtain lifts ──
const preloader = document.getElementById('preloader');

function exitPreloader() {
    if (!preloader || preloader.classList.contains('exit')) return;
    preloader.classList.add('exit');
    // The instant the curtain starts lifting, the hero takes the stage
    document.body.classList.remove('intro-holding');
    document.body.classList.add('hero-revealed');
    preloader.addEventListener('animationend', () => preloader.remove(), { once: true });
    setTimeout(() => preloader.remove(), 800); // safety
}

// Letters land ~810ms, line ~1380ms, then the name tag types itself out; hold, then lift
const MIN_INTRO = 3000;

// ── Typewriter for the name tag: characters appear on a steady cadence ──
function typeTag() {
    const spans = document.querySelectorAll('.preloader-tag .tw');
    const STEP = 34; // ms per character — brisk but readable
    let delay = 1450; // starts once the box + line have finished drawing
    spans.forEach((span) => {
        const text = span.getAttribute('data-text') || '';
        for (let i = 0; i < text.length; i++) {
            setTimeout(() => {
                span.textContent = text.slice(0, i + 1);
                span.classList.add('on');
            }, delay);
            delay += STEP;
        }
    });
    return delay; // total time when the tag finishes typing
}

const tagDone = preloader ? typeTag() : 0;
const started = performance.now();

app.innerHTML = renderApp();
// Hold every hero entrance until the intro hands off the stage
document.body.classList.add('intro-holding');

const reveal = () => {
    // Wait for BOTH the minimum intro beat and the tag finishing its last character
    const tagDoneAt = started + (tagDone || 0);
    const exitAt = Math.max(started + MIN_INTRO, tagDoneAt + 450); // 450ms to read the finished line
    setTimeout(exitPreloader, Math.max(0, exitAt - performance.now()));
};

const portrait = document.querySelector('.about-image-photo');
if (portrait && !portrait.complete) {
    portrait.addEventListener('load', reveal, { once: true });
    portrait.addEventListener('error', reveal, { once: true });
    setTimeout(reveal, 4200); // slow image can't stall it
} else {
    reveal();
}

initInteractions();
