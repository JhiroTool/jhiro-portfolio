import { apps, expertise, projects, resume, secondarySkills, site, skills } from './data.js';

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
            <li><a href="./games.html">Games</a></li>
            <li><a href="#contact" class="nav-cta">Let's talk</a></li>
        </ul>
    </nav>`;
}

export function renderHero() {
    return `<section id="hero">
        <div class="hero-badge"><span class="pulse"></span>Available for work · Full-Stack &amp; Mobile Developer</div>

        <h1 class="hero-title">
            <span class="line"><span class="word" style="animation-delay:0.05s">I turn unclear</span></span>
            <span class="line"><span class="word" style="animation-delay:0.17s">requirements</span></span>
            <span class="line"><span class="word" style="animation-delay:0.29s">into working software.</span></span>
        </h1>

        <p class="hero-desc">Full-stack and mobile developer. I ship web systems in PHP and Laravel, and Android apps in React Native, TypeScript and Kotlin. Recent work: Microverse and NotifVault — two open-source Android apps with released APKs.</p>

        <div class="hero-actions">
            <a href="#projects" class="btn-primary">View work <span aria-hidden="true">↓</span></a>
            <a href="./resume.html" class="btn-secondary" target="_blank" rel="noreferrer">View resume <span aria-hidden="true">↗</span></a>
            <a href="#contact" class="hero-text-link">Contact me</a>
        </div>

        <div class="hero-proof" aria-label="Work highlights">
            <div><strong>2 Android apps released</strong><span>Microverse · NotifVault · open source</span></div>
            <div><strong>5 web projects shipped</strong><span>PHP · Laravel · MySQL</span></div>
            <div><strong>TypeScript · Kotlin · C#</strong><span>React Native · .NET MAUI · SQLite</span></div>
            <div><strong>Ready for full-time roles</strong><span>Open to contract and freelance too</span></div>
        </div>
    </section>`;
}

export function renderAbout() {
    return `<section id="about">
        <div class="reveal"><h2 class="section-title">About me.</h2></div>
        <div class="about-grid">
            <div class="about-image-wrapper reveal"><div class="about-image"><img class="about-image-photo" src="./asset/img/jhiro-portrait.webp" alt="Portrait of Jhiro Ramir M. Tool" onerror="this.onerror=null;this.src='./asset/img/jhiro-portrait-fb.webp'"><div class="photo-tint" aria-hidden="true"></div></div><div class="about-image-decoration"></div><div class="about-float-card years"><div class="number">JRT</div><div class="label">Developer · Lipa, PH</div></div></div>
            <div class="about-content reveal reveal-delay-2">
                <h3>I build, ship, and<br>keep it working.</h3>
                <p>I'm Jhiro, a full-stack and mobile developer. I ship complete products, not mockups: two Android apps with public releases, a full e-commerce build, and real-time alerting systems. I read error messages all the way to the end, because working code is the only kind that counts.</p>
                <p><strong>Web:</strong> PHP, Laravel, JavaScript and MySQL — auth, roles, orders, admin panels and reporting. <strong>Mobile:</strong> React Native and TypeScript on Android, with Kotlin native modules and a local SQLite store.</p>
                <p><strong>Also strong in:</strong> debugging and testing, database design, computer networking and hardware. I finish what I start and document how it works.</p>
                <div class="about-points"><div><span class="about-point-icon">01</span><div><strong>Shipped products</strong><span>Microverse, NotifVault, Flower Shop, Rapid-Alert</span></div></div><div><span class="about-point-icon">02</span><div><strong>Full-stack &amp; mobile</strong><span>From SQLite to API to UI to release APK</span></div></div><div><span class="about-point-icon">03</span><div><strong>Ready to work</strong><span>BSIT-MWA, graduating 2026 · full-time, contract, freelance</span></div></div></div>
            </div>
        </div>
    </section>`;
}

export function renderSkills() {
    return `<section id="skills">
        <div class="reveal"><h2 class="section-title">Skills &amp; stack.</h2><p class="section-subtitle">Tools I use to ship real work.</p></div>
        <div class="skills-marquee-wrapper"><div class="skills-track">${renderSkillChips(skills)}</div><div class="skills-track">${renderSkillChips(secondarySkills)}</div></div>
        <div class="expertise-grid">${expertise.map((item, index) => `<div class="expertise-card reveal${index ? ` reveal-delay-${index}` : ''}"><div class="expertise-icon">${escapeHTML(item.icon)}</div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p><div class="tech-stack">${renderTechTags(item.technologies)}</div></div>`).join('')}</div>
    </section>`;
}

export function renderProjects() {
    return `<section id="projects">
        <div class="reveal"><h2 class="section-title">Selected work.</h2><p class="section-subtitle">Five projects. What each one is for, and what I did on it.</p></div>
        <div class="projects-grid">${projects.map((project, index) => `<article class="project-card${index === 0 ? ' large' : ''} reveal${index ? ` reveal-delay-${index === 1 || index === 3 ? 1 : 2}` : ''}"><div class="project-thumbnail"><div class="project-thumbnail-inner" style="background: ${project.background};"><span aria-hidden="true">${escapeHTML(project.icon)}</span></div><div class="project-overlay"><div class="project-category">${escapeHTML(project.category)}</div><div class="project-info"><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p><div class="project-ownership">${escapeHTML(project.ownership)}</div>${project.highlights ? `<ul class="project-highlights">${project.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join('')}</ul>` : ''}<div class="project-tags">${project.tags.map((tag) => `<span class="project-tag">${escapeHTML(tag)}</span>`).join('')}</div>${project.url ? `<a class="project-link" href="${escapeHTML(project.url)}" target="_blank" rel="noreferrer">View repository <span aria-hidden="true">↗</span></a>` : ''}</div></div><div class="project-arrow" aria-hidden="true">↗</div></div></article>`).join('')}</div>
    </section>`;
}

export function renderResume() {
    return `<section id="resume">
        <div class="resume-layout">
            <div class="resume-intro reveal"><h2 class="section-title">Resume.</h2><p class="section-subtitle">Print-ready. View it here, or download and save it as PDF.</p><div class="resume-actions"><a href="./resume.html" class="btn-primary" target="_blank" rel="noreferrer">View resume <span aria-hidden="true">↗</span></a><a href="./resume.html" class="btn-secondary" download="Jhiro-Ramir-M-Tool-Resume.html">Download resume <span aria-hidden="true">↓</span></a></div><p class="resume-note">The resume is a local file. Nothing is sent to a server.</p></div>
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
        `).join('')}
            <a class="app-card is-next reveal" href="${site.github}" target="_blank" rel="noreferrer">
                <div class="app-next-inner">
                    <span class="app-next-icon" aria-hidden="true">+</span>
                    <h3 class="app-title">Next app in the works</h3>
                    <p class="app-desc">New Android and web tools are on the way. Follow the build on GitHub.</p>
                    <span class="app-link">See all repos <span aria-hidden="true">↗</span></span>
                </div>
            </a>
        </div>
        <div class="apps-foot reveal"><a href="${site.github}" class="btn-secondary" target="_blank" rel="noreferrer">See all works on GitHub <span aria-hidden="true">↗</span></a></div>
    </section>`;
}

