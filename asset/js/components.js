import { apps, expertise, projects, resume, secondarySkills, site, skills, values } from './data.js';

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
}[character]));

const renderSkillChips = (items) => items
    .map((skill) => `<div class="skill-chip"><span class="icon">${escapeHTML(skill.icon)}</span>${escapeHTML(skill.label)}</div>`)
    .join('');

const renderTechTags = (items) => items
    .map((item) => `<span class="tech-tag">${escapeHTML(item)}</span>`)
    .join('');

export function renderNavigation() {
    return `<nav id="navbar" aria-label="Primary navigation">
        <a class="nav-logo" href="#hero"><img class="nav-logo-photo" src="./asset/img/jhiro-portrait.webp" alt="Jhiro Ramir M. Tool" onerror="this.onerror=null;this.src='./asset/img/jhiro-portrait-fb.webp'">JRT.</a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-links">
            <span class="sr-only">Toggle navigation</span><span></span><span></span><span></span>
        </button>
        <ul class="nav-links" id="primary-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Work</a></li>
            <li><a href="#apps">Apps</a></li>
            <li><a href="#resume">Resume</a></li>
            <li><a href="#testimonials">Values</a></li>
            <li><a href="./games.html">Games</a></li>
            <li><a href="#contact" class="nav-cta">Let's talk</a></li>
        </ul>
    </nav>`;
}

export function renderHero() {
    const tickerItems = ['PHP & LARAVEL', '.NET MAUI', 'REACT NATIVE', 'TYPESCRIPT', 'KOTLIN', 'MYSQL', 'C#', 'JAVASCRIPT', 'NETWORKING', 'HARDWARE'];
    const tickerRow = tickerItems.map((item) => `<span>${item}</span><i aria-hidden="true">✦</i>`).join('');

    return `<section id="hero">
        <div class="hero-stage">
            <div class="hero-ruler hero-ruler-left" aria-hidden="true">
                <span class="ruler-label">WEB SYSTEMS</span>
                <div class="ruler-ticks"><span>18</span><span>06</span><span>02</span><span class="active">00</span><span>-06</span><span>-18</span></div>
            </div>

            <div class="hero-center">
                <div class="hero-wordmark-wrap">
                    <div class="hero-wordmark" aria-hidden="true">JHIRO</div>
                    <span class="hero-stamp">CLASS OF '26</span>
                </div>

                <div class="hero-hud-meta">
                    <span>BSIT-MWA · 4TH YEAR</span>
                    <span>LIPA, PH</span>
                </div>

                <h1 class="hero-title">
                    <span class="line"><span class="word" style="animation-delay:0.05s">I turn unclear</span></span>
                    <span class="line"><span class="word" style="animation-delay:0.17s">requirements</span></span>
                    <span class="line"><span class="word" style="animation-delay:0.29s">into working software.</span></span>
                </h1>

                <p class="hero-desc">Fourth-year BSIT-MWA student. I've built disaster-reporting systems in PHP, campus apps in .NET MAUI, and I read error messages all the way to the end. Looking for an internship where I can be useful fast.</p>

                <div class="hero-actions">
                    <a href="#projects" class="btn-primary">View selected work <span aria-hidden="true">→</span></a>
                    <a href="./resume.html" class="btn-secondary" target="_blank" rel="noreferrer">View resume <span aria-hidden="true">↗</span></a>
                    <a href="#contact" class="hero-text-link">Get in touch</a>
                </div>

                <a href="#about" class="hero-scroll-oval" aria-label="Scroll to about section">
                    <svg viewBox="0 0 140 60" aria-hidden="true"><ellipse cx="70" cy="30" rx="64" ry="24" transform="rotate(-4 70 30)" /></svg>
                    <span>SCROLL</span>
                </a>
            </div>

            <div class="hero-ruler hero-ruler-right" aria-hidden="true">
                <span class="ruler-label">MAUI &amp; NET</span>
                <div class="ruler-ticks"><span>18</span><span>06</span><span>02</span><span class="active">00</span><span>-06</span><span>-18</span></div>
            </div>
        </div>

        <div class="hero-hud-bar" aria-hidden="true">
            <span>STATUS: OPEN TO INTERNSHIPS</span>
            <span>REC <i class="rec-dot"></i></span>
        </div>

        <div class="hero-marquee" aria-hidden="true">
            <div class="hero-marquee-track">${tickerRow}${tickerRow}</div>
        </div>

        <div class="hero-proof" aria-label="Portfolio highlights">
            <div><strong>7 builds shipped</strong><span>Android apps · MAUI · web systems</span></div>
            <div><strong>Debug-first mindset</strong><span>Blazor builds, Laravel configs, RAM budgets</span></div>
            <div><strong>Hardware &amp; networking</strong><span>Systems from rack to browser</span></div>
            <div><strong>Graduating 2026</strong><span>Open to internships and freelance</span></div>
        </div>
    </section>`;
}

