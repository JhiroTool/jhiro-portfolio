import { site } from './data.js';

export function initInteractions() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

    // ──── Active nav link highlighting ────
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = navLinks?.querySelectorAll('a[href^="#"]');
    if (sections.length && navAnchors?.length) {
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                let currentId = '';
                sections.forEach((section) => {
                    if (section.getBoundingClientRect().top <= 120) currentId = section.id;
                });
                navAnchors.forEach((anchor) => {
                    anchor.classList.toggle('is-active', anchor.getAttribute('href') === `#${currentId}`);
                });
                ticking = false;
            });
        }, { passive: true });
    }

    // ──── Scroll reveal ────
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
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

    // ──── Smooth anchor scrolling ────
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        });
    });

    // ──── Whole-card click for linked projects and apps ────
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
