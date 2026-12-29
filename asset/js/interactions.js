import { site } from './data.js';

export function initInteractions() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 800px)').matches;
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.getElementById('primary-links');

    navToggle?.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks?.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('is-open');
            navToggle?.setAttribute('aria-expanded', 'false');
        });
    });

    // ──── Scroll progress bar ────
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.prepend(progressBar);

    // ──── Nav hide/show + active link highlighting + progress ────
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = navLinks?.querySelectorAll('a[href^="#"]');
    let lastScroll = 0;

    // ──── Nav hide/show + active link highlighting + progress (rAF-throttled) ────
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
            progressBar.style.width = `${progress}%`;

            document.getElementById('navbar')?.classList.toggle('hidden', scrollY > lastScroll && scrollY > 100);
            lastScroll = scrollY;

            // Active nav link
            let currentId = '';
            sections.forEach((section) => {
                if (section.getBoundingClientRect().top <= 120) currentId = section.id;
            });
            navAnchors?.forEach((a) => {
                a.classList.toggle('is-active', a.getAttribute('href') === `#${currentId}`);
            });
            ticking = false;
        });
    }, { passive: true });

    // ──── Scroll reveal ────
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealElements.forEach((element) => revealObserver.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add('visible'));
    }

    // ──── Counter animation ────
    const counters = document.querySelectorAll('[data-count]');
    if ('IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const target = Number(entry.target.getAttribute('data-count'));
                if (prefersReducedMotion) {
                    entry.target.textContent = `${target}+`;
                    counterObserver.unobserve(entry.target);
                    return;
                }
                let current = 0;
                const timer = window.setInterval(() => {
                    current += Math.max(1, Math.ceil(target / 12));
                    if (current >= target) {
                        entry.target.textContent = `${target}+`;
                        window.clearInterval(timer);
                    } else {
                        entry.target.textContent = `${current}+`;
                    }
                }, 55);
                counterObserver.unobserve(entry.target);
            });
        }, { threshold: 0.5 });
        counters.forEach((counter) => counterObserver.observe(counter));
    } else {
        counters.forEach((counter) => { counter.textContent = `${counter.dataset.count}+`; });
    }

    // ──── Smooth anchor scrolling ────
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        });
    });

    // ──── Custom cursor (desktop only) ────
    if (!prefersReducedMotion && !isMobile && window.matchMedia('(hover: hover)').matches) {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        const cursorDot = document.createElement('div');
        cursorDot.className = 'custom-cursor-dot';
        document.body.appendChild(cursor);
        document.body.appendChild(cursorDot);

        let mx = 0, my = 0, cx = 0, cy = 0;

        document.addEventListener('mousemove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            cursorDot.style.left = `${mx}px`;
            cursorDot.style.top = `${my}px`;
        });

        (function animateCursor() {
            cx += (mx - cx) * 0.12;
            cy += (my - cy) * 0.12;
            cursor.style.left = `${cx}px`;
            cursor.style.top = `${cy}px`;
            requestAnimationFrame(animateCursor);
        })();

        const interactiveEls = 'a, button, .skill-chip, .expertise-card, .project-card, .app-card, input, textarea, .social-link';
        document.querySelectorAll(interactiveEls).forEach((el) => {
            el.addEventListener('mouseenter', () => cursor.classList.add('is-active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
        });
    }

    // ──── Tilt on expertise & project cards (desktop) — rect cached on enter, not re-read per move ────
    if (!prefersReducedMotion && !isMobile && window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.expertise-card, .project-card, .app-card').forEach((card) => {
            let rect = null;
            card.addEventListener('mouseenter', () => { rect = card.getBoundingClientRect(); });
            card.addEventListener('mousemove', (e) => {
                if (!rect) rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(800px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-4px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                rect = null;
            });
        });
    }

    // ──── Magnetic effect on nav links & buttons (desktop) — same cached-rect pattern ────
    if (!prefersReducedMotion && !isMobile && window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.nav-links a, .btn-primary, .btn-secondary').forEach((el) => {
            let rect = null;
            el.addEventListener('mouseenter', () => { rect = el.getBoundingClientRect(); });
            el.addEventListener('mousemove', (e) => {
                if (!rect) rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
                rect = null;
            });
        });
    }

    // ──── Whole-card click for linked projects ────
    document.querySelectorAll('.project-card, .app-card').forEach((card) => {
        const link = card.querySelector('a.project-link[href], a.app-link[href]');
        if (!link) return;
        card.classList.add('is-clickable');
        card.addEventListener('click', (event) => {
            if (event.target.closest('a')) return;
            window.open(link.href, '_blank', 'noopener');
        });
    });

    // ──── Contact form ────
    document.querySelector('.contact-form')?.addEventListener('submit', async (event) => {
        event.preventDefault();
        const form = event.target;
        const data = new FormData(form);
        const name = data.get('name');
        const email = data.get('email');
        const subject = data.get('subject') || 'Portfolio inquiry';
        const message = data.get('message');
        const body = `Hi ${site.name.split(' ')[0]},\n\n${message}\n\nName: ${name}\nEmail: ${email}`;
        const status = document.getElementById('form-status');

        try {
            if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(body);
            status.textContent = 'Draft copied locally. Opening your email app...';
        } catch {
            status.textContent = 'Opening your email app...';
        }

        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
}
