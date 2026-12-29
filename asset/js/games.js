// ── Recess: three mini games, same debug-first energy as the portfolio ──

const root = document.getElementById('games-root');

const MONO_TERMS = [
    'stack trace', 'breakpoint', 'race condition', 'null pointer', 'deploy',
    'hotfix', 'codegen', 'middleware', 'localstorage', 'asymmetric',
    'undefined', 'regression', 'backlog', 'refactor', 'timestamp'
];

const BUG_PAIRS = [
    { id: 'php', label: 'PHP', code: '$row->fetch()' },
    { id: 'sql', label: 'SQL', code: 'SELECT * FROM' },
    { id: 'csharp', label: 'C#', code: 'Console.WriteLine' },
    { id: 'js', label: 'JS', code: '=== vs ==' },
    { id: 'maui', label: 'MAUI', code: 'XAML view' },
    { id: 'git', label: 'GIT', code: 'git rebase -i' }
];

const state = { reaction: null, memory: null, typing: null };

const html = (strings, ...values) => strings.reduce((acc, s, i) => acc + s + (values[i] ?? ''), '');

function renderShell() {
    root.innerHTML = html`
        <section class="games-hero">
            <div class="games-lede"><p class="hero-badge"><span class="pulse"></span>Three small games, hand-coded</p>
            <h1 class="hero-title games-title">Click to start. <span class="line"><span class="word gradient-text">Then beat the green.</span></span></h1>
            <p class="games-lede-sub">Everything here was hand-coded with the same habit the rest of the site is built on: reproduce it, understand it, then fix it for real.</p></div>
            <div class="reaction-stage is-idle" id="reaction-stage" role="button" tabindex="0" aria-label="Reaction test. Click to start, then click again the instant the stage turns green.">
                <span class="reaction-light" aria-hidden="true"></span>
                <span class="reaction-text" id="reaction-text">Click anywhere on this panel</span>
                <span class="reaction-sub" id="reaction-sub">the stage turns green after a random wait — click the instant it does</span>
            </div>
            <div class="game-score" id="reaction-best">best: —</div>
        </section>
        <section class="games-grid">
            <article class="game-panel" id="game-memory">
                <div class="game-panel-head"><h2>Pair the bug with its fix.</h2>
                <p>Flip two tiles at a time. Match a language to its signature snippet — fewer moves is better.</p></div>
                <div class="memory-grid" id="memory-grid"></div>
                <div class="game-score"><span id="memory-moves">moves: 0</span><span id="memory-best">best: —</span></div>
            </article>
            <article class="game-panel game-panel-typing" id="game-typing">
                <div class="game-panel-head"><h2>Type the line before the timer dies.</h2>
                <p>Real developer vocabulary, not lorem ipsum. Casing and symbols count — misses are marked, never hidden.</p></div>
                <div class="typing-stage">
                    <div class="typing-prompt" id="typing-prompt" aria-live="polite"></div>
                    <input class="typing-input" id="typing-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type the prompt here" placeholder="start typing…">
                    <div class="typing-meta"><span id="typing-timer">time: 10.0s</span><span id="typing-wpm">wpm: —</span><span id="typing-acc">acc: —</span><button class="btn-secondary typing-next" id="typing-next" type="button">New line</button></div>
                </div>
            </article>
        </section>
        <section class="games-outro">
            <p>Like how this plays? The rest of the work is more serious — mostly.</p>
            <a class="btn-primary" href="./index.html#projects">View selected work</a>
        </section>`;
}