export function renderContact() {
    return `<section id="contact">
        <div class="contact-container"><div class="contact-info reveal"><h2>Tell me what<br>needs building.</h2><p>Full-time role, contract, or freelance work — or a project that's stuck. Send the messy version of the brief. I'm ready to start.</p><div class="contact-links"><a href="mailto:${site.email}" class="contact-link"><div class="icon" aria-hidden="true">@</div><span class="text">${site.email}</span><span class="arrow" aria-hidden="true">→</span></a><div class="contact-link"><div class="icon" aria-hidden="true">ED</div><span class="text">${site.degree}</span></div><a href="${site.github}" class="contact-link" target="_blank" rel="noreferrer"><div class="icon" aria-hidden="true">GH</div><span class="text">${site.githubLabel}</span><span class="arrow" aria-hidden="true">↗</span></a></div></div>
        <form class="contact-form reveal reveal-delay-2"><div class="form-row"><div class="form-group"><input type="text" name="name" placeholder="Your name" aria-label="Your name" autocomplete="name" required></div><div class="form-group"><input type="email" name="email" placeholder="Your email" aria-label="Your email" autocomplete="email" required></div></div><div class="form-group"><input type="text" name="subject" placeholder="Subject" aria-label="Subject"></div><div class="form-group"><textarea name="message" placeholder="Tell me about your project or opportunity..." aria-label="Project details" required></textarea></div><label class="privacy-consent"><input type="checkbox" name="consent" required><span>I understand this will open my email app and won't submit my details to a server.</span></label><button type="submit" class="btn-primary" style="width: fit-content;">Open email draft <span aria-hidden="true">→</span></button><p class="form-status" id="form-status" role="status" aria-live="polite">This opens your email app with the message filled in.</p><p class="privacy-note"><span aria-hidden="true">i</span><span><strong>Privacy first.</strong> Nothing is sent to a server or stored by this site.</span></p></form></div>
    </section>`;
}

export function renderFooter() {
    return `<footer><div class="footer-left">© 2026 ${site.name}. Full-Stack &amp; Mobile Developer.</div><div class="footer-socials"><a href="${site.github}" class="social-link" aria-label="GitHub" target="_blank" rel="noreferrer">GitHub</a><a href="mailto:${site.email}" class="social-link" aria-label="Email">Email</a></div></footer>`;
}

export function renderApp() {
    return `<a class="skip-link" href="#main-content">Skip to content</a>${renderNavigation()}<main id="main-content">${renderHero()}${renderAbout()}${renderSkills()}${renderProjects()}${renderApps()}${renderResume()}${renderContact()}</main>${renderFooter()}`;
}
