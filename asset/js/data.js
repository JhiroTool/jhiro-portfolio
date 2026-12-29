export const site = {
    name: 'Jhiro Ramir M. Tool',
    shortName: 'JRT.',
    email: 'tooljm@students.nu-lipa.edu.ph',
    github: 'https://github.com/JhiroTool',
    githubLabel: 'github.com/JhiroTool',
    degree: 'BSIT-MWA · 4th Year'
};

export const resume = {
    title: 'Full-Stack Developer',
    location: 'Open to internships, freelance work, and collaboration',
    summary: 'Fourth-year BSIT-MWA student. Shipped a full e-commerce build, two open-source Android apps, real-time alerting, and personal tools people actually use. Strongest skill: debugging end-to-end without giving up at the first stack trace.',
    education: 'BSIT-MWA · 4th Year · Expected graduation 2026',
    major: 'Mobile and Web Application development',
    learning: ['Blazor Web Apps — components, state, build debugging', 'MAUI layouts & event handling across platforms'],
    focus: ['Web application development', 'Cross-platform application development', 'UI, debugging, and delivery'],
    strengths: ['Problem solving', 'Methodical debugging', 'User-focused interfaces', 'Clear collaboration'],
    tools: ['PHP', 'Laravel', 'JavaScript', 'TypeScript', 'MySQL', 'C#', '.NET MAUI', 'React Native', 'Kotlin', 'Git'],
    hardwareSkills: ['Computer hardware', 'Computer networking', 'Network troubleshooting'],
    networkingSkill: 'Computer networking',
    hobbies: ['Reading manhwa', 'Music production', 'Meditation', 'Live nature walks with my dog'],
    conversation: ['The Blazor build error that took two days (and what it taught me)', 'Why I budget RAM like money', 'What disaster-response work taught me about edge cases'],
    projects: [
        { title: 'Microverse', description: 'Offline-first Android sandbox for growing miniature ecosystems — deterministic terrain, weather, seasons and wildlife.', tools: 'React Native · TypeScript · SQLite' },
        { title: 'NotifVault', description: 'Private Android notification vault — saves, folds and searches every notification on the device.', tools: 'React Native · TypeScript · Kotlin' },
        { title: 'Flower Shop', description: 'Full e-commerce flow — catalog, cart, orders, admin.', tools: 'PHP · MySQL · E-commerce' },
        { title: 'Rapid-Alert', description: 'Real-time emergency alerting with faster triage and clearer status.', tools: 'PHP · JavaScript · Notifications' },
        { title: 'Expense Tracker', description: 'Personal finance tracking built for real student budgets.', tools: 'JavaScript · PHP · MySQL' }
    ]
};

export const skills = [
    { icon: '01', label: 'PHP' },
    { icon: '02', label: 'Laravel' },
    { icon: '03', label: 'JavaScript' },
    { icon: '04', label: 'TypeScript' },
    { icon: '05', label: 'React Native' },
    { icon: '06', label: 'Kotlin' },
    { icon: '07', label: 'MySQL' },
    { icon: '08', label: 'C#' },
    { icon: '09', label: '.NET MAUI' },
    { icon: '10', label: 'HTML/CSS' },
    { icon: '11', label: 'Git' }
];

export const secondarySkills = [
    { icon: '09', label: 'REST APIs' },
    { icon: '10', label: 'Authentication' },
    { icon: '11', label: 'CRUD workflows' },
    { icon: '12', label: 'Responsive UI' },
    { icon: '13', label: 'Debugging' },
    { icon: '14', label: 'Database design' }
];

export const expertise = [
    {
        icon: '01',
        title: 'Web systems',
        description: 'Laravel apps with auth, role-based access, and reporting. Built one for disaster response — the requirements were messy and that was the point.',
        technologies: ['PHP', 'Laravel', 'MySQL']
    },
    {
        icon: '02',
        title: 'Mobile apps',
        description: 'Cross-platform UI that respects platform quirks instead of pretending they don\'t exist. Built Android apps with .NET MAUI, React Native and Kotlin, backed by local SQLite.',
        technologies: ['C#', '.NET MAUI', 'TypeScript', 'React Native', 'Kotlin']
    },
    {
        icon: '03',
        title: 'Debugging & hardware',
        description: 'Blazor build failures, Laravel config mismatches, and RAM budgeting on cheap hardware. If it breaks, I want to know exactly why.',
        technologies: ['Blazor', 'Debugging', 'Git']
    },
    {
        icon: '04',
        title: 'Networking',
        description: 'Wired and wireless networks, device configuration, and routing — keeping systems connected from the rack to the browser.',
        technologies: ['Computer networking', 'Network troubleshooting', 'Hardware']
    }
];