/* ── Game 1: Reaction ── */
function initReaction() {
    const stage = document.getElementById('reaction-stage');
    const text = document.getElementById('reaction-text');
    const sub = document.getElementById('reaction-sub');
    const best = document.getElementById('reaction-best');
    let phase = 'idle';
    let goAt = 0;
    let timer = 0;

    const setPhase = (next) => {
        phase = next;
        stage.classList.remove('is-idle', 'is-waiting', 'is-go', 'is-late', 'is-foul');
        stage.classList.add(`is-${next}`);
    };

    const loadBest = () => {
        const saved = state.reaction;
        best.textContent = `best: ${saved ? saved + ' ms' : '—'}`;
    };

    const start = () => {
        setPhase('waiting');
        text.textContent = 'wait for green…';
        sub.textContent = 'steady…';
        timer = window.setTimeout(() => {
            goAt = performance.now();
            setPhase('go');
            text.textContent = 'GO!';
            sub.textContent = 'click now!';
        }, 900 + Math.random() * 2600);
    };

    const handle = () => {
        if (phase === 'idle' || phase === 'late' || phase === 'foul') {
            start();
        } else if (phase === 'waiting') {
            clearTimeout(timer);
            setPhase('foul');
            text.textContent = 'jumped the gun.';
            sub.textContent = 'click to retry — patience is a skill';
        } else if (phase === 'go') {
            const ms = Math.round(performance.now() - goAt);
            setPhase('late');
            text.textContent = `${ms} ms`;
            sub.textContent = ms < 200 ? 'inhuman — were you born holding a mouse?' : ms < 280 ? 'sharp. dev-ready reflexes.' : ms < 400 ? 'solid. ship it anyway.' : 'green was up a while — again?';
            if (!state.reaction || ms < state.reaction) {
                state.reaction = ms;
                try { localStorage.setItem('jrt-reaction-best', String(ms)); } catch { /* ignore */ }
                loadBest();
            }
        }
    };

    try {
        const saved = localStorage.getItem('jrt-reaction-best');
        if (saved) state.reaction = Number(saved);
    } catch { /* ignore */ }
    loadBest();

    stage.addEventListener('click', handle);
    stage.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handle(); } });
}

/* ── Game 2: Memory match ── */
function initMemory() {
    const grid = document.getElementById('memory-grid');
    const movesEl = document.getElementById('memory-moves');
    const bestEl = document.getElementById('memory-best');
    let first = null;
    let second = null;
    let lock = false;
    let moves = 0;

    const loadBest = () => {
        const saved = state.memory;
        bestEl.textContent = `best: ${saved ? saved + ' moves' : '—'}`;
    };

    const win = () => {
        if (!state.memory || moves < state.memory) {
            state.memory = moves;
            try { localStorage.setItem('jrt-memory-best', String(moves)); } catch { /* ignore */ }
        }
        loadBest();
        const note = document.createElement('p');
        note.className = 'memory-win';
        note.textContent = `cleared in ${moves} moves — debug instincts holding up.`;
        grid.after(note);
    };

    const flip = (card) => {
        if (lock || card === first || card.classList.contains('is-matched') || card.classList.contains('is-flipped')) return;
        card.classList.add('is-flipped');
        card.setAttribute('aria-label', card.querySelector('.memory-back strong').textContent);
        if (!first) { first = card; return; }
        second = card;
        moves += 1;
        movesEl.textContent = `moves: ${moves}`;
        if (first.dataset.id === second.dataset.id) {
            first.classList.add('is-matched');
            second.classList.add('is-matched');
            first = null;
            second = null;
            if (document.querySelectorAll('.memory-card.is-matched').length === BUG_PAIRS.length * 2) win();
        } else {
            lock = true;
            const a = first;
            const b = second;
            setTimeout(() => { a.classList.remove('is-flipped'); b.classList.remove('is-flipped'); a.setAttribute('aria-label', 'Hidden card'); b.setAttribute('aria-label', 'Hidden card'); first = null; second = null; lock = false; }, 750);
        }
    };

    const build = () => {
        grid.innerHTML = '';
        const deck = [...BUG_PAIRS, ...BUG_PAIRS]
            .map((p) => ({ ...p, sort: Math.random() }))
            .sort((a, b) => a.sort - b.sort);
        deck.forEach((p) => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'memory-card';
            card.dataset.id = p.id;
            card.setAttribute('aria-label', 'Hidden card');
            card.innerHTML = `<span class="memory-face memory-front">?</span><span class="memory-face memory-back"><strong>${p.label}</strong><em>${p.code}</em></span>`;
            card.addEventListener('click', () => flip(card));
            grid.appendChild(card);
        });
    };

    try {
        const saved = localStorage.getItem('jrt-memory-best');
        if (saved) state.memory = Number(saved);
    } catch { /* ignore */ }
    loadBest();
    build();
}

