export const site = {
    name: 'Jhiro Ramir M. Tool',
    shortName: 'JRT.',
    email: 'tooljm@students.nu-lipa.edu.ph',
    github: 'https://github.com/JhiroTool',
    githubLabel: 'github.com/JhiroTool',
    degree: 'BSIT-MWA · Graduating 2026'
};

export const resume = {
    title: 'Full-Stack Developer',
    location: 'Available for full-time roles, contract work, and freelance',
    summary: 'Full-stack and mobile developer. Shipped two open-source Android apps with public APK releases, a full e-commerce build, and real-time alerting systems. Strongest skill: debugging end-to-end without giving up at the first stack trace.',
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
    { icon: '08', label: 'SQLite' },
    { icon: '09', label: 'C#' },
    { icon: '10', label: '.NET MAUI' },
    { icon: '11', label: 'HTML/CSS' },
    { icon: '12', label: 'Git' }
];

export const secondarySkills = [
    { icon: '13', label: 'Android' },
    { icon: '14', label: 'Expo' },
    { icon: '15', label: 'Room' },
    { icon: '16', label: 'Skia' },
    { icon: '17', label: 'REST APIs' },
    { icon: '18', label: 'Vitest' },
    { icon: '19', label: 'Debugging' },
    { icon: '20', label: 'Database design' }
];

export const expertise = [
    {
        icon: '01',
        title: 'Web systems',
        description: 'Shipped full-stack PHP and Laravel builds: auth, role-based access, orders, admin panels and reporting. Used in Flower Shop, Rapid-Alert and Resort ni Roca.',
        technologies: ['PHP', 'Laravel', 'JavaScript', 'MySQL']
    },
    {
        icon: '02',
        title: 'Android apps',
        description: 'Built and released two open-source Android apps: Microverse and NotifVault. React Native and TypeScript on top, Kotlin services and a local SQLite store underneath.',
        technologies: ['TypeScript', 'React Native', 'Kotlin', 'Android', 'SQLite']
    },
    {
        icon: '03',
        title: 'Data & storage',
        description: 'Designed relational schemas, migrations and CRUD flows for both web and mobile: Room/SQLite on the phone, MySQL on the server, with search, filtering and local backups.',
        technologies: ['MySQL', 'SQLite', 'Room', 'Database design']
    },
    {
        icon: '04',
        title: 'Debugging & testing',
        description: 'Reproduce first, fix second. I read stack traces to the end, write unit and integration tests, and keep builds working across Blazor, Laravel and Android.',
        technologies: ['Debugging', 'Vitest', 'Git', 'Blazor']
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
        icon: 'MV',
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
        icon: 'NV',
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
        icon: 'PF',
        title: 'Portfolio 2.0',
        description: 'This portfolio — rebuilt from scratch with a studio-dark design system, smooth interactions, and better performance. You\'re looking at it.',
        status: 'Live',
        statusColor: '#34d399',
        tags: ['HTML/CSS', 'JavaScript', 'ES Modules'],
        progress: 100,
        url: 'https://github.com/JhiroTool/jhiro-portfolio'
    }
];

export const values = [
    { number: '01', title: 'Reproduce it first', quote: 'If I can\'t reproduce it, I don\'t understand it yet.', description: 'No fixes by vibes or stack-overflow roulette' },
    { number: '02', title: 'Ship small, ship real', quote: 'A working ugly thing beats a beautiful plan.', description: 'Then iterate with actual feedback' },
    { number: '03', title: 'Write it down', quote: 'The docs I leave are for the next me.', description: 'Comments, commit messages, runbooks' },
    { number: '04', title: 'A smooth sea never made a skilled sailor', quote: 'A smooth sea never made a skilled sailor.', description: 'Hard work, calm days, and steady practice add up — so I keep showing up.' }
];