export const projects = [
    {
        icon: '01',
        category: 'E-commerce',
        title: 'Flower Shop',
        description: 'A complete shop flow: catalog, cart, orders, and the admin side that keeps it running. My newest build — where everything I learned about PHP finally clicked into place.',
        ownership: 'Full-stack build · product catalog · order workflow',
        tags: ['PHP', 'MySQL', 'E-commerce'],
        highlights: ['Product catalog with categories, cart logic, and order lifecycle', 'Admin-side order management and stock handling'],
        url: 'https://github.com/JhiroTool/flower-shop',
        background: 'linear-gradient(135deg, #7f2e4a, #b95c7a 55%, #d99aa8)'
    },
    {
        icon: '02',
        category: 'Civic technology',
        title: 'Rapid-Alert',
        description: 'Real-time emergency alerting — the next iteration of my disaster-response work. Faster triage, clearer status, fewer clicks between a report and people being warned.',
        ownership: 'System design · real-time notifications · admin workflows',
        tags: ['PHP', 'JavaScript', 'Notifications'],
        highlights: ['Alert status pipeline: report → triage → broadcast', 'Notification flow designed for time-critical use'],
        url: null,
        background: 'linear-gradient(135deg, #184f44, #1e6b5b 58%, #5c8b71)'
    },
    {
        icon: '03',
        category: 'Personal tool',
        title: 'Expense Tracker',
        description: 'A personal finance tracker built for student-life budgets: categories, monthly views, and honest numbers. Built because I needed it, kept because it works.',
        ownership: 'App design · CRUD · data visualization',
        tags: ['JavaScript', 'PHP', 'MySQL'],
        highlights: ['Category budgets with monthly summaries', 'CRUD flows kept deliberately simple'],
        url: null,
        background: 'linear-gradient(135deg, #283d4b, #3e6670 55%, #80a49c)'
    },
    {
        icon: '04',
        category: 'Experiment',
        title: 'ChatBot',
        description: 'A conversational bot experiment — prompts, response handling, and the logic in between. Mostly built to understand how chat UX actually works.',
        ownership: 'Interaction logic · response handling · UI',
        tags: ['JavaScript', 'APIs', 'UI'],
        highlights: ['Prompt building and response-handling logic', 'Chat UX patterns: streaming feel, input states'],
        url: 'https://github.com/JhiroTool/ChatBot',
        background: 'linear-gradient(135deg, #3c304e, #754c69 55%, #c48372)'
    },
    {
        icon: '05',
        category: 'Client-style build',
        title: 'Resort ni Roca',
        description: 'Booking and information site for a local resort — rooms, rates, and an inquiry flow a real owner could actually use.',
        ownership: 'Front-end build · inquiry workflow · responsive UI',
        tags: ['PHP', 'HTML/CSS', 'Booking'],
        highlights: ['Room showcase with rates and inquiry form', 'Mobile-friendly flow for actual guests'],
        url: 'https://github.com/JhiroTool/Resort-ni-roca',
        background: 'linear-gradient(135deg, #274054, #4f7a8c 55%, #96b8a8)'
    }
];

// ── How to add a work ──────────────────────────────────────────────
// Projects: add an object to the `projects` array below.
// Apps: add an object to the `apps` array. Set `url` to the repo.
// Add `download` for an APK link, and `featured: true` to highlight it.

export const apps = [
    {
        icon: '🌍',
        title: 'Microverse',
        description: 'An offline-first Android app for growing miniature ecosystems. Shape terrain, plant vegetation, add animals, and watch a deterministic simulation respond to weather, seasons and your edits. Worlds live in a local SQLite database — no account, no backend.',
        status: 'Live',
        statusColor: '#34d399',
        version: 'v1.1.0',
        tags: ['TypeScript', 'React Native', 'Expo', 'SQLite', 'Skia'],
        progress: 100,
        featured: true,
        url: 'https://github.com/JhiroTool/microverse',
        download: 'https://github.com/JhiroTool/microverse/releases/download/v1.1.0/microverse-v1.1.0.apk'
    },
    {
        icon: '🔔',
        title: 'NotifVault',
        description: 'A private notification vault for Android. NotifVault keeps a local copy of every notification — app, icon, title, text and time — so clearing the shade does not lose it. Search, star and filter by app. Everything stays on the phone.',
        status: 'Live',
        statusColor: '#34d399',
        version: 'v1.1.0',
        tags: ['TypeScript', 'React Native', 'Kotlin', 'Room / SQLite', 'Android'],
        progress: 100,
        featured: true,
        url: 'https://github.com/JhiroTool/NotifVault',
        download: 'https://github.com/JhiroTool/NotifVault/releases/download/v1.1.0/NotifVault-v1.1.0.apk'
    },
    {
        icon: '🌐',
        title: 'Portfolio 2.0',
        description: 'This portfolio — rebuilt from scratch with a studio-dark design system, smooth interactions, and better performance. You\'re looking at it.',
        status: 'Live',
        statusColor: '#34d399',
        tags: ['HTML/CSS', 'JavaScript', 'ES Modules'],
        progress: 100,
        url: 'https://github.com/JhiroTool/jhiro-portfolio'
    },
    {
        icon: '📱',
        title: 'Rapid-Alert Mobile',
        description: 'Cross-platform mobile app for real-time emergency alerts built with .NET MAUI. Native push notifications, offline-first design, and location-based triage.',
        status: 'In development',
        statusColor: '#f59e0b',
        tags: ['C#', '.NET MAUI', 'SQLite', 'Push Notifications'],
        progress: 75,
        url: null
    }
];

export const values = [
    { number: '01', title: 'Reproduce it first', quote: 'If I can\'t reproduce it, I don\'t understand it yet.', description: 'No fixes by vibes or stack-overflow roulette' },
    { number: '02', title: 'Ship small, ship real', quote: 'A working ugly thing beats a beautiful plan.', description: 'Then iterate with actual feedback' },
    { number: '03', title: 'Write it down', quote: 'The docs I leave are for the next me.', description: 'Comments, commit messages, runbooks' },
    { number: '04', title: 'A smooth sea never made a skilled sailor', quote: 'A smooth sea never made a skilled sailor.', description: 'Hard work, calm days, and steady practice add up — so I keep showing up.' }
];
