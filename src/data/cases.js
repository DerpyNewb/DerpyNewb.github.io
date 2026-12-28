// Pin x and y are percentages of the image. late-trip and job-tracker come from the approved preview's cases.js.
// `run` and `now` caption the 3D scene at the top of a case; the order of the projects is the order the scene shows them in.
export const CASES = [
  {
    id: 'automation', no: '01', name: 'Automation portfolio', kind: 'Six automation projects', year: '2026',
    img: 'lead-crm', wide: true, stage: 'line',
    line: 'Six tools for the desk work that comes back every day.',
    note: 'The demos use made-up data, and no business runs any of these yet.',
    pins: [],
    stack: ['Python', 'n8n', 'Docker', 'Gemini', 'Cloudflare Workers', 'SQLite', 'JavaScript'],
    links: [['Lead-to-CRM', '#lead-crm'], ['Support agent', '#support-agent'], ['Late-trip monitor', '#late-trip'], ['Inbox triage', '#inbox-triage'], ['Operations dashboard', '#operations-dashboard'], ['Job posting triage', '#job-posting-triage']],
    projects: [
      {
        // facts: Code Projects/lead-crm-automation/README.md
        id: 'lead-crm', name: 'Lead-to-CRM automation', kind: 'Automation in n8n and Python, interactive demo',
        run: ['A message comes in', 'AI suggests a score', 'A person approves it', 'The contact and task reach the CRM'],
        img: 'lead-crm', w: 1400, h: 1344,
        alt: 'The demo with the CRM switched off. One lead is saved in the CRM, one waits to be tried again, and a third waits for a person to decide.',
        line: 'Takes a message from a contact form to HubSpot. An AI suggests a score, a person approves the lead, and the contact and follow-up task are created.',
        problem: 'A lead that comes in while the CRM is down is easy to lose. Sending everything again can leave you with the same contact twice.',
        decisions: [
          'Nothing reaches the CRM until a person approves it. The AI has to quote the words behind its score, and a lead it rates a poor fit can’t be approved.',
          'When the CRM is down, the lead waits and is tried again after 2 minutes, then 4, then 8. One alert goes out at the third failure.',
          'If the CRM’s reply to a new task gets lost, the program stops and asks a person to look, because sending it again could make a second task.'
        ],
        tested: 'Two made-up leads have reached a real HubSpot account. One of them waited while the key was broken, then went through once it was fixed.',
        pins: [
          { x: 59.6, y: 24.2, t: 'A trick that fails', d: 'The message tells the AI to approve it. The AI finds no real request, and approval is up to a person anyway.' },
          { x: 64.9, y: 8, t: 'Switch off the CRM', d: 'Break the CRM, its replies or the AI check, and watch what happens.' },
          { x: 86.5, y: 27, t: 'One contact, one task', d: 'The CRM holds the lead that got through before it went down.' },
          { x: 30, y: 68, t: 'Waiting for another try', d: 'The second lead shows when it will be sent again.' }
        ],
        stack: ['n8n', 'Python', 'Docker', 'PostgreSQL', 'SQLite', 'Gemini', 'HubSpot'],
        links: [['Try the demo', 'https://derpynewb.github.io/lead-crm-automation/'], ['Watch a video of the first version', 'https://youtu.be/FQTKF4tTyXI'], ['Source on GitHub', 'https://github.com/DerpyNewb/lead-crm-automation']]
      },
      {
        // facts: Code Projects/support-agent/README.md
        id: 'support-agent', name: 'Support agent with sources', kind: 'AI agent, interactive demo',
        run: ['A customer asks', 'It finds the handbook section', 'Code checks the numbers', 'The reply shows its source'],
        img: 'support-agent', w: 1400, h: 960,
        alt: 'A question about delivery to Sagada, the answer with its numbered source open below it, and the steps the agent took beside it.',
        line: 'Answers customers of a made-up camping gear shop and shows the handbook section behind each answer. Questions it can’t answer go to a person.',
        problem: 'An AI sounds just as sure when it gets a price wrong, and the customer can’t tell.',
        decisions: [
          'Code works out every price, and checks the stock again when the customer confirms.',
          'Any number written in digits has to come from a cited section, a stock result or the question. A reply that fails this check twice goes to a person.',
          'It has no tool for refunds or discounts, so no message can talk it into giving one.'
        ],
        tested: 'It passed 47 of 50 test questions that weren’t used for tuning, and the demo lists all 50 with their answers. The live agent takes 100 questions a day, then the demo plays back recorded answers.',
        pins: [
          { x: 17.5, y: 52.6, t: 'Numbered sources', d: 'Each fact links to the handbook section it came from.' },
          { x: 18.3, y: 71.5, t: 'The rule itself', d: 'The section opens under the answer for the customer to read.' },
          { x: 74.6, y: 79.3, t: 'Checked before sending', d: 'Code compares the numbers and sources with the evidence.' },
          { x: 95, y: 90.8, t: 'Cost per answer', d: 'Worked out from the words read and written, at Cloudflare’s price.' }
        ],
        stack: ['JavaScript', 'Cloudflare Workers', 'D1', 'Gemma 4', 'MCP'],
        links: [['Open the demo', 'https://derpynewb.github.io/support-agent/'], ['Source on GitHub', 'https://github.com/DerpyNewb/support-agent']]
      },
      {
        // facts: Code Projects/late-trip-monitor/README.md
        id: 'late-trip', name: 'Late-trip monitor', kind: 'Web app, interactive demo',
        run: ['The driver app sends an ETA', 'It’s compared with the pickup window', 'A late or quiet trip raises one alert', 'A dispatcher takes over'],
        img: 'late-trip', w: 580, h: 350,
        alt: 'The demo at 08:20 in the sample shift. One trip needs attention because its driver has gone quiet.',
        line: 'A dispatch screen that picks out the few trips that need a person right now.',
        problem: 'A dispatcher may be watching dozens of medical trips at once. Most go to plan, and the ones in trouble have to stand out while there’s still time to call.',
        tested: 'Every rider, driver and desk is made up, and it isn’t connected to a dispatch system. In the demo you can delay a driver or load your own CSV files.',
        pins: [
          { x: 55, y: 9, t: 'Replay bar', d: 'Scrub through a sample shift from 05:00 to 13:00, or jump to the busiest moment.' },
          { x: 45, y: 51, t: 'Most urgent first', d: 'Late trips, then quiet drivers, then trips at risk.' },
          { x: 14, y: 89, t: 'No word from the driver', d: 'A dashed badge asks the desk to call. Silence alone never counts as late.' },
          { x: 92, y: 80, t: 'One alert per problem', d: 'It stays open until a dispatcher handles it.' }
        ],
        states: [
          ['On track', 'ETA inside the window.', 'ok'],
          ['At risk', 'Latest ETA is after the window closes.', 'warn'],
          ['Late', 'Window closed, driver still on the way.', 'bad'],
          ['No recent update', '15 minutes with no word from the driver.', 'quiet']
        ],
        stack: ['Python', 'SQLite', 'JavaScript'],
        links: [['Try the demo', 'https://derpynewb.github.io/late-trip-monitor/'], ['Watch the demo video', 'https://youtu.be/g_FwG51fp8w'], ['Source on GitHub', 'https://github.com/DerpyNewb/late-trip-monitor']]
      },
      {
        // facts: Code Projects/inbox-triage/README.md
        id: 'inbox-triage', name: 'Inbox triage', kind: 'Automation, n8n workflow',
        run: ['Mail arrives in two inboxes', 'Gemini sorts the job mail', 'Code rejects made-up quotes', 'The tracker row is updated'],
        img: 'inbox-triage', w: 3400, h: 490, wide: true,
        alt: 'The inbox triage workflow on the n8n canvas, from Run now to Finish run.',
        caption: 'The demo run in n8n, on two mailboxes of sample emails.',
        line: 'An n8n workflow that reads a job seeker’s Gmail twice a day and keeps their job tracker up to date.',
        problem: 'Replies to job applications land in two inboxes, and sometimes in spam. Each one has to end up on the right row of the tracker.',
        tested: 'The Gmail steps have run on two real inboxes. Gemini and the tracker have only handled made-up mail so far.',
        pins: [
          { x: 19.5, y: 45, t: 'Two inboxes', d: 'The last three days of mail from both accounts, spam included.' },
          { x: 34.9, y: 21, t: 'Sort and redact', d: 'Links, addresses, phone numbers and codes are taken out before anything goes to the model.' },
          { x: 59.5, y: 71, t: 'The models', d: 'Gemini, with a lighter Gemini model as the backup.' },
          { x: 60, y: 33, t: 'Check extraction', d: 'Made-up quotes, bad dates and unknown categories are rejected. Anything uncertain goes to a review list.' },
          { x: 87.75, y: 21, t: 'Update tracker', d: 'The workbook is backed up before every save.' }
        ],
        stack: ['n8n', 'Gemini', 'Node.js'],
        links: [['Watch the demo video', 'https://youtu.be/6HLKQQUJvLs'], ['Source on GitHub', 'https://github.com/DerpyNewb/inbox-triage']]
      },
      {
        id: 'operations-dashboard', name: 'Business operations dashboard', kind: 'Dashboard, Python and SQLite',
        run: ['Staff update three CSV files', 'Each file is checked', 'Good records are saved', 'One dashboard shows them all'],
        img: 'dashboard', w: 720, h: 450, alt: 'Open, urgent and overdue counts above the maintenance queue.',
        line: 'Turns a made-up property manager’s CSV exports into one dashboard for maintenance, leasing and finance.',
        stack: ['Python', 'SQLite', 'JavaScript'],
        links: [['Watch the demo video', 'https://youtu.be/l6K9MAj0voo'], ['Source on GitHub', 'https://github.com/DerpyNewb/business-operations-dashboard']]
      },
      {
        id: 'job-posting-triage', name: 'Job posting triage in n8n', kind: 'Automation, n8n workflow',
        run: ['You paste a job link', 'Gemini reads the posting', 'Code checks the fields', 'A new row lands in Google Sheets'],
        img: 'n8n', w: 850, h: 320, alt: 'The workflow on the n8n canvas: form, fetch, clean, extract fields, validate, then append to the tracker or log the failure.',
        line: 'Paste a job link, and Gemini pulls the company, role, salary and requirements into a Google Sheet.',
        stack: ['n8n', 'Gemini', 'Google Sheets'],
        links: [['Watch the demo video', 'https://youtu.be/S-9qHvaUG3E'], ['Source on GitHub', 'https://github.com/DerpyNewb/automation-portfolio']]
      }
    ]
  },
  {
    // facts: Creative Projects/programmatic-video-editing/README.md and DESIGN.md
    id: 'video-editing', no: '02', name: 'Programmatic video editing', kind: 'Video and a static site', year: '2026',
    img: 'pve-storyboard', w: 1350, h: 860, stage: 'video',
    alt: 'The Battle of Manila on the video page: the vertical video on the left, and its storyboard on the right, a still and the narration for each line with its number and time.',
    line: 'Eighteen narrated explainers, cut by code and made without AI video.',
    problem: 'A page of long videos asks a lot of a visitor. Most people want to see a few shots, and how they were made, before they press play.',
    constraints: 'The cuts and graphics follow the narrator’s words, and the page has to read well on a phone and without JavaScript.',
    decisions: [
      'Gemini reads the script in one take, and faster-whisper finds the time of every word.',
      'Code places each cut 0.12 seconds before its phrase.',
      'On narrow screens the storyboard becomes a strip you can swipe.'
    ],
    pins: [
      { x: 30, y: 25, t: 'The video stays in view', d: 'It sticks beside the storyboard while you read the script.' },
      { x: 41.8, y: 32.6, t: 'A still for every line', d: 'Pick one to play the video from that moment.' },
      { x: 86, y: 26.3, t: 'Number and time in blue pencil', d: 'The frame that’s playing is washed in blue.' },
      { x: 63.7, y: 11.2, t: 'One line of facts', d: 'Length, format, how it was made and a link to YouTube.' }
    ],
    stack: ['Python', 'Blender', 'Unreal Engine', 'FFmpeg', 'Manim'],
    links: [['Watch the eighteen videos', 'https://derpynewb.github.io/programmatic-video-editing/'], ['Source on GitHub', 'https://github.com/DerpyNewb/programmatic-video-editing']]
  },
  {
    id: 'tools', no: '03', name: 'Created software', kind: 'Four apps and tools', year: '2026',
    img: 'job-tracker', pins: [], stage: 'shelf',
    line: 'Two desktop apps in Rust, an AI agent that writes SQL, and a tool that checks gameplay recordings frame by frame.',
    stack: ['Rust', 'egui', 'Python', 'FFmpeg', 'Cloudflare Worker', 'Claude API'],
    links: [['Job tracker', '#job-tracker'], ['Rust calculator', '#rust-calculator'], ['SQL Query Agent', '#sql-agent'], ['Gameplay video QA', '#gameplay-qa']],
    projects: [
      {
        id: 'job-tracker', name: 'Job tracker', kind: 'Desktop app, Rust and egui',
        now: 'The applications to follow up on come first.',
        img: 'job-tracker', w: 720, h: 450,
        alt: 'The tracker with a list of applications and a follow-up column showing four that need attention.',
        line: 'A desktop app that works on an Excel job log and puts the follow-ups first.',
        problem: 'In a spreadsheet, it’s hard to see which applications need a follow-up today.',
        decisions: [
          'The Excel file stays the main record. If Excel has it open, or it changed on disk, the app won’t save over it.',
          'Every save makes a backup first.',
          'The tests draw each screen to an image, which makes a layout change easy to spot.'
        ],
        pins: [
          { x: 57, y: 7, t: 'Save state', d: '“All changes saved” in the title bar.' },
          { x: 21, y: 19, t: 'Follow-ups first', d: 'Each card says what is due and the next step.' },
          { x: 87, y: 19, t: 'One search', d: 'Covers company, role, notes and contact.' }
        ],
        stack: ['Rust', 'egui', 'egui_kittest'],
        links: [['Download', 'https://github.com/DerpyNewb/job-tracker/releases/latest'], ['Source on GitHub', 'https://github.com/DerpyNewb/job-tracker']]
      },
      { id: 'rust-calculator', name: 'Rust calculator', kind: 'Desktop app, Rust and egui',
        now: 'One small .exe with nothing to install.',
        img: 'calculator', w: 320, h: 490, alt: 'The calculator showing 12+4 = 16.',
        line: 'Handles parentheses, negative numbers and the usual order of operations, by mouse or keyboard.',
        stack: ['Rust', 'egui'],
        links: [['Download', 'https://github.com/DerpyNewb/rust-calculator/releases/latest'], ['Source on GitHub', 'https://github.com/DerpyNewb/rust-calculator']] },
      { id: 'sql-agent', name: 'SQL Query Agent', kind: 'AI agent, Cloudflare Worker and D1',
        now: 'Claude turns a question into SQL, and code checks the query before it runs.',
        line: 'Ask a question about a demo database in plain English. Claude writes the SQL, and a Cloudflare Worker turns away anything that doesn’t start with SELECT or that contains a write command. It needs your own API key, so there’s no public demo.',
        stack: ['Cloudflare Worker', 'D1', 'Claude API', 'SQL'],
        links: [['Source on GitHub', 'https://github.com/DerpyNewb/SQL-Agent-Demo']] },
      { id: 'gameplay-qa', name: 'Gameplay video QA', kind: 'Video QA tool, Python and FFmpeg',
        now: 'Freezes and black frames get flagged for a closer look.',
        line: 'Measures freezes, black frames, scene cuts and brightness jumps on every frame of a gameplay recording, and checks that each bug report cites real evidence.',
        stack: ['Python', 'FFmpeg', 'MIT licence'],
        links: [['Source on GitHub', 'https://github.com/DerpyNewb/gameplay-video-qa']] }
    ]
  },
  {
    // facts: Code Projects/portfolio-site/DESIGN.md
    id: 'this-site', no: '04', name: 'This site', kind: 'Website, five versions', year: '2026',
    img: 'site-after', before: 'site-before', w: 1280, h: 800, stage: 'pages',
    alt: 'The site on 28 November', beforeAlt: 'The site on 21 November',
    compare: { labels: ['21 Nov', '28 Nov'], label: 'Compare 21 November with 28 November' },
    line: 'Five versions in six weeks, each built from feedback on the one before.',
    versions: [
      { name: '23 Oct', img: 'version-1', now: 'The first version: plain text in two columns, with green links.' },
      { name: '14 Nov', img: 'version-2', now: 'Greys and one blue, with the video editing added.' },
      { name: '22 Nov', img: 'version-3', now: 'Dark, with a picture for each of the main projects.' },
      { name: '28 Nov', img: 'version-4', now: 'A shortlist at the top, and the resumes as PDFs.' },
      { name: '3 Dec', img: 'version-5', now: 'Case files, rebuilt in React. The 3D turntable joined on 27 December.' }
    ],
    problem: 'The early versions were plain and heavy on text. A recruiter had to scroll past a long list before reaching anything to try.',
    constraints: 'GitHub Pages only serves static files, and every link has to be big enough for a thumb.',
    decisions: [
      'The last two redesigns were each picked from three working previews.',
      'The pages are turned into HTML when the site is built, so the text is there even without JavaScript.',
      'Blocks rise into place once as you scroll. With reduced motion turned on, nothing moves and the 3D scenes become still pictures.'
    ],
    pins: [],
    extras: ['motionSpec'],
    stack: ['React', 'Vite', 'three.js'],
    links: [['Source on GitHub', 'https://github.com/DerpyNewb/DerpyNewb.github.io']]
  }
];
