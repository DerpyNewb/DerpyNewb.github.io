export const MOD_SUBS = '444,000';

export const PERSON = {
  name: 'Yohann Mar Gayao',
  tagline: 'AI agents and workflow automation, built in Python and JavaScript.',
  roleLine: 'Open to AI automation and AI engineering roles, working remotely from Baguio City, Philippines.',
  alsoLine: ['I’ve also built XR training, videos made with code, and ', ['Total War mods', 'mods.html'], ` with about ${MOD_SUBS} Steam subscriptions.`],
  demos: [
    ['Try the support agent', 'https://derpynewb.github.io/support-agent/'],
    ['Try the lead-to-CRM demo', 'https://derpynewb.github.io/lead-crm-automation/']
  ],
  email: 'yohanng500@gmail.com',
  github: 'https://github.com/DerpyNewb',
  githubLabel: 'github.com/DerpyNewb',
  resumeHref: 'resumes/Yohann_Mar_Gayao_Resume.pdf',
  updated: 'Updated 28 December 2026.'
};

export const FOCUS = [
  { name: 'AI engineering', href: '#support-agent' },
  { name: 'AI automation', href: '#lead-crm' },
  { name: 'Game and XR', href: 'mods.html' },
  { name: 'AI video', href: '#video' },
  { name: 'Videos made with code', href: '#video-editing' },
  { name: 'QA', href: '#gameplay-qa' },
  { name: 'Data analysis', href: '#operations-dashboard' }
];

export const NAV = [
  { label: 'Work', href: '#start' },
  { label: 'Resumes', href: '#resumes' },
  { label: 'Tools', href: '#tools' },
  { label: 'AI video ads', href: '#video' },
  { label: 'Total War mods', href: 'mods.html' }
];

// facts: Job Hunt/resumes/Yohann_Resume.md; the Steam count adds up the current subscriptions of every item he made on his Workshop page
export const EXPERIENCE = [
  { when: 'Apr 2025 to Aug 2026', title: 'Project Assistant, Project CrimeXPerience', where: 'University of the Cordilleras, funded by the Philippine Department of Science and Technology',
    did: 'Worked on a crime scene training simulation in AR and VR, made in Unity. Built its scoring, evidence and photography systems, and an AI witness that students question out loud. Also cut its AI cloud costs by 45%.' },
  { when: 'Since 2020', title: 'Total War mods', where: 'Steam Workshop',
    did: `Campaign, battle and unit mods for Total War: WARHAMMER II and III, with about ${MOD_SUBS} subscriptions on 28 December 2026.`, link: ['Open the mods page', 'mods.html'] },
  { when: 'Apr to Nov 2024', title: 'Trainee, Accenture and TESDA', where: 'Java software development, then data analytics',
    did: 'Wrote SQL queries and joined code reviews at Accenture. At TESDA, cleaned datasets, ran statistical analyses and built dashboards.' },
  { when: '2020 to 2024', title: 'Computer Science, Artificial Intelligence', where: 'University of the Cordilleras',
    did: 'Led research that compared ways of recording cultural heritage in 3D, using NeRF and photogrammetry. Presented it at PCSC and AUDRN.' }
];

export const SECTIONS = {
  experience: { title: 'Experience' },
  work: { title: 'Work', intro: 'Four case files, with links to the demos, videos and code.' },
  resumes: { title: 'Resumes', intro: 'One page each, as PDFs. Pick the one closest to the role.' },
  video: { title: 'AI video ads', intro: 'Every clip is AI-generated, people included. None of it is client work.' },
  mods: { title: 'Total War: WARHAMMER III mods', intro: 'Eight campaign and battle mods, most generated from Python and tested outside the game.', more: 'Open the mods page' }
};

export const RESUMES = [
  { role: 'General', summary: 'AI agents, automation, XR simulations and Python tools.', file: 'Yohann_Mar_Gayao_Resume.pdf', sr: 'the general resume' },
  { role: 'AI engineer', summary: 'Building applications with the Gemini and Claude APIs.', file: 'Yohann_Mar_Gayao_Resume_AI_Engineer.pdf', sr: 'the AI engineer resume' },
  { role: 'AI agent engineer', summary: 'Live voice agents with tool calls and access controls.', file: 'Yohann_Mar_Gayao_Resume_AI_Agent_Engineer.pdf', sr: 'the AI agent engineer resume' },
  { role: 'AI automation', summary: 'Workflows in Python, n8n, Claude Code and LLM APIs that check model output before acting on it.', file: 'Yohann_Mar_Gayao_Resume_AI_Automation.pdf', sr: 'the AI automation resume' },
  { role: 'Game and XR developer', summary: 'Unity, Unreal Engine 5, C# and Lua, from XR training mechanics to game mods.', file: 'Yohann_Mar_Gayao_Resume_Game_XR_Developer.pdf', sr: 'the game and XR developer resume' },
  { role: 'AI video', summary: 'AI spec ads and Reels, and history videos animated without AI video.', file: 'Yohann_Mar_Gayao_Resume_AI_Video.pdf', sr: 'the AI video resume' },
  { role: 'Data analyst', summary: 'SQL and Python to process data and report findings.', file: 'Yohann_Mar_Gayao_Resume_Data_Analyst.pdf', sr: 'the data analyst resume' },
  { role: 'QA, gameplay and data', summary: 'Game QA and automated testing, from Lua test harnesses to gameplay-video checks.', file: 'Yohann_Mar_Gayao_Resume_QA.pdf', sr: 'the QA resume' }
];

export const ADS = {
  name: 'Eight spec ads and five Reels', img: 'mistline', w: 1280, h: 720, alt: 'Forested ridges above a sea of cloud at sunrise.',
  say: "Ads for brands that don't exist, in wide, vertical and square formats. The styles run from product shots to clay stop-motion and a 1990s TV spot.",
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