export function renderAbout() {
    return `<section id="about">
        <div class="reveal"><h2 class="section-title">I like problems<br>with edges.</h2></div>
        <div class="about-grid">
            <div class="about-image-wrapper reveal"><div class="about-image"><img class="about-image-photo" src="./asset/img/jhiro-portrait.webp" alt="Portrait of Jhiro Ramir M. Tool" onerror="this.onerror=null;this.src='./asset/img/jhiro-portrait-fb.webp'"><div class="photo-tint" aria-hidden="true"></div></div><div class="about-image-decoration"></div><div class="about-float-card years"><div class="number">4th</div><div class="label">Year BSIT-MWA</div></div></div>
            <div class="about-content reveal reveal-delay-2">
                <h3>I read the error message<br>all the way to the end.</h3>
                <p>Fourth-year BSIT-MWA student, expected to graduate in 2026. Most of my growth came from things breaking: Blazor builds that fail for three stacked reasons, Laravel configs that disagree with the docs, MAUI layouts that behave differently per platform. I got good at debugging because I couldn't afford not to.</p>
                <p><strong>Major:</strong> Mobile and Web Application development — the coursework behind the PHP systems, MAUI apps, and database work on this page. <strong>Currently learning:</strong> Blazor Web Apps and deeper MAUI platform work.</p>
                <p><strong>Also good at:</strong> Computer networking and computer hardware — building and troubleshooting systems from the rack to the browser.</p>
                <div class="about-hobbies"><div class="about-hobby"><span class="about-hobby-icon">📖</span><div><strong>Reading manhwa</strong><span>Comfort reading between builds</span></div></div><div class="about-hobby"><span class="about-hobby-icon">🎧</span><div><strong>Music production</strong><span>Good audio balance, careful mixes</span></div></div><div class="about-hobby"><span class="about-hobby-icon">🧘</span><div><strong>Meditation</strong><span>Mindfulness for high-pressure days</span></div></div><div class="about-hobby"><span class="about-hobby-icon">🐕</span><div><strong>Nature walks</strong><span>Long walks with my dog</span></div></div></div>
                <div class="about-stats"><div class="stat-item"><div class="stat-number">20+</div><div class="stat-label">Manhwa series read</div></div><div class="stat-item"><div class="stat-number">3</div><div class="stat-label">Platforms targeted</div></div><div class="stat-item"><div class="stat-number">0</div><div class="stat-label">Skipped error logs</div></div></div>
            </div>
        </div>
    </section>`;
}

export function renderSkills() {
    return `<section id="skills">
        <div class="reveal"><h2 class="section-title">The stack,<br>honestly.</h2><p class="section-subtitle">Not a wall of logos I touched once. These are tools I can defend in a code review.</p></div>
        <div class="skills-marquee-wrapper"><div class="skills-track">${renderSkillChips(skills)}</div><div class="skills-track">${renderSkillChips(secondarySkills)}</div></div>
        <div class="expertise-grid">${expertise.map((item, index) => `<div class="expertise-card reveal${index ? ` reveal-delay-${index}` : ''}"><div class="expertise-icon">${escapeHTML(item.icon)}</div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p><div class="tech-stack">${renderTechTags(item.technologies)}</div></div>`).join('')}</div>
    </section>`;
}

