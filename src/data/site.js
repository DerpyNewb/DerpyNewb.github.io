export const PERSON = {
  name: 'Yohann Mar Gayao',
  tagline: 'Data, automation and QA tools, and videos made with code.',
  roleLine: 'Open to AI engineering, AI automation, game and XR development, AI video, data analysis and QA roles, working remotely from Baguio City, Philippines.',
  email: 'yohanng500@gmail.com',
  github: 'https://github.com/DerpyNewb',
  githubLabel: 'github.com/DerpyNewb',
  resumeHref: '#resumes',
  updated: 'Updated 3 December 2026.'
};

export const NAV = [
  { label: 'Work', href: '#start' },
  { label: 'Resumes', href: '#resumes' },
  { label: 'Tools', href: '#tools' },
  { label: 'AI video ads', href: '#video' },
  { label: 'Total War mods', href: 'mods.html' }
];

export const SECTIONS = {
  work: { title: 'Work', intro: 'Five case files: the problem, the constraints and what was decided.' },
  resumes: { title: 'Resumes', intro: 'One page each, as PDFs. Pick the one closest to the role.' },
  tools: { title: 'More tools', intro: 'Data, automation and desktop tools.' },
  video: { title: 'AI video ads', intro: 'Every clip is AI-generated, people included. None of it is client work.' },
  mods: { title: 'Total War: WARHAMMER III mods', intro: 'Eight campaign and battle mods, most generated from Python and tested outside the game.', more: 'Open the mods page' }
};

export const RESUMES = [
  { role: 'General', summary: 'Software developer building AI integrations, XR simulations, Python pipelines and open-source QA tools.', file: 'Yohann_Mar_Gayao_Resume.pdf', sr: 'the general resume' },
  { role: 'AI engineer', summary: 'Building applications with the Gemini and Claude APIs.', file: 'Yohann_Mar_Gayao_Resume_AI_Engineer.pdf', sr: 'the AI engineer resume' },
  { role: 'AI agent engineer', summary: 'Live voice agents with tool calls and access controls.', file: 'Yohann_Mar_Gayao_Resume_AI_Agent_Engineer.pdf', sr: 'the AI agent engineer resume' },
  { role: 'AI automation', summary: 'Workflows in Python, n8n, Claude Code and LLM APIs that check model output before acting on it.', file: 'Yohann_Mar_Gayao_Resume_AI_Automation.pdf', sr: 'the AI automation resume' },
  { role: 'Game and XR developer', summary: 'Unity, Unreal Engine 5, C# and Lua, from XR training mechanics to game mods.', file: 'Yohann_Mar_Gayao_Resume_Game_XR_Developer.pdf', sr: 'the game and XR developer resume' },
  { role: 'AI video', summary: 'AI spec ads and Reels, and history videos animated without AI video.', file: 'Yohann_Mar_Gayao_Resume_AI_Video.pdf', sr: 'the AI video resume' },
  { role: 'Data analyst', summary: 'SQL and Python to process data and report findings.', file: 'Yohann_Mar_Gayao_Resume_Data_Analyst.pdf', sr: 'the data analyst resume' },
  { role: 'QA, gameplay and data', summary: 'Game QA and automated testing, from Lua test harnesses to gameplay-video checks.', file: 'Yohann_Mar_Gayao_Resume_QA.pdf', sr: 'the QA resume' }
];

export const TOOLS = [
  { id: 'dash', name: 'Business operations dashboard', img: 'dashboard', w: 720, h: 450, alt: 'Open, urgent and overdue counts above the maintenance queue.',
    say: "Turns a made-up property manager's CSV exports into one dashboard for maintenance, leasing and finance.",
    stack: ['Python', 'SQLite', 'JavaScript'],
    links: [['Watch the demo video', 'https://youtu.be/l6K9MAj0voo'], ['Source on GitHub', 'https://github.com/DerpyNewb/business-operations-dashboard']] },
  { id: 'n8n', name: 'Job posting triage in n8n', img: 'n8n', w: 850, h: 320, alt: 'The workflow on the n8n canvas: form, fetch, clean, extract fields, validate, then append to the tracker or log the failure.',
    say: 'Paste a job link, and Gemini pulls the company, role, salary and requirements into a Google Sheet.',
    stack: ['n8n', 'Gemini', 'Google Sheets'],
    links: [['Watch the demo video', 'https://youtu.be/S-9qHvaUG3E'], ['Source on GitHub', 'https://github.com/DerpyNewb/automation-portfolio']] },
  { id: 'calc', name: 'Rust calculator', img: 'calculator', w: 322, h: 492, alt: 'The calculator showing 12+4 = 16.',
    say: 'A desktop calculator with operator precedence, parentheses and negative numbers, shipped as one .exe.',
    stack: ['Rust', 'egui'],
    links: [['Download', 'https://github.com/DerpyNewb/rust-calculator/releases/latest'], ['Source on GitHub', 'https://github.com/DerpyNewb/rust-calculator']] },
  { id: 'sql', name: 'SQL Query Agent',
    say: 'Ask a question about a demo database in plain English. Claude writes the SQL, a Cloudflare Worker blocks anything but SELECTs, and the query runs on D1.',
    stack: ['Cloudflare Worker', 'D1', 'Claude API', 'SQL'],
    links: [['Source on GitHub', 'https://github.com/DerpyNewb/SQL-Agent-Demo']] },
  { id: 'qa', name: 'Gameplay video QA',
    say: 'Measures freezes, black frames, scene cuts and brightness jumps on every frame of a gameplay recording, and checks that bug reports point at real evidence.',
    stack: ['Python', 'FFmpeg', 'MIT licence'],
    links: [['Source on GitHub', 'https://github.com/DerpyNewb/gameplay-video-qa']] },
  { id: 'crm', name: 'Lead-to-CRM automation',
    say: 'Lead handling for a made-up property manager. A person approves each AI assessment before the contact, task and email campaign go out.',
    stack: ['Python', 'SQLite', 'n8n', 'HubSpot and Instantly adapters'],
    links: [['Watch the demo video', 'https://youtu.be/FQTKF4tTyXI'], ['Source on GitHub', 'https://github.com/DerpyNewb/lead-crm-automation']] }
];

export const ADS = {
  name: 'Eight spec ads and five Reels', img: 'mistline', w: 1280, h: 720, alt: 'Forested ridges above a sea of cloud at sunrise.',
  say: "Ads for brands that don't exist, in 16:9, 9:16 and 1:1, made with Google Veo, Gemini Omni and Flow Music and edited in DaVinci Resolve. The styles run from product shots to clay stop-motion and a 1990s TV spot.",
  stack: ['Veo', 'Gemini Omni', 'Flow Music', 'DaVinci Resolve'],
  links: [['Watch the ads and Reels', 'https://derpynewb.github.io/ai-video-ads/'], ['Source on GitHub', 'https://github.com/DerpyNewb/ai-video-ads']]
};

export const MOD_LINKS = [
  { name: 'The Grand Trade Exchange', anchor: 'grand-trade-exchange' },
  { name: 'The Iron Court', anchor: 'iron-court' },
  { name: 'The Great Guilds', anchor: 'great-guilds' },
  { name: 'Chaos Dwarf House Ancillaries', anchor: 'house-ancillaries' },
  { name: 'Third-Person Battles', anchor: 'third-person-battles' },
  { name: 'Artillery on Walls', anchor: 'artillery-on-walls' },
  { name: "Hashut's Legendary Lords: the tools", anchor: 'hashut-legendary-lords' },
  { name: 'Derpy Resource Overhaul', anchor: 'resource-overhaul' }
];
