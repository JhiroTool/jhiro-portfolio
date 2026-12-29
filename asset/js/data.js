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
    summary: 'Fourth-year BSIT-MWA student. Shipped a full e-commerce build, real-time alerting, and personal tools people actually use. Strongest skill: debugging end-to-end without giving up at the first stack trace.',
    education: 'BSIT-MWA · 4th Year · Expected graduation 2026',
    major: 'Mobile and Web Application development',
    learning: ['Blazor Web Apps — components, state, build debugging', 'MAUI layouts & event handling across platforms'],
    focus: ['Web application development', 'Cross-platform application development', 'UI, debugging, and delivery'],
    strengths: ['Problem solving', 'Methodical debugging', 'User-focused interfaces', 'Clear collaboration'],
    tools: ['PHP', 'Laravel', 'JavaScript', 'MySQL', 'C#', '.NET MAUI', 'Git'],
    hardwareSkills: ['Computer hardware', 'Computer networking', 'Network troubleshooting'],
    networkingSkill: 'Computer networking',
    hobbies: ['Reading manhwa', 'Music production', 'Meditation', 'Live nature walks with my dog'],
    conversation: ['The Blazor build error that took two days (and what it taught me)', 'Why I budget RAM like money', 'What disaster-response work taught me about edge cases'],
    projects: [
        { title: 'Flower Shop', description: 'Full e-commerce flow — catalog, cart, orders, admin.', tools: 'PHP · MySQL · E-commerce' },
        { title: 'Rapid-Alert', description: 'Real-time emergency alerting with faster triage and clearer status.', tools: 'PHP · JavaScript · Notifications' },
        { title: 'Expense Tracker', description: 'Personal finance tracking built for real student budgets.', tools: 'JavaScript · PHP · MySQL' }
    ]
};

export const skills = [
    { icon: '01', label: 'PHP' },
    { icon: '02', label: 'Laravel' },
    { icon: '03', label: 'JavaScript' },
    { icon: '04', label: 'MySQL' },
    { icon: '05', label: 'C#' },
    { icon: '06', label: '.NET MAUI' },
    { icon: '07', label: 'HTML/CSS' },
    { icon: '08', label: 'Git' }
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
        title: 'MAUI apps',
        description: 'Cross-platform UI that respects platform quirks instead of pretending they don\'t exist. Layouts, event handling, local data.',
        technologies: ['C#', '.NET MAUI', 'SQLite']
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

export const apps = [
    {
        icon: '📱',
        title: 'Rapid-Alert Mobile',
        description: 'Cross-platform mobile app for real-time emergency alerts built with .NET MAUI. Native push notifications, offline-first design, and location-based triage.',
        status: 'In development',
        statusColor: '#f97316',
        tags: ['C#', '.NET MAUI', 'SQLite', 'Push Notifications'],
        progress: 75,
        url: null
    },
    {
        icon: '🌐',
        title: 'Portfolio 2.0',
        description: 'This portfolio — rebuilt from scratch with a fresh design system, smoother interactions, and better performance. You\'re looking at it.',
        status: 'Live',
        statusColor: '#0ea5e9',
        tags: ['HTML/CSS', 'JavaScript', 'ES Modules'],
        progress: 100,
        url: 'https://github.com/JhiroTool/portfolio'
    },
    {
        icon: '💰',
        title: 'Expense Tracker Pro',
        description: 'An upgraded version of the original Expense Tracker with budget forecasting, category analytics, and dark mode. Built for students who want honest numbers.',
        status: 'In development',
        statusColor: '#f97316',
        tags: ['JavaScript', 'PHP', 'MySQL', 'Chart.js'],
        progress: 45,
        url: null
    },
    {
        icon: '🤖',
        title: 'AI Study Buddy',
        description: 'A conversational study assistant that helps with debugging, code review, and concept explanations. Built to learn how AI chat UX actually works.',
        status: 'Coming soon',
        statusColor: '#9ca3af',
        tags: ['JavaScript', 'APIs', 'AI'],
        progress: 15,
        url: 'https://github.com/JhiroTool/ChatBot'
    }
];

export const values = [
    { number: '01', title: 'Reproduce it first', quote: 'If I can\'t reproduce it, I don\'t understand it yet.', description: 'No fixes by vibes or stack-overflow roulette' },
    { number: '02', title: 'Ship small, ship real', quote: 'A working ugly thing beats a beautiful plan.', description: 'Then iterate with actual feedback' },
    { number: '03', title: 'Write it down', quote: 'The docs I leave are for the next me.', description: 'Comments, commit messages, runbooks' },
    { number: '04', title: 'A smooth sea never made a skilled sailor', quote: 'A smooth sea never made a skilled sailor.', description: 'Hard work, calm days, and steady practice add up — so I keep showing up.' }
];