export function renderProjects() {
    return `<section id="projects">
        <div class="reveal"><h2 class="section-title">Things I've built,<br>and why.</h2><p class="section-subtitle">Five projects. What each one is for, and what I actually did on it.</p></div>
        <div class="projects-grid">${projects.map((project, index) => `<article class="project-card${index === 0 ? ' large' : ''} reveal${index ? ` reveal-delay-${index === 1 || index === 3 ? 1 : 2}` : ''}"><div class="project-thumbnail"><div class="project-thumbnail-inner" style="background: ${project.background};"><span aria-hidden="true">${escapeHTML(project.icon)}</span></div><div class="project-overlay"><div class="project-category">${escapeHTML(project.category)}</div><div class="project-info"><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p><div class="project-ownership">${escapeHTML(project.ownership)}</div>${project.highlights ? `<ul class="project-highlights">${project.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join('')}</ul>` : ''}<div class="project-tags">${project.tags.map((tag) => `<span class="project-tag">${escapeHTML(tag)}</span>`).join('')}</div>${project.url ? `<a class="project-link" href="${escapeHTML(project.url)}" target="_blank" rel="noreferrer">View repository <span aria-hidden="true">↗</span></a>` : ''}</div></div><div class="project-arrow" aria-hidden="true">↗</div></div></article>`).join('')}</div>
    </section>`;
}

export function renderResume() {
    return `<section id="resume">
        <div class="resume-layout">
            <div class="resume-intro reveal"><h2 class="section-title">The one-pager.</h2><p class="section-subtitle">Print-ready. No fluff — same as the code.</p><div class="resume-actions"><a href="./resume.html" class="btn-primary" target="_blank" rel="noreferrer">View resume <span aria-hidden="true">↗</span></a><a href="./resume.html" class="btn-secondary" download="Jhiro-Ramir-M-Tool-Resume.html">Download resume <span aria-hidden="true">↓</span></a></div><p class="resume-note">No tracking or form submission — the resume is a local file you can print or save as PDF.</p><div class="resume-conversation"><span class="resume-label">Good conversation starters</span><ul>${resume.conversation.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}</ul></div></div>
            <article class="resume-card reveal reveal-delay-2"><div class="resume-card-header"><div><div class="resume-kicker">${escapeHTML(resume.title)}</div><h3>${site.name}</h3></div><img class="resume-mark-photo" src="./asset/img/jhiro-portrait.webp" alt="Portrait of Jhiro Ramir M. Tool" onerror="this.onerror=null;this.src='./asset/img/jhiro-portrait-fb.webp'"></div><p class="resume-summary">${escapeHTML(resume.summary)}</p><div class="resume-card-grid"><div><span class="resume-label">Education</span><strong>${escapeHTML(resume.education)}</strong></div><div><span class="resume-label">Availability</span><strong>${escapeHTML(resume.location)}</strong></div></div><div class="resume-columns"><div><span class="resume-label">Focus areas</span><ul class="resume-list">${resume.focus.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}</ul></div><div><span class="resume-label">Core tools</span><div class="resume-mini-tags">${resume.tools.map((item) => `<span>${escapeHTML(item)}</span>`).join('')}</div></div></div></article>
        </div>
        <div class="resume-projects reveal"><div class="resume-project-list">${resume.projects.map((project) => `<div class="resume-project"><div><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p></div><span>${escapeHTML(project.tools)}</span></div>`).join('')}</div></div>
    </section>`;
}

export function renderApps() {
    return `<section id="apps">
        <div class="reveal"><h2 class="section-title">Apps I've<br>shipped.</h2><p class="section-subtitle">Real Android apps you can install today, plus the side projects in progress. All open source on GitHub.</p></div>
        <div class="apps-grid">${apps.map((app, index) => `
            <article class="app-card${app.featured ? ' is-featured' : ''} reveal${index ? ` reveal-delay-${index}` : ''}">
                <div class="app-header">
                    <span class="app-icon">${escapeHTML(app.icon)}</span>
                    <span class="app-status" style="background: ${escapeHTML(app.statusColor)}20; color: ${escapeHTML(app.statusColor)}; border: 1px solid ${escapeHTML(app.statusColor)}40;">${escapeHTML(app.status)}${app.version ? ` · ${escapeHTML(app.version)}` : ''}</span>
                </div>
                <h3 class="app-title">${escapeHTML(app.title)}</h3>
                <p class="app-desc">${escapeHTML(app.description)}</p>
                <div class="app-progress">
                    <div class="app-progress-bar"><div class="app-progress-fill" style="width: ${app.progress}%; background: ${escapeHTML(app.statusColor)};"></div></div>
                    <span class="app-progress-label">${app.progress}% complete</span>
                </div>
                <div class="app-tags">${app.tags.map((tag) => `<span class="app-tag">${escapeHTML(tag)}</span>`).join('')}</div>
                <div class="app-actions">
                    ${app.url ? `<a class="app-link" href="${escapeHTML(app.url)}" target="_blank" rel="noreferrer">Source <span aria-hidden="true">↗</span></a>` : ''}
                    ${app.download ? `<a class="app-download" href="${escapeHTML(app.download)}" target="_blank" rel="noreferrer">Download APK <span aria-hidden="true">↓</span></a>` : ''}
                    ${!app.url ? '<span class="app-link disabled">Coming soon</span>' : ''}
                </div>
            </article>
        `).join('')}</div>
        <div class="apps-foot reveal"><a href="${site.github}" class="btn-secondary" target="_blank" rel="noreferrer">See all works on GitHub <span aria-hidden="true">↗</span></a></div>
    </section>`;
}

