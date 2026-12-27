# Yohann Mar Gayao, projects

The source of https://derpynewb.github.io/. The main page has four case files (the problem, the constraints, the decisions and annotated screenshots): an automation portfolio of five projects, programmatic video editing, four apps and tools under "Created software", and this site. The resumes as PDFs, the AI video ads and the Total War: WARHAMMER III mods follow. The mods have their own page, which says what has been checked for each one and what hasn't.

It is built with React and Vite. Both pages are rendered to HTML at build time, so the text reads without JavaScript, and React takes over in the browser. The header has a turntable in three.js (`src/three/focusScene.js`) with one object for each kind of work: AI engineering, AI automation, game and XR, AI video, videos made with code, QA and data analysis. It loads when the header is on screen, and turns when a visitor swipes it. Under reduced motion or data saving, or without WebGL, a still takes its place (`public/img/focus.webp`). The links beside it (`FOCUS` in `src/data/site.js`) are in the same order as the objects.

## Working on it

```
npm install
npm run dev      # local dev server
npm test         # unit tests (Vitest)
npm run build    # pre-rendered site in dist/
npm run check    # every link, resume PDF and old anchor resolves in dist/
npm run serve    # serves dist/ on 127.0.0.1:8793 without caching
```

The text lives in `src/data/`, the components in `src/components/`, and the styles in `src/styles/site.css`. Images and the resume PDFs are in `public/` and keep their old URLs. `tests/3d/` holds two checks for flicker in the 3D header, and `tests/check-page.mjs` and `tests/check-minors.mjs` hold layout and behaviour checks. All of them run in a browser against the built site (open `/?debug` for the 3D ones).

Pushing to `main` runs `.github/workflows/pages.yml`, which tests, builds, checks the links and deploys to GitHub Pages.

Yohann Mar Gayao, yohanng500@gmail.com
