// Pin x and y are percentages of the image. late-trip and job-tracker come from the approved preview's cases.js.
export const CASES = [
  {
    // the six automation projects; dashboard and job-posting-triage text comes from the old More tools cards
    id: 'automation', no: '01', name: 'Automation portfolio', kind: 'Six automation projects', year: '2026',
    img: 'lead-crm', w: 1400, h: 1344, wide: true,
    line: 'Six tools for desk work that repeats every day: new leads, customer questions, dispatch alerts, job mail, property reports and job postings.',
    problem: 'The same desk work comes back every day: handling new leads, answering the same customer questions, watching trips for late pickups, sorting job mail, pulling property-management reports together and logging job postings.',
    constraints: 'The demos run on made-up data, and the inbox triage has been tested on fictional mail only. Where an AI model is involved, its answer is never used as it comes.',
    decisions: [
      'Lead-to-CRM: a person approves each lead, and one that can’t be delivered waits for the CRM instead of getting lost.',
      'Support agent: a reply with a number it can’t back up is not sent.',
      'Late-trip monitor: a driver who goes quiet is shown as having no recent update, never as late.',
      'Inbox triage: a check rejects made-up quotes, bad dates and unknown categories before the tracker changes.',
      'Job posting triage: a posting that fails validation is logged as a failure instead of reaching the sheet.'
    ],
    pins: [],
    stack: ['Python', 'n8n', 'Docker', 'Gemini', 'Cloudflare Workers', 'SQLite', 'JavaScript'],
    links: [['Lead-to-CRM', '#lead-crm'], ['Support agent', '#support-agent'], ['Late-trip monitor', '#late-trip'], ['Inbox triage', '#inbox-triage'], ['Operations dashboard', '#operations-dashboard'], ['Job posting triage', '#job-posting-triage']],
    projects: [
      {
        // facts: Code Projects/lead-crm-automation/README.md
        id: 'lead-crm', name: 'Lead-to-CRM automation', kind: 'Automation in n8n and Python, interactive demo',
        img: 'lead-crm', w: 1400, h: 1344,
        alt: 'The demo with the CRM switched off. One lead is saved in the CRM, one waits to be tried again, and a third waits for a person to decide.',
        line: 'Takes a message from a contact form to the CRM, with an AI score and a person’s approval on the way. When something breaks, the lead waits instead of getting lost.',
        problem: 'A lead that arrives while the CRM is down is easy to lose, and sending everything again can leave two copies of the same contact or task.',
        constraints: 'It has delivered two test leads to a real HubSpot account, one of them after its key stopped working for a while. The company, the people and their messages are made up.',
        decisions: [
          'A person approves every lead. The AI only suggests a score, and it has to quote the words it is based on.',
          'When the CRM is down, the work is tried again after 2 minutes, then 4, then 8. The third failure sends one alert.',
          'If the CRM’s reply to a new task gets lost, the program stops and asks a person to look, because sending it again could make a second task.',
          'When the AI is down, the lead still reaches a person, without a score.'
        ],
        pins: [
          { x: 59.6, y: 24.2, t: 'A trick that fails', d: 'The message orders the AI to approve it. The AI finds no real request, and only a person can approve.' },
          { x: 64.9, y: 8, t: 'Switch off the CRM', d: 'A visitor can break the CRM, its replies or the AI check, and watch what happens.' },
          { x: 86.5, y: 27, t: 'Nothing twice', d: 'The CRM holds the one lead that got through before the switch.' },
          { x: 30, y: 68, t: 'Waiting, not lost', d: 'The second lead shows when it will be tried again.' }
        ],
        stack: ['n8n', 'Python', 'Docker', 'PostgreSQL', 'SQLite', 'Gemini', 'HubSpot'],
        links: [['Try the demo', 'https://derpynewb.github.io/lead-crm-automation/'], ['Watch a video of the first version', 'https://youtu.be/FQTKF4tTyXI'], ['Source on GitHub', 'https://github.com/DerpyNewb/lead-crm-automation']]
      },
      {
        // facts: Code Projects/support-agent/README.md
        id: 'support-agent', name: 'Support agent with sources', kind: 'AI agent, interactive demo',
        img: 'support-agent', w: 1400, h: 960,
        alt: 'A question about delivery to Sagada, the answer with its numbered source open below it, and the steps the agent took beside it.',
        line: 'Answers customers of a made-up camping gear shop, shows the handbook section behind each answer, and passes on what it can’t answer to a person.',
        problem: 'An AI can sound just as sure when it gets a price or a rule wrong, and the customer has no way to tell.',
        constraints: 'The shop, its rules and its stock are made up. The live agent takes 100 questions a day, and after that the demo plays back recorded answers.',
        decisions: [
          'Code works out every price, and checks the stock again when the customer confirms.',
          'Every number written in digits must come from a cited section, a stock result or the question. If it doesn’t, the reply is not sent.',
          'The agent has no tool for refunds or discounts, so no message can talk it into giving one.',
          'It passed 47 of 50 test questions that were not used for tuning. The demo lists all 50, with the three it failed first.'
        ],
        pins: [
          { x: 17.5, y: 52.6, t: 'Numbered sources', d: 'Each fact links to the handbook section it came from.' },
          { x: 18.3, y: 71.5, t: 'The rule itself', d: 'The section opens under the answer, so a customer can read it.' },
          { x: 74.6, y: 79.3, t: 'Checked before sending', d: 'Code compares the numbers and sources with the evidence.' },
          { x: 95, y: 90.8, t: 'Cost per answer', d: 'Worked out from the words read and written, at Cloudflare’s price.' }
        ],
        stack: ['JavaScript', 'Cloudflare Workers', 'D1', 'Gemma 4', 'MCP'],
        links: [['Open the demo', 'https://derpynewb.github.io/support-agent/'], ['Source on GitHub', 'https://github.com/DerpyNewb/support-agent']]
      },
      {
        id: 'late-trip', name: 'Late-trip monitor', kind: 'Web app, interactive demo',
        img: 'late-trip', w: 580, h: 350,
        alt: 'The demo at 08:20 in the sample shift. One trip needs attention because its driver has gone quiet.',
        line: 'A dispatch screen that shows only the few trips that need a person now.',
        problem: 'A dispatcher may watch dozens of medical-transport trips at once. Most go to plan, so the screen has to surface the few that need a person, ideally before the pickup window closes.',
        constraints: 'It reads only what a dispatch system already has: the schedule and the driver app updates. Silence from a driver can mean anything, so the screen must never guess.',
        decisions: [
          'Late trips come first, then quiet drivers, then trips projected to miss their window.',
          'A quiet driver gets its own dashed "No recent update" badge and is never shown as late.',
          'One alert per trip and kind, so a re-run never alerts a desk twice.',
          'A replay bar lets a visitor scrub the sample shift and watch trips change state.'
        ],
        pins: [
          { x: 55, y: 9, t: 'Replay bar', d: 'Scrub the 06:00 to 09:00 sample shift, or jump to the busiest moment.' },
          { x: 45, y: 51, t: 'Sorted by urgency', d: 'Late first, then quiet drivers, then trips at risk.' },
          { x: 14, y: 89, t: 'Quiet is not late', d: 'A dashed badge marks a driver who has gone quiet. The desk is asked to call.' },
          { x: 92, y: 80, t: 'One alert per kind', d: 'The alert stays open until a dispatcher handles it.' }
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
        // facts: Code Projects/inbox-triage/README.md, and the old site's three steps and caption
        id: 'inbox-triage', name: 'Inbox triage', kind: 'Automation, n8n workflow',
        img: 'inbox-triage', w: 3400, h: 490, wide: true,
        alt: 'The inbox triage workflow on the n8n canvas, from Run now to Finish run.',
        caption: 'The demo run in n8n: two mailboxes of sample emails merge, are sorted and redacted, go to Gemini, and reach Update tracker.',
        line: "An n8n workflow built to read a job seeker's Gmail twice a day and keep a job tracker up to date.",
        problem: 'Replies about job applications arrive in two inboxes and in spam, and a tracker only helps if each one lands on the right row.',
        constraints: 'A model’s answer can’t be trusted as it comes, and the tracker is a real workbook that a bad update must never damage. It has been tested on fictional mail only.',
        decisions: [
          'Reads two Gmail inboxes twice a day.',
          'Sorts and redacts each email first, so only the ones that need it reach the model.',
          'Gemini sorts the job mail, and a check rejects made-up quotes, bad dates and unknown categories.',
          'Updates the tracker and sends anything uncertain to a review list.'
        ],
        pins: [
          { x: 19.5, y: 45, t: 'Two inboxes', d: 'Both Gmail accounts, inbox and spam, for the last three days.' },
          { x: 34.9, y: 21, t: 'Sort and redact', d: 'Each email is skipped, sent as an alert only, or redacted and sent to the model.' },
          { x: 59.5, y: 71, t: 'The models', d: 'Gemini, with a lighter Gemini model as the fallback on the same key, and an output schema.' },
          { x: 60, y: 33, t: 'Check extraction', d: 'Rejects made-up quotes, bad dates and unknown categories.' },
          { x: 87.75, y: 21, t: 'Update tracker', d: 'Changes the matching row through jt, which backs up the workbook before every save.' }
        ],
        stack: ['n8n', 'Gemini', 'Node.js'],
        links: [['Watch the demo video', 'https://youtu.be/6HLKQQUJvLs'], ['Source on GitHub', 'https://github.com/DerpyNewb/inbox-triage']]
      },
      {
        id: 'operations-dashboard', name: 'Business operations dashboard', kind: 'Dashboard, Python and SQLite',
        img: 'dashboard', w: 720, h: 450, alt: 'Open, urgent and overdue counts above the maintenance queue.',
        line: "Turns a made-up property manager's CSV exports into one dashboard for maintenance, leasing and finance.",
        stack: ['Python', 'SQLite', 'JavaScript'],
        links: [['Watch the demo video', 'https://youtu.be/l6K9MAj0voo'], ['Source on GitHub', 'https://github.com/DerpyNewb/business-operations-dashboard']]
      },
      {
        id: 'job-posting-triage', name: 'Job posting triage in n8n', kind: 'Automation, n8n workflow',
        img: 'n8n', w: 850, h: 320, alt: 'The workflow on the n8n canvas: form, fetch, clean, extract fields, validate, then append to the tracker or log the failure.',
        line: 'Paste a job link, and Gemini pulls the company, role, salary and requirements into a Google Sheet.',
        stack: ['n8n', 'Gemini', 'Google Sheets'],
        links: [['Watch the demo video', 'https://youtu.be/S-9qHvaUG3E'], ['Source on GitHub', 'https://github.com/DerpyNewb/automation-portfolio']]
      }
    ]
  },
  {
    // facts: Creative Projects/programmatic-video-editing/README.md and DESIGN.md, and the old site's three steps
    id: 'video-editing', no: '02', name: 'Programmatic video editing', kind: 'Video and a static site', year: '2026',
    img: 'pve-storyboard', w: 1350, h: 860,
    alt: 'The Battle of Manila on the video page: the vertical video on the left, and its storyboard on the right, a still and the narration for each line with its number and time.',
    line: 'Eighteen narrated explainers with no AI video, each beside a storyboard that plays it from any line.',
    problem: 'A page of long narrated videos asks a lot of a reader. Most want to see a few shots and how they were made, not press play and wait.',
    constraints: 'Every cut and graphic is placed by code against the narrator’s words. The page is static, holds vertical and 16:9 videos, and has to read on a phone and without JavaScript.',
    decisions: [
      'Gemini TTS reads the script in one take, and faster-whisper times every word.',
      'Code places each cut 0.12 seconds before its phrase.',
      'Each video sits beside a storyboard: a still of each cut or line, and picking one plays the video from there.',
      'Under 1180 px the storyboard becomes a strip to swipe, so the phone page stays short.'
    ],
    pins: [
      { x: 30, y: 25, t: 'The video stays in view', d: 'From 1180 px it sits beside its storyboard and sticks near the top while the script is read.' },
      { x: 41.8, y: 32.6, t: 'A still at every line', d: 'Picking a frame plays the video from that moment.' },
      { x: 86, y: 26.3, t: 'Number and time in blue pencil', d: 'The frame being played is washed in pencil blue.' },
      { x: 63.7, y: 11.2, t: 'One line of facts', d: 'Length, format, how it was made and a link to YouTube.' }
    ],
    clips: [
      {
        src: 'video/style-demo.mp4', poster: 'img/style-demo.webp', w: 1280, h: 720, name: 'Tabletop map',
        label: 'Ten-second style demo: a paper map of Bataan rises into a cardboard model, and wooden blocks move across it',
        caption: 'A paper map of Bataan rises into a cardboard model. Music: “Cinematic Crime Suspense” by tyops, CC BY 4.0, trimmed. Elevation: Terrain Tiles on AWS (Mapzen), with data courtesy of the U.S. Geological Survey and NOAA.',
        credits: [['Music source', 'https://freesound.org/people/tyops/sounds/440897']]
      },
      {
        src: 'video/demo-collage.mp4', poster: 'img/demo-collage.webp', w: 1280, h: 720, name: 'Paper collage',
        label: 'Ten-second style demo: a ship cut from an old map sails over paper waves, and the camera pulls back to show a toy theatre',
        caption: 'Magellan’s ship Victoria, cut from a 1589 map by Abraham Ortelius (public domain), sails through a toy theatre. Music: “Epic_Heroic_Orchestral_Dramatic” by SoundFlakes, CC BY 4.0, trimmed.',
        credits: [['Map source', 'https://commons.wikimedia.org/?curid=2061644'], ['Music source', 'https://freesound.org/people/SoundFlakes/sounds/423499']]
      },
      {
        src: 'video/demo-product.mp4', poster: 'img/demo-product.webp', w: 1280, h: 720, name: 'Exploded product',
        label: 'Ten-second style demo: a wireless speaker comes apart into labelled parts, turns, and closes again',
        caption: 'A speaker comes apart, shows its labelled parts and closes. The product is made up. Music: “Dramatic Action” by tyops, CC BY 4.0, trimmed.',
        credits: [['Music source', 'https://freesound.org/people/tyops/sounds/588709']]
      },
      {
        src: 'video/demo-city.mp4', poster: 'img/demo-city.webp', w: 1280, h: 720, name: 'Data as a city',
        label: 'Ten-second style demo: seven towers show the Philippine census population growing from 27.1 million in 1960 to 109.0 million in 2020',
        caption: 'Philippine census counts from 1960 to 2020, with one floor for each million people. Music: “Epic Drone Shots 001” by Sascha Ende, CC BY 4.0, trimmed.',
        credits: [['Census figures', 'https://en.wikipedia.org/wiki/Census_in_the_Philippines'], ['Music source', 'https://commons.wikimedia.org/?curid=200679461']]
      },
      {
        src: 'video/demo-photo.mp4', poster: 'img/demo-photo.webp', w: 1280, h: 720, name: 'Photo into 3D',
        label: 'Ten-second style demo: a printed photo of a Jollibee opens into a 3D model of the same building, and the lights come on as evening falls',
        caption: 'A printed photo opens into a 3D model, and day turns to evening. Photo: “Jollibee in Intramuros” by Wide Awake!, CC BY 4.0, levelled and cropped. Music: “Epic_Heroic_Orchestral_Dramatic” by SoundFlakes, CC BY 4.0, trimmed.',
        credits: [['Photo source', 'https://commons.wikimedia.org/wiki/File:Jollibee_in_Intramuros_(2026-01-15).jpg'], ['Music source', 'https://freesound.org/people/SoundFlakes/sounds/423499']]
      },
      {
        src: 'video/demo-layers.mp4', poster: 'img/demo-layers.webp', w: 1280, h: 720, name: 'Layered 2.5D',
        label: 'Ten-second style demo: three vertical videos side by side show a sunset over mountains, boats on a bay, and an island map, each drawn in layers',
        caption: 'Flat pictures stand at different depths while the camera drifts past them. From the battles of Irisan, Bangkusay Channel and Corregidor. Music: “Epic Drone Shots 001” by Sascha Ende, CC BY 4.0, trimmed.',
        credits: [['Irisan video', 'https://derpynewb.github.io/programmatic-video-editing/#irisan'], ['Bangkusay video', 'https://derpynewb.github.io/programmatic-video-editing/#bangkusay'], ['Corregidor video', 'https://derpynewb.github.io/programmatic-video-editing/#corregidor'], ['Music source', 'https://commons.wikimedia.org/?curid=200679461']]
      },
      {
        src: 'video/demo-maps.mp4', poster: 'img/demo-maps.webp', w: 1280, h: 720, name: '3D battle maps',
        label: 'Ten-second style demo: three vertical videos side by side show the coast of Leyte, the volcanoes of Bataan, and the walled city of Manila, each in 3D',
        caption: 'Fronts, routes and units move over real terrain and real city streets. From the battles of Leyte, Bataan and Manila. Music: “Dramatic Action” by tyops, CC BY 4.0, trimmed.',
        credits: [['Leyte video', 'https://derpynewb.github.io/programmatic-video-editing/#leyte'], ['Bataan video', 'https://derpynewb.github.io/programmatic-video-editing/#bataan'], ['Manila video', 'https://derpynewb.github.io/programmatic-video-editing/#manila'], ['Music source', 'https://freesound.org/people/tyops/sounds/588709']]
      },
      {
        src: 'video/demo-people.mp4', poster: 'img/demo-people.webp', w: 1280, h: 720, name: 'Low-poly people',
        label: 'Ten-second style demo: low-poly people in a street and a bank in 1852, a plaza in 1912, and a street in Makati today',
        caption: 'People built in code walk through Manila in 1852 and 1912, and through Makati today. From the history of BPI. Music: “Ambient Piano Music #4” by benpm, CC BY 4.0, trimmed.',
        credits: [['BPI video', 'https://derpynewb.github.io/programmatic-video-editing/#bpi'], ['Music source', 'https://freesound.org/people/benpm/sounds/320603']]
      },
      {
        src: 'video/demo-flat.mp4', poster: 'img/demo-flat.webp', w: 1280, h: 720, name: 'Flat infographic',
        label: 'Ten-second style demo: a timeline of Magellan’s voyage, then a diagram of the landing at Mactan with one dot for every ten men',
        caption: 'Dates, dots and old pictures explain a battle without any scenery. From the Battle of Mactan. Music: “Where is the enemy?!” by code_box, CC0, trimmed.',
        credits: [['Mactan video', 'https://derpynewb.github.io/programmatic-video-editing/#mactan'], ['Music source', 'https://freesound.org/people/code_box/sounds/521374']]
      },
      {
        src: 'video/demo-footage.mp4', poster: 'img/demo-footage.webp', w: 1280, h: 720, name: 'Real footage with graphics',
        label: 'Ten-second style demo: clips of the pyramids at Giza with large numbers on screen say that nobody built anything taller for more than 3,700 years',
        caption: 'Openly licensed clips and photos, with numbers that land on the cuts. From the Great Pyramid in numbers. Music: “Cinematic Documentary Ambient” by UNIVERSFIELD, CC BY 4.0, trimmed.',
        credits: [['Great Pyramid video', 'https://derpynewb.github.io/programmatic-video-editing/#giza'], ['Music source', 'https://freesound.org/people/UNIVERSFIELD/sounds/711635']]
      }
    ],
    stack: ['Python', 'Blender', 'Unreal Engine', 'FFmpeg', 'Manim'],
    links: [['Watch the eighteen videos', 'https://derpynewb.github.io/programmatic-video-editing/'], ['Source on GitHub', 'https://github.com/DerpyNewb/programmatic-video-editing']]
  },
  {
    id: 'tools', no: '03', name: 'Created software', kind: 'Four apps and tools', year: '2026',
    img: 'job-tracker', w: 720, h: 450, pins: [],
    line: 'Two desktop apps in Rust, an AI agent that answers questions about a database in SQL, and a tool that finds bugs in gameplay recordings.',
    stack: ['Rust', 'egui', 'Python', 'FFmpeg', 'Cloudflare Worker', 'Claude API'],
    links: [['Job tracker', '#job-tracker'], ['Rust calculator', '#rust-calculator'], ['SQL Query Agent', '#sql-agent'], ['Gameplay video QA', '#gameplay-qa']],
    projects: [
      {
        id: 'job-tracker', name: 'Job tracker', kind: 'Desktop app, Rust and egui',
        img: 'job-tracker', w: 720, h: 450,
        alt: 'The tracker with a list of applications and a follow-up column showing four that need attention.',
        line: 'A desktop app over an Excel log that puts the follow-ups first.',
        problem: 'A job search kept in a spreadsheet hides the one thing that matters each morning: who is waiting on a reply.',
        constraints: 'The workbook stays the record, and Excel may have it open at any moment. A save must never overwrite someone else’s change.',
        decisions: [
          'The follow-up column comes first, with a count, before the full list.',
          'Saves refuse while Excel has the file open or it changed on disk, and back up first.',
          'One search box covers company, role, notes and contact.',
          'Every screen is rendered to an image in the tests, so a layout change shows up in review.'
        ],
        pins: [
          { x: 57, y: 7, t: 'Save state', d: '"All changes saved" in the title bar.' },
          { x: 21, y: 19, t: 'Follow-ups first', d: 'Each card says what is due and the next step.' },
          { x: 87, y: 19, t: 'One search', d: 'Searches company, role, notes and contact at once.' }
        ],
        stack: ['Rust', 'egui', 'egui_kittest'],
        links: [['Download', 'https://github.com/DerpyNewb/job-tracker/releases/latest'], ['Source on GitHub', 'https://github.com/DerpyNewb/job-tracker']]
      },
      { id: 'rust-calculator', name: 'Rust calculator', kind: 'Desktop app, Rust and egui',
        img: 'calculator', w: 320, h: 490, alt: 'The calculator showing 12+4 = 16.',
        line: 'A desktop calculator with operator precedence, parentheses and negative numbers, shipped as one .exe.',
        stack: ['Rust', 'egui'],
        links: [['Download', 'https://github.com/DerpyNewb/rust-calculator/releases/latest'], ['Source on GitHub', 'https://github.com/DerpyNewb/rust-calculator']] },
      { id: 'sql-agent', name: 'SQL Query Agent', kind: 'AI agent, Cloudflare Worker and D1',
        line: 'Ask a question about a demo database in plain English. Claude writes the SQL, a Cloudflare Worker blocks anything but SELECTs, and the query runs on D1.',
        stack: ['Cloudflare Worker', 'D1', 'Claude API', 'SQL'],
        links: [['Source on GitHub', 'https://github.com/DerpyNewb/SQL-Agent-Demo']] },
      { id: 'gameplay-qa', name: 'Gameplay video QA', kind: 'Video QA tool, Python and FFmpeg',
        line: 'Measures freezes, black frames, scene cuts and brightness jumps on every frame of a gameplay recording, and checks that bug reports point at real evidence.',
        stack: ['Python', 'FFmpeg', 'MIT licence'],
        links: [['Source on GitHub', 'https://github.com/DerpyNewb/gameplay-video-qa']] }
    ]
  },
  {
    // facts: Code Projects/portfolio-site/DESIGN.md
    id: 'this-site', no: '04', name: 'This site', kind: 'Website, five versions', year: '2026',
    img: 'site-after', before: 'site-before', w: 1280, h: 800,
    alt: 'The site on 28 November', beforeAlt: 'The site on 21 November',
    compare: { labels: ['21 Nov', '28 Nov'], label: 'Compare 21 November with 28 November' },
    line: 'Five versions in six weeks, each one answering notes on the last.',
    problem: 'The first versions read as plain and text heavy. Hiring readers had to scroll a long list before reaching anything they could try.',
    constraints: 'GitHub Pages serves static files only. Sans-serif only, no green, night mode only, and every link at least 44 px tall.',
    decisions: [
      'The 28 November and 3 December redesigns were each picked from three local previews built side by side.',
      'On 28 November a numbered "Three to look at first" box put the live demo one click from the top.',
      'This version is a React rebuild, rendered to HTML at build time so the text reads without JavaScript.',
      'Blocks rise into place once on scroll, and nothing moves under reduced motion.'
    ],
    notes: [
      { t: 'Name first', d: 'The name and a one-line summary before anything else.' },
      { t: 'Three to look at first', d: 'A numbered shortlist so a busy reader knows where to start.' },
      { t: 'Role line', d: 'Taken from the resumes, so the site and the PDFs agree.' }
    ],
    pins: [],
    extras: ['motionSpec'],
    stack: ['React', 'Vite', 'three.js'],
    links: [['Source on GitHub', 'https://github.com/DerpyNewb/DerpyNewb.github.io']]
  }
];