export function renderValues() {
    return `<section id="testimonials">
        <div class="reveal"><h2 class="section-title">Habits I<br>actually keep.</h2><p class="section-subtitle">Not slogans. The routines that survived contact with real deadlines.</p></div></div>
        <div class="testimonials-track">${values.map((value, index) => `<div class="testimonial-card reveal${index ? ` reveal-delay-${index}` : ''}"><div class="testimonial-quote">“${escapeHTML(value.quote)}”</div><div class="testimonial-author"><div class="testimonial-avatar">${escapeHTML(value.number)}</div><div><div class="testimonial-name">${escapeHTML(value.title)}</div><div class="testimonial-role">${escapeHTML(value.description)}</div></div></div></div>`).join('')}</div>
    </section>`;
}

export function renderContact() {
    return `<section id="contact">
        <div class="contact-container"><div class="contact-info reveal"><h2>Tell me what<br>needs building.</h2><p>Internship, freelance, or a project that's stuck. Send the messy version of the brief — I'm good at finding the shape of it.</p><div class="contact-links"><a href="mailto:${site.email}" class="contact-link"><div class="icon" aria-hidden="true">@</div><span class="text">${site.email}</span><span class="arrow" aria-hidden="true">→</span></a><div class="contact-link"><div class="icon" aria-hidden="true">ED</div><span class="text">${site.degree}</span></div><a href="${site.github}" class="contact-link" target="_blank" rel="noreferrer"><div class="icon" aria-hidden="true">GH</div><span class="text">${site.githubLabel}</span><span class="arrow" aria-hidden="true">↗</span></a></div></div>
        <form class="contact-form reveal reveal-delay-2"><div class="form-row"><div class="form-group"><input type="text" name="name" placeholder="Your name" aria-label="Your name" autocomplete="name" required></div><div class="form-group"><input type="email" name="email" placeholder="Your email" aria-label="Your email" autocomplete="email" required></div></div><div class="form-group"><input type="text" name="subject" placeholder="Subject" aria-label="Subject"></div><div class="form-group"><textarea name="message" placeholder="Tell me about your project or opportunity..." aria-label="Project details" required></textarea></div><label class="privacy-consent"><input type="checkbox" name="consent" required><span>I understand this will open my email app and won't submit my details to a server.</span></label><button type="submit" class="btn-primary" style="width: fit-content;">Open email draft <span aria-hidden="true">→</span></button><p class="form-status" id="form-status" role="status" aria-live="polite">This opens your email app with the message filled in.</p><p class="privacy-note"><span aria-hidden="true">i</span><span><strong>Privacy first.</strong> Nothing is sent to a server or stored by this site.</span></p></form></div>
    </section>`;
}

export function renderFooter() {
    return `<footer><div class="footer-left">© 2026 ${site.name}. Hand-coded HTML, CSS, and JS — no frameworks, no tracking.</div><div class="footer-socials"><a href="${site.github}" class="social-link" aria-label="GitHub" target="_blank" rel="noreferrer">GH</a><a href="mailto:${site.email}" class="social-link" aria-label="Email">@</a></div></footer>`;
}

export function renderApp() {
    return `<a class="skip-link" href="#main-content">Skip to content</a>${renderNavigation()}<main id="main-content">${renderHero()}${renderAbout()}${renderSkills()}${renderProjects()}${renderApps()}${renderResume()}${renderValues()}${renderContact()}</main>${renderFooter()}`;
}