/* ── Game 3: Typing race ── */
function initTyping() {
    const prompt = document.getElementById('typing-prompt');
    const input = document.getElementById('typing-input');
    const timerEl = document.getElementById('typing-timer');
    const wpmEl = document.getElementById('typing-wpm');
    const accEl = document.getElementById('typing-acc');
    const next = document.getElementById('typing-next');
    const LIMIT = 10;
    let started = false;
    let t0 = 0;
    let ticks = 0;
    let raf = 0;
    let current = '';

    const pick = () => MONO_TERMS[Math.floor(Math.random() * MONO_TERMS.length)];
    const newLine = () => {
        current = pick();
        prompt.innerHTML = current.split('').map((ch) => `<span class="tchar">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
        input.value = '';
        started = false;
        ticks = 0;
        timerEl.textContent = `time: ${LIMIT.toFixed(1)}s`;
        wpmEl.textContent = 'wpm: —';
        accEl.textContent = 'acc: —';
    };

    const stop = (finished) => {
        cancelAnimationFrame(raf);
        const chars = input.value.length;
        const mins = Math.max((performance.now() - t0), 1) / 60000;
        const wpm = Math.round((chars / 5) / mins);
        const correct = current.slice(0, chars).split('').filter((c, i) => c === input.value[i]).length;
        const acc = chars ? Math.round((correct / chars) * 100) : 0;
        wpmEl.textContent = `wpm: ${finished && acc > 60 ? wpm : '—'}`;
        accEl.textContent = `acc: ${acc}%`;
        timerEl.textContent = finished ? `time: 0.0s` : timerEl.textContent;
        if (!finished) return;
        input.disabled = true;
        setTimeout(() => { input.disabled = false; input.focus(); }, 400);
        newLine();
    };

    input.addEventListener('input', () => {
        if (!started) {
            started = true;
            t0 = performance.now();
            const tick = () => {
                const elapsed = (performance.now() - t0) / 1000;
                timerEl.textContent = `time: ${Math.max(LIMIT - elapsed, 0).toFixed(1)}s`;
                if (elapsed >= LIMIT) { stop(true); return; }
                raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
        }
        const value = input.value;
        const chars = prompt.querySelectorAll('.tchar');
        let good = 0;
        chars.forEach((span, i) => {
            const match = i < value.length && value[i] === current[i];
            span.classList.toggle('is-ok', match);
            span.classList.toggle('is-bad', i < value.length && !match);
            span.classList.toggle('is-now', i === value.length);
            if (match) good += 1;
        });
        if (value === current) {
            cancelAnimationFrame(raf);
            const elapsed = (performance.now() - t0) / 1000;
            const mins = Math.max(elapsed, 1) / 60;
            const wpm = Math.round((current.length / 5) / mins);
            wpmEl.textContent = `wpm: ${wpm}`;
            accEl.textContent = 'acc: 100%';
            timerEl.textContent = `time: ${elapsed.toFixed(1)}s`;
            input.disabled = true;
            setTimeout(() => { input.disabled = false; newLine(); input.focus(); }, 450);
        }
    });

    next.addEventListener('click', () => { cancelAnimationFrame(raf); newLine(); input.focus(); });
    newLine();
}

renderShell();
initReaction();
initMemory();
initTyping();
