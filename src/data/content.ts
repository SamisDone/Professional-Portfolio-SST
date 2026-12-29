/** Defined by vite.config.ts. Declared here as well as in vite-env.d.ts
    because the config imports this file, where that declaration is not in scope. */
declare const __RESUME_VERSION__: string;

// Every string a visitor reads lives here. Links were taken from the link
// annotations inside the resume PDF, not from the visible link text, so each one
// resolves to the real destination.

export const profile = {
  name: "Samonwita Sarker",
  /** On About, 4:5. How the files are made is in the README, under Editing content. */
  portrait: {
    src: "/portrait.jpg",
    alt: "Samonwita Sarker, smiling, on a tree-lined road at sunset",
  },
  location: "Dhaka and Chattogram, Bangladesh",
  email: "sarker.samonwita@gmail.com",
  github: "https://github.com/SamisDone",
  /**
   * The repositories tab, not the profile. "All repositories" in the work
   * index promises a list, and the profile page opens on pinned repos and a
   * contribution graph instead. The plain profile URL stays above, because
   * that is the right destination for an identity link in the footer, the
   * contact list and the structured data.
   */
  githubRepos: "https://github.com/SamisDone?tab=repositories",
  githubHandle: "SamisDone",
  linkedin: "https://www.linkedin.com/in/samonwita-sarker-a87737262/",
  codeforces: "https://codeforces.com/profile/jinxed_sam",
  codeforcesHandle: "jinxed_sam",
  scholar: "https://scholar.google.com/citations?user=Q74-ZN4AAAAJ&hl=en",
  /**
   * The `?v=` is a content hash stamped in by vite.config.ts, not decoration.
   * The path is stable so pasted links keep working; the token is what stops a
   * browser serving a resume it cached before the last rebuild.
   */
  // Guarded because vite.config.ts imports this file, through lib/meta.ts, to
  // name the case study routes, and the define does not exist in the config.
  resumeUrl: `/Samonwita_Sarker_Resume.pdf?v=${typeof __RESUME_VERSION__ === "undefined" ? "dev" : __RESUME_VERSION__}`,
  /** The same resume as Markdown, written from the LaTeX by
      scripts/make-resume-md.mjs. */
  resumeMdUrl: `/Samonwita_Sarker_Resume.md?v=${typeof __RESUME_VERSION__ === "undefined" ? "dev" : __RESUME_VERSION__}`,
  standfirst: "CSE '27, CUET",
  /** The second half of the label line over the name on the home page. */
  openTo: "Open to full-stack and AI roles, remote",
  /**
   * Jobs, not internships. What kind of role, and whether the
   * candidate can work where the team is, is the part that decides whether the
   * tab stays open.
   */
  status: "Full-stack and AI engineering roles",
  /** Remote now, on site once the degree is done. */
  workMode: "Remote, or on site after graduating in 2027",
  // Hero subtext. Kept under 20 words so the hero always fits one viewport.
  positioning:
    "I build LLM-backed products end to end, and I research how to make a model's predictions explainable.",
};

/**
 * One resume per kind of role, all from resume/Samonwita_Sarker_Resume.tex.
 * The first is the main one, the file every Resume button opens. The other
 * three are composed from its own entries by scripts/make-resume-variants.mjs,
 * so they reorder and shorten it and never say anything it does not.
 *
 * General versions only. A resume written for one company's job post is never
 * put here.
 */
export type Resume = { title: string; note: string; href: string };
export const resumes: Resume[] = [
  { title: "Full-stack AI engineer", note: "The main one, with everything on it", href: profile.resumeUrl },
  { title: "Full-stack engineer", note: "Web apps, databases and extensions first", href: "/resumes/Samonwita_Sarker_Resume_Full_Stack.pdf" },
  { title: "AI and ML engineer", note: "LLM work, research and evaluation first", href: "/resumes/Samonwita_Sarker_Resume_AI_ML.pdf" },
  { title: "One page", note: "The short version, for forms that ask for it", href: "/resumes/Samonwita_Sarker_Resume_One_Page.pdf" },
];

/**
 * "How I work", near the end of Home. Each step is something a project here
 * already did, in the words of its own entry below, and links to it.
 */
export type WorkStep = { title: string; text: string; to: string; from: string };
export const howIWork: WorkStep[] = [
  {
    title: "Find where it breaks",
    text: "In StockMaster, my PHP course project, any screen could overwrite a stock count, so nobody could say why a count was what it was. I rebuilt it as Stocktake, starting from that fault.",
    to: "/work/stocktake",
    from: "Stocktake",
  },
  {
    title: "Put the rule in code",
    text: "Telling a model not to invent experience was not enough. In OurJob, code checks every resume bullet the model writes, and one that fails is sent back, replaced or dropped.",
    to: "/work/ourjob",
    from: "OurJob",
  },
  {
    title: "Measure, and say how",
    text: "Fileverge compared 100,000 files in 4.3 seconds. That was on a warm cache, which makes it faster, so the case study says so.",
    to: "/work/fileverge",
    from: "Fileverge",
  },
];

/** Working principles, on About. Each one links to where it was kept. */
export type Principle = { title: string; text: string; links: { label: string; to: string }[] };
export const principles: Principle[] = [
  {
    title: "A claim needs a receipt",
    text: "If I say it here, I link to where you can check it: a store listing, a paper, a repository or the running app.",
    links: [{ label: "All projects and source", to: "/repositories" }],
  },
  {
    title: "Say who did what",
    text: "Team work is marked as team work, with my part written down and my teammates' parts left to them.",
    links: [{ label: "My part in Bloop", to: "/work/bloop" }],
  },
  {
    title: "Leave nobody out",
    text: "Bloop works by keyboard, by ear and in braille. Bloop and Stocktake both work fully in Bangla as well as English.",
    links: [
      { label: "Bloop", to: "/work/bloop" },
      { label: "Stocktake", to: "/work/stocktake" },
    ],
  },
  {
    title: "Collect less",
    text: "RIPHours makes no network requests at all. Kaker Theng has no accounts and deletes drawings after an hour.",
    links: [
      { label: "RIPHours", to: "/work/riphours" },
      { label: "Kaker Theng", to: "/work/kakertheng" },
    ],
  },
];

/**
 * The strip directly under the hero. Four claims, each with the receipt
 * attached. Nothing here is a round marketing number.
 */
export type Proof = {
  value: string;
  label: string;
  href?: string;
  /** Routes through the router rather than opening a new tab. */
  internal?: boolean;
  /** Replaces the destination line under 480px, where a domain cannot fit. */
  short?: string;
};


export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  /** One line. What it is, in plain language. */
  summary: string;
  /**
   * A label shown under the result, dating a figure in it that changes over
   * time, such as a store's user count.
   */
  figureNote?: string;
  stack: string[];
  /**
   * Who I was on it. Set on every project, in the resume's words where the resume
   * states it and from the owner otherwise: a portfolio that implies solo work
   * on a team project is the one mistake here worth avoiding. On a repository
   * that is not hers, this is what the card and the repositories table show
   * beside the owner's name.
   */
  role?: string;
  /**
   * Set on work done with other people. The case study then says "What we
   * built" rather than "What I built", which on a team project is a claim to
   * the whole system that an interviewer will test.
   */
  team?: boolean;
  /**
   * What she personally did on team work, taken from her own commits on the
   * repository rather than from memory. Left unset where the commit history
   * does not show it; nothing is shown rather than a guess.
   */
  myPart?: string;
  /**
   * How the system fits together, as the steps a request passes through. Drawn
   * in the case study beside the screenshot. Every step comes from the
   * project's own description, never invented for the diagram.
   */
  flow?: string[];
  /** Left unset when the repository is private, such as a client's: a Code
      link would only give a visitor a 404. */
  repo?: string;
  live?: string;
  liveLabel?: string;
  /** Real screenshot of the running product. No mockups, no illustrations. */
  shot?: string;
  shotAlt?: string;
  /**
   * Every shot is stored at 16:10 so every frame in the rail is the same
   * shape. The frame matches that exactly: nothing is cropped at render time
   * and there are never bars around an image.
   */
  shotRatio?: string;
  /**
   * For work with no screenshot to take. Real measured figures, or the
   * capabilities the project actually has, shown in place of the frame. Never
   * a mocked-up interface standing in for a real one.
   */
  figures?: { value: string; label: string }[];
  /** Where `figures` are published, so the panel can link its receipt. */
  figuresSource?: { href: string; label: string };
  highlights?: string[];
  /** The page's meta description, where the one built from the summary in
      lib/meta.ts falls outside 120 to 160 characters or reads badly. */
  metaDescription?: string;
  problem: string;
  /** Prose while it is short. A longer one is points, each opening with the
      idea in bold, so the page can be skimmed. */
  approach: string | Point[];
  outcome: string;
};

/** One decision in a case study: the idea, then how it was done. */
export type Point = { lead: string; text: string };

/**
 * The work that carries the most weight, every one live and with a real
 * screenshot, and every one either solo work or team work where her own
 * commits name what she did. The first three are the flagship rows on the
 * home page, and the first six open /work with a screenshot each
 * (`lib/projects.ts`, FLAGSHIPS and LEADING). The rest are rows under them.
 *
 * The two LLM products come first because the hero says "I build LLM-backed
 * products": what follows it has to be that.
 *
 * Team work where her part is smaller, or is not shown by the commits at
 * all, sits in `notable` instead, so the first thing a recruiter opens is
 * her own.
 *
 * The order is deliberate and is not chronological. Reordering here moves
 * the home page too.
 */
/**
 * The Chrome Web Store figures, in one place. `installs` is from the
 * developer dashboard; `users` is the number the public listing shows, so a
 * visitor who opens the listing finds that number on it. It is labelled
 * weekly active users at the owner's direction. How to refresh them is in the
 * README, under Editing content.
 */
export const chromeStore = {
  asOf: "2026-11-07",
  riphours: { installs: "500+", users: 18 },
  tabsaver: { installs: "700+", users: 25 },
};
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const [storeY, storeM, storeD] = chromeStore.asOf.split("-").map(Number);
const storeNote = `Weekly active users as of ${storeD} ${MONTHS[storeM - 1]} ${storeY}`;
/** Both extensions' installs together, for the proof row: "1,200+". */
const totalInstalls = `${(parseInt(chromeStore.riphours.installs) + parseInt(chromeStore.tabsaver.installs))
  .toString()
  .replace(/(\d)(?=(\d{3})+$)/g, "$1,")}+`;
/** For a summary. The weekly users, with their date, are in the case study's
    result only: beside the installs on Home they read as the headline. */
const storeInstalls = (id: "riphours" | "tabsaver") => `${chromeStore[id].installs} installs on the Chrome Web Store`;
const storeFigure = (id: "riphours" | "tabsaver") =>
  `${chromeStore[id].installs} installs, ${chromeStore[id].users} weekly active users on the Chrome Web Store`;

export const featured: Project[] = [
  {
    /**
     * A rebuild, from the schema up, of StockMaster, the PHP and MySQL course
     * project for CSE 252 (SamisDone/StockMaster-Main). All 81 commits on the
     * repository are hers. Every figure below is the README's: nine read-only
     * tools, 495 tests, 11 migrations, the 20 questions a day, and the
     * nightly reset at midnight in Dhaka.
     */
    slug: "stocktake",
    title: "Stocktake",
    kind: "Inventory system",
    year: "2026",
    summary:
      "An inventory app where every stock change is a ledger line the database guards, with an AI assistant that can read the stock but never change it.",
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "D1", "Drizzle ORM", "Workers AI"],
    role: "Solo developer",
    flow: [
      "A sale, receipt, return, write-off or count arrives as a Server Action",
      "It becomes one signed line inserted into the stock ledger; nothing is updated or deleted",
      "SQLite triggers check the line, then add it to the product's on hand",
      "A write that would leave on hand off its ledger total is aborted by the database",
      "Ask answers questions through nine typed, read-only tools over the same domain layer",
    ],
    repo: "https://github.com/SamisDone/StockTake",
    live: "https://stocktake.web-applications.workers.dev/",
    liveLabel: "Open the live demo",
    shot: "/shots/stocktake.jpg",
    shotAlt:
      "The Stocktake front page, Stock you can prove, beside an UPDATE that tries to set on_hand to 500 and the database's answer: on_hand must match the stock ledger.",
    problem:
      "I rebuilt my PHP course project, StockMaster, from the schema up. In the original, stock on hand was a number any screen could overwrite, so after a few months nobody could say why a count was what it was. And an AI assistant on top of stock data is only safe to hand to staff if it cannot change anything.",
    approach: [
      {
        lead: "An append-only ledger",
        text: "Every sale, receipt, return, write-off and count is a signed line, and on hand is only a cached total of them. A mistake is fixed by a reversing line, never an edit.",
      },
      {
        lead: "Rules in the database",
        text: "They are SQLite triggers, so no app bug or hand-written query can get round them.",
      },
      {
        lead: "An assistant that can only read",
        text: "Ask, a streamed LLM assistant on Workers AI, answers through nine typed, read-only tools. The model never writes SQL and links only to records the tools returned, so it is safe to hand to staff. An order it proposes is saved by a person, through the same checks as the rest of the app.",
      },
      {
        lead: "Built for a real shop",
        text: "Purchase orders follow a state machine, and sales settle customer dues the way a shop's credit book does. Every screen works in English and Bangla, in dollars or taka.",
      },
    ],
    outcome:
      "Deployed on Cloudflare's free plans, with a one-click demo as admin or staff that resets itself every night at midnight in Dhaka. 495 tests run the real migrations on in-memory SQLite, one for each ledger rule and for every refusal the front page quotes, and every push to main migrates the database and deploys.",
  },
  {
    /**
     * Done, and live since 2026-12-05. All 111 commits are hers. Every claim
     * is from the repository: the README, DECISIONS.md, docs/BUILD_PLAN.md,
     * docs/AI_PROMPTS.md (the validator and fix loop), docs/ATS_SCORING.md
     * and docs/JOB_SOURCES.md. "About 130 companies" is the figure the live
     * front page states. The test counts are from CI run 47826407010 on
     * 2026-12-07: 597 Vitest tests and 69 Playwright tests passed.
     */
    slug: "ourjob",
    title: "OurJob",
    kind: "Job search app",
    year: "2026",
    summary:
      "A free, self-hostable job search app: one master profile, a resume tailored to each job without inventing anything, and a daily list of fresh remote jobs.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Gemini API", "Zod"],
    role: "Solo developer",
    flow: [
      "A resume in LaTeX, PDF, Word or Markdown, a LinkedIn export, a GitHub profile and a portfolio merge into one master profile",
      "Gemini parses a pasted job post into must-have and nice-to-have keywords",
      "A deterministic matcher splits them into what the profile proves and what it lacks",
      "Gemini rewrites the resume, and code checks every bullet against the profile items it cites",
      "LaTeX to open in Overleaf, with an estimated ATS match that shows its working",
    ],
    repo: "https://github.com/SamisDone/OurJob",
    live: "https://ourjob-kappa.vercel.app/",
    liveLabel: "Try the demo",
    shot: "/shots/ourjob.jpg",
    shotAlt:
      "The OurJob front page, Tailored resumes and fresh remote jobs, every morning, beside a tailored resume's estimated ATS match of 79 out of 100 with its required keywords counted.",
    problem:
      "Tailoring a resume to every job by hand is slow, and asking an LLM to do it gets you the job's requirements pasted in as experience you do not have. Finding the jobs is its own chore: the good remote listings are spread over companies' own career pages and remote job boards.",
    approach: [
      {
        lead: "The model writes and code decides",
        text: "A job post is parsed into keywords, and a deterministic matcher, with word boundaries and tech context so Java never matches JavaScript, splits them into what the profile proves and what it lacks.",
      },
      {
        lead: "Every bullet is checked",
        text: "After Gemini rewrites the resume, a validator compares each bullet with the profile items it cites: each number and tool must come from them, no run of words may be copied from the job post, and a keyword the profile lacks may not appear at all. Failing bullets go back to the model at most twice, then fall back to the original wording or are dropped, and the screen lists what was removed and why. Every LLM output is validated with Zod.",
      },
      {
        lead: "A score that shows its working",
        text: "The ATS match is labelled an estimate and built from weighted, explainable parts: keyword coverage, placement, title, and parseability.",
      },
      {
        lead: "Fresh jobs every day",
        text: "A daily GitHub Actions run reads companies' own job boards on Greenhouse, Lever, Ashby, Workable, SmartRecruiters and Recruitee, or the job data their careers pages publish for search engines, and remote boards such as Himalayas, Remote OK, We Work Remotely and Hacker News' Who is hiring threads. It keeps posts from the last 7 days that are open to where you live, prefers the company's own copy of a job found twice, and scores each against the profile.",
      },
      {
        lead: "The profile stays yours",
        text: "A newer resume can be uploaded at any time: the app lists what is new, changed or missing and saves only the changes you tick. Everyone signs in with Google and brings their own free Gemini key, stored encrypted, so a resume goes to Google under its owner's account and the deployment pays nothing.",
      },
    ],
    outcome:
      "Live, with a demo that needs no account: it tailors a made-up engineer's resume to any pasted job post. The daily search checks about 130 companies' own job boards. 597 unit tests and 69 Playwright end-to-end tests run in CI on every push, axe finds no WCAG 2.2 AA violations on any page, and Lighthouse scores every page 95 to 100 for performance. The README walks through self-hosting it on free plans in about 45 minutes.",
  },
  {
    /**
     * NASA Space Apps Challenge 2026, challenge 14 (Earth Information
     * Jukebox), as Team PTSD. The repository is PratikDev's, but by commits
     * the largest share is hers: 273, the most on the team (the total keeps
     * growing with a data bot's daily refreshes). The
     * team plan (docs/TEAM_BUILD_PLAN.md) splits it into four lanes, and she
     * owned L3, Interface and Accessibility; her commits are scoped L3, i18n,
     * low-vision, turntable and a11y. The sound engine (L2) is PratikDev's,
     * and the SVS official records, the data work and most of the braille
     * are prism-rkive's. None of those are claimed below. Every figure is the
     * README's.
     */
    slug: "bloop",
    title: "Bloop",
    kind: "Hackathon build",
    year: "2026",
    summary:
      "Plays NASA's ocean temperature and rainfall imagery as live sound, so people who cannot see the maps can explore them by ear, by keyboard or in braille.",
    stack: ["Next.js", "TypeScript", "Web Audio", "TanStack Router"],
    role: "Interface and accessibility",
    team: true,
    myPart:
      "I owned the interface and accessibility, with the most commits on the team: the pages and their layout down to a 320px phone, Listen's keyboard-driven map, which a screen reader announces once per move, and its controls, Then vs Now and its charts, the storm time-lapse and the guided tour, captions and Describe mode, the low-vision themes, much of the Turntable, and Bangla for every string. The sound engine and the NASA records are my teammates' work.",
    flow: [
      "The frame NASA's Earth Information Center is showing: ocean temperature and the latest half-hourly rain",
      "Each pixel's colour read back into its value on the frame's own colour bar",
      "Values checked against NASA's source data before a frame ships",
      "A written rule turns each value into pitch, rain density and left or right",
      "Live sound under the needle, with a caption, a spoken value and braille",
    ],
    repo: "https://github.com/PratikDev/bloop",
    live: "https://bloop-ptsd.pages.dev/",
    liveLabel: "Open the jukebox",
    shot: "/shots/bloop.jpg",
    shotAlt:
      "The Bloop home page, Hear Earth's ocean and rain, beside a jukebox framing a globe of NASA's ocean temperature frame for 25 Nov 2026.",
    problem:
      "NASA's Earth Information Center publishes its views of the planet as pictures, which leaves out anyone who cannot see them. The Space Apps challenge asked for an Earth jukebox: the same frames, turned into sound as they play. A sonification is only worth trusting if the sound is what NASA measured, not a mood laid over a picture.",
    approach: [
      {
        lead: "It reads the frame on screen",
        text: "Not a separate dataset: each pixel's colour goes back through the frame's own colour bar to the value it stands for. Those values are checked against NASA's source data, with the measured error shown.",
      },
      {
        lead: "Every sound rule in one file",
        text: "The app explains each one in words.",
      },
      {
        lead: "One reading, five ways",
        text: "It reaches the listener as sound, a caption, speech, braille and a low-vision view.",
      },
      {
        lead: "One focusable map",
        text: "It is driven from the keyboard, so a screen reader hears each move once. Every string is in English and Bangla.",
      },
    ],
    outcome:
      "First runner-up in the Chattogram round of NASA Space Apps Challenge 2026, as Team PTSD. Deployed and free to use in a browser, with the ocean values checked against NASA MUR SST at a 0.31 degree median error and the data refreshed every day.",
  },
  {
    /**
     * The year is the store listing's creation date, which the listing page
     * carries in its data: 11 March 2026 in Dhaka, the day v1.2 was packaged.
     * TabSaver's is 28 October 2025.
     */
    slug: "riphours",
    title: "RIPHours",
    kind: "Chrome extension",
    year: "2026",
    summary: `A Chrome time tracker that makes zero network requests, because most trackers send your whole browsing history to a server. ${storeInstalls("riphours")}.`,
    metaDescription: `A Chrome time tracker that makes zero network requests, because most trackers send your whole browsing history to a server. ${chromeStore.riphours.installs} installs.`,
    figureNote: storeNote,
    stack: ["JavaScript", "Chrome APIs", "Storage Sync"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/RIPHours",
    live: "https://chromewebstore.google.com/detail/riphours/iagjeekneaalapjnnofnifleaiondbbb",
    liveLabel: "Chrome Web Store",
    shot: "/shots/riphours.jpg",
    shotAlt:
      "Three RIPHours panels: time breakdown by site, daily limits, and settings.",
    problem:
      "Most browser time trackers send your whole browsing history to a server you cannot inspect. That is a steep price for a bar chart.",
    approach:
      "The extension makes zero network requests. Your tracked sites, limits and settings sync across devices through Chrome's own storage (chrome.storage.sync) instead of a backend, while your time history stays on the device, the clock pauses when you go idle so the totals stay honest, and a site limit is a hard block rather than a reminder you can dismiss.",
    outcome: `${storeFigure("riphours")}. The zero-request claim is the kind you can check yourself in the network panel.`,
  },
  {
    /**
     * From the repository's own README and history: 24 of 24 commits are
     * hers. Every figure below is the README's: the 99.4% conjunct coverage
     * over 28.0 million words of Bangla Wikipedia, the one-hour deletion, and
     * the OFL licence on the fonts it makes.
     */
    slug: "kakertheng",
    title: "Kaker Theng",
    kind: "Handwriting to font",
    year: "2026",
    summary:
      "Turns handwriting, drawn in the browser or a photographed template, into a Bangla and English font that shapes vowel signs and conjuncts correctly.",
    stack: ["Python", "FastAPI", "Next.js", "HarfBuzz", "fontTools", "OpenCV"],
    role: "Solo developer",
    flow: [
      "Draw each letter in the browser, or photograph a printed template",
      "Strokes are widened and merged; a photo is straightened by its ArUco corners and traced",
      "One transform puts every letter on the same baseline and headline",
      "Shaping decides which glyph each letter fills in Noto Sans Bengali's layout tables",
      "Conjunct parts and spacing are derived from the letters you drew",
      "A TTF and WOFF2 to download, with a font sheet and a share card",
    ],
    repo: "https://github.com/SamisDone/Kaker-Theng",
    live: "https://kaker-theng.web-applications.workers.dev/",
    liveLabel: "Make a font",
    shot: "/shots/kakertheng.jpg",
    shotAlt:
      "The Kaker Theng start page in Bangla, on ruled khata paper, with a button to start drawing.",
    problem:
      "Bangla is not written in the order it is typed. A vowel sign typed after its letter can be written before it or split around it, a ra before a hasanta climbs on top of the next letter, and conjuncts fuse two or three letters into one shape. A font that only maps each key to a picture of a letter gets all of this wrong.",
    approach: [
      {
        lead: "Noto's shaping, your outlines",
        text: "The font keeps Noto Sans Bengali's shaping tables and replaces only the outlines and widths with yours, so HarfBuzz, and every browser and word processor, shapes it correctly: the reordering, reph, phala and conjuncts come out exactly as they do for Noto. Which glyph each drawn letter fills is decided by shaping, not by hardcoded glyph names.",
      },
      {
        lead: "Conjuncts from your own letters",
        text: "Their parts are cut from what you drew, and each kind of cut is kept only if it reproduces Noto's letters when replayed on them.",
      },
      {
        lead: "Paper works too",
        text: "A photographed template is straightened by its ArUco corners in OpenCV and traced.",
      },
      {
        lead: "Spacing from your ink",
        text: "The 200 most common clusters are shaped with the new font and widened where they collide.",
      },
      {
        lead: "Nothing kept",
        text: "There are no accounts and no database, and drawings are deleted after an hour.",
      },
    ],
    outcome:
      "Deployed and free to use on a phone or a computer. A finished font, with every cell filled, renders 99.4% of the consonant clusters in 28.0 million words of Bangla Wikipedia, and the fonts it makes are released under the SIL Open Font License.",
  },
  {
    /**
     * A desktop app, so there is no page to capture: the shot is the
     * README's own screenshot of the results screen, cropped to 16:10 from
     * the top. All 37 commits are hers. The 99 tests are the #[test]
     * functions in crates/engine and src-tauri/src, which CI runs on Windows
     * and Linux. The timing is the stress run recorded in docs/testing.md.
     */
    slug: "fileverge",
    title: "Fileverge",
    kind: "Desktop app",
    year: "2026",
    summary:
      "A desktop app for Windows and Linux that checks whether a copy, such as a backup, really matches its original, and gives every difference a reason.",
    stack: ["Rust", "Tauri 2", "React", "TypeScript", "SQLite"],
    role: "Solo developer",
    flow: [
      "Choose two folders or two files, and a preset: General, Backup verification or Developer project",
      "Both sides are listed read-only, links are never followed, and entries are paired by relative path",
      "Files of the same size are read in 256 KiB chunks and hashed with SHA-256, a few pairs at a time",
      "Every file gets a status and a reason, and one sentence gives the verdict",
      "The results are kept in a local SQLite history and export as an HTML or CSV report",
    ],
    repo: "https://github.com/SamisDone/Fileverge",
    live: "https://fileverge.pages.dev/",
    liveLabel: "Download it",
    shot: "/shots/fileverge.jpg",
    shotAlt:
      "Fileverge's results for a backup check of a Documents folder. The verdict reads: the backup does not match the original, 1 file could not be compared, 3 different, 6 missing from the backup. Below are status filters with counts and a table of every file with its status, sizes, dates and the reason for its status.",
    problem:
      "Copying files is easy; knowing the copy is complete is not. A backup drive can be missing everything added since last month, a copy can stop halfway through a large video, and a file another program had open may not have been copied at all. Names, sizes and dates can all look right while the contents are wrong.",
    approach: [
      {
        lead: "Contents, not names",
        text: "It reads both copies and calls a file identical only when their SHA-256 hashes match.",
      },
      {
        lead: "A reason for everything else",
        text: "Different, missing, locked, permission denied, or changed while being read, caught by checking a file's size and timestamp before and after hashing. It never writes to either folder.",
      },
      {
        lead: "The engine is its own crate",
        text: "It is standalone Rust, and the interface only displays its results. Every sentence explaining a result is written once, in the engine, so an exported report says what the screen said, and the results table and the text diff fetch only the rows they show.",
      },
      {
        lead: "Little reach, no tracking",
        text: "The file system, the clipboard and the shell are reachable only through a small set of Rust commands. There is no account, no server and no telemetry: it goes online only to check for a new version, and only if the user allows it, and installs an update only after verifying its signature.",
      },
    ],
    outcome:
      "Released as version 0.2.1 for Windows 10 and 11 (a setup program) and for Linux (a deb and an AppImage), with each file's SHA-256 checksum on the download site, and it installs its own signed updates. In a stress run it compared 100,000 files (5 GB) in 4.3 seconds on a warm cache, using 208 MB of memory. 99 Rust tests, including end-to-end comparisons of real temporary folders, run with clippy on Windows and Linux in CI.",
  },
  {
    /**
     * All 69 commits are hers. The shot is the last frame of the README's
     * recording of two partners ordering the same 5 ladders, with its grey
     * ground extended to 16:10. The demo login is printed on the live login
     * page. Test counts are from the CI run on f93e173 (29 Dec 2026): 46 in
     * pytest, 15 front-end unit tests, and 24 in Playwright, which reports 26
     * because it counts the two logins that set up the others.
     */
    slug: "holdfast",
    title: "Holdfast",
    kind: "Ordering API",
    year: "2026",
    summary:
      "An ordering API that never sells stock it does not have: of 20 orders placed at once for the last 5 units, exactly 5 are accepted.",
    stack: ["Django", "Django REST Framework", "PostgreSQL", "Celery", "Redis", "Next.js", "TypeScript", "Docker"],
    role: "Solo developer",
    flow: [
      "A partner logs in to the Next.js site and orders, or calls the API with a token",
      "The product rows are locked, always in id order, and only then is the free stock counted",
      "Enough stock holds the units for 15 minutes; if any item is short, the whole order gets a 409",
      "Confirming takes the units out of stock once, however many times it is sent",
      "Celery makes the PDF invoice, and marks holds that ran out as expired",
    ],
    repo: "https://github.com/SamisDone/holdfast",
    live: "https://p01--holdfast--vt7f976qdfrm.code.run/",
    liveLabel: "Try the demo",
    shot: "/shots/holdfast.jpg",
    shotAlt:
      "Two partners after ordering the last 5 ladders at the same moment. Bob's order is held, with 14:57 left to confirm it. Alice's page says that nothing was ordered, because 0 are available.",
    problem:
      "When many partners order the last few units at the same moment, checking the stock and then saving the order can accept them all and sell units that do not exist. Each request reads the same free stock before any of the others has saved.",
    approach: [
      {
        lead: "Lock, then count",
        text: "Placing an order locks its product rows in PostgreSQL and only then counts what is free, so the next order waits and its count includes the hold made just before it. Locks are always taken in id order, so two orders for the same products cannot wait on each other forever.",
      },
      {
        lead: "Holds that end on time",
        text: "A hold lasts 15 minutes and stops counting the moment it runs out, without waiting for the task that marks it expired. The countdown on the page runs from the server's time, so a wrong clock on the partner's computer does not change it.",
      },
      {
        lead: "Invoices that survive an outage",
        text: "They are made in the background: if Redis is down when an order is confirmed, the confirmation still succeeds and a task that runs every five minutes queues the missing invoice. Running the invoice task twice still makes one invoice.",
      },
      {
        lead: "Partners kept apart",
        text: "A partner who asks for another partner's order gets a 404, because a 403 would say that it exists. The site keeps the login token in a cookie that scripts on the page cannot read.",
      },
    ],
    outcome:
      "Live on Northflank, with a demo account shown on the login page. A command in the repository shows what the lock does: with it, 20 simultaneous orders for 5 units end in 5 accepted and 15 refused; with it switched off, all 20 are accepted and the product is oversold by 15. Every push runs 46 Django tests, 15 front-end unit tests and 24 browser tests, one of which has two browsers order the last units at the same moment.",
  },
  {
    slug: "tabsaver",
    title: "TabSaver",
    kind: "Chrome extension",
    year: "2025",
    summary: `Saves a working session as a snapshot that keeps its tab groups, which bookmarks flatten, and restores it in one click. ${storeInstalls("tabsaver")}.`,
    metaDescription: `Saves a working session as a snapshot that keeps its tab groups, which bookmarks flatten, and restores it in one click. ${chromeStore.tabsaver.installs} installs.`,
    figureNote: storeNote,
    stack: ["JavaScript", "Chrome APIs"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/TabSaver-New",
    live: "https://chromewebstore.google.com/detail/tabsaver/emjeegpjecaljggipjdaofmlkoolikdk",
    liveLabel: "Chrome Web Store",
    shot: "/shots/tabsaver.jpg",
    shotAlt: "The TabSaver panel listing a saved session and its tab count.",
    problem:
      "Closing a window full of research tabs loses the shape of the work, not just the URLs. Bookmarking flattens the grouping that made them useful in the first place.",
    approach:
      "A working session is saved as a snapshot that keeps its tab groups, which bookmarks flatten, and restores in one click, so the workspace comes back the way it was. Sessions are named, searchable and exportable, which is what makes it usable past the first week.",
    outcome: `Published in October 2025: ${storeFigure("tabsaver")}.`,
  },
  {
    /**
     * Client work, all 16 commits hers. The repository is private, so there is
     * no Code link. The live URL is the client's own deployment, given by the
     * owner on 2026-12-26. The page still carries sample reviews, a sample
     * customer count and a sample phone number, so none of those are quoted.
     */
    slug: "fastlane",
    title: "Fast Lane Financials",
    kind: "Client work",
    year: "2026",
    summary:
      "A landing page in English and French for a Canadian company that sells financial education plans, with a picker to compare its five plans.",
    stack: ["React", "TypeScript", "Vite", "Cloudflare Workers"],
    role: "Web developer, freelance",
    live: "https://fast-lane-financials.qn-ef.workers.dev/",
    liveLabel: "Open the site",
    shot: "/shots/fastlane.jpg",
    shotAlt:
      "The Fast Lane Financials landing page: a headline about learning about money, over a city expressway at dusk with gold light trails.",
    problem:
      "The company sells five education plans that differ in price, number of payments and cashback, to customers who read English or French. The numbers have to be easy to compare, and they have to be the same in both languages.",
    approach: [
      {
        lead: "One page per language",
        text: "English at the root and Canadian French at /fr/, each with its own title and description for search engines.",
      },
      {
        lead: "A plan picker",
        text: "It shows one plan at a time with its cashback, starting price and number of payments.",
      },
      {
        lead: "The two languages cannot drift",
        text: "The plan figures live in one file that both read, and every other text sits in a typed copy file per language, so a missing French text fails the build and a test fails if any number differs between the two.",
      },
      {
        lead: "Motion with an off switch",
        text: "Behind the headline, headlights and tail lights move along the road in the photo, with a button to pause them.",
      },
      {
        lead: "Easy to hand over",
        text: "The client can change the plans, contact details and wording without touching a component.",
      },
    ],
    outcome:
      "Deployed on Cloudflare Workers as static files, in both languages, at the address the client uses.",
  },
  {
    slug: "pierra",
    title: "PIERRA",
    kind: "Client work",
    year: "2025",
    summary:
      "A bilingual site for a Montreal exterior design firm. My first paid engagement.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    role: "Frontend developer, freelance",
    repo: "https://github.com/SamisDone/Pierra",
    live: "https://pierrafinal.vercel.app/",
    liveLabel: "Open the site",
    shot: "/shots/pierra.jpg",
    shotAlt: "The PIERRA homepage for a Montreal exterior design firm.",
    problem:
      "The firm sells into a market where English and French customers are equally common, so a translated afterthought would have quietly cost them half their audience.",
    approach:
      "One scrolling page, French by default with English one click away. Almost every string lives in one typed English dictionary, so a missing string is a type error rather than a blank space. French comes in two layers: Google Translate in the browser, and hand-written overrides deep-merged on top wherever the wording matters, such as the tagline and the service names.",
    outcome:
      "Delivered end to end in both languages, from brief to deployed site. My first paid engagement.",
  },
  {
    /**
     * A desktop app, so there is no page to capture: the shot is the
     * README's own screenshot of the running app, cropped to 16:10 from the
     * top. All 48 commits are hers. The 94 tests are the #[test] functions in
     * src-tauri/src, which the release workflow runs, with clippy, before it
     * builds the installers.
     */
    slug: "parked",
    title: "Parked",
    kind: "Desktop app",
    year: "2026",
    summary:
      "A desktop app for Windows and Linux that saves where you stopped on a piece of work, so you can pick it up without rebuilding the context.",
    stack: ["Rust", "Tauri 2", "React", "TypeScript", "SQLite"],
    role: "Solo developer",
    flow: [
      "Ctrl+Alt+Shift+P brings Parked forward from any app, and Ctrl+N parks a task",
      "A title, where you stopped, what's next, and the files, folders and links you had open",
      "The React interface calls a typed Rust command, which validates the input first",
      "One local SQLite database, with versioned migrations; files are kept as references, never copies",
      "Resume opens each one in its own app, and a file that moved is marked Not found until you locate it",
    ],
    repo: "https://github.com/SamisDone/Parked",
    live: "https://parked2811.pages.dev/",
    liveLabel: "Download it",
    shot: "/shots/parked.jpg",
    shotAlt:
      "Parked's task list in the Windows 11 style: a Park a task button, and task cards each showing the title, the next action, the status and when it was last updated, with a Resume button.",
    problem:
      "Work rarely finishes in one sitting, and stopping is the easy part. Starting again means remembering what you were doing, finding the files and pages you had open, and working out what you had already ruled out. People patch this together with sticky notes and forty browser tabs, because a task manager asks for more structure than an interruption deserves.",
    approach: [
      {
        lead: "Only the stopping point",
        text: "A note on where you are, the very next thing to do, and the files, folders and links you need. It keeps references to your files and never moves, copies or deletes them.",
      },
      {
        lead: "A Rust core behind the interface",
        text: "It is a Tauri 2 app, and the React interface never touches the database: every read and write goes through a typed Rust command that validates it first.",
      },
      {
        lead: "Data that survives updates",
        text: "Tasks live in one local SQLite database whose schema is versioned and migrated in place, and an older Parked refuses to open a database written by a newer one rather than risk damaging it.",
      },
      {
        lead: "One shortcut from any app",
        text: "It waits in the system tray behind Ctrl+Alt+Shift+P by default, because a global shortcut takes its keys from every app and Ctrl+Shift+P is VS Code's command palette. Where Linux cannot do something, such as a global shortcut under Wayland, Settings says so instead of showing an option that does nothing.",
      },
      {
        lead: "Offline",
        text: "There is no account, no server and no telemetry.",
      },
    ],
    outcome:
      "Released as version 0.2.2 for Windows 10 and 11 (a setup program and an MSI) and for Linux (a deb and an AppImage), with each file's SHA-256 checksum on the download site. Pushing a version tag runs clippy with warnings as errors and 94 Rust tests, then builds every installer on GitHub Actions.",
  },
  {
    /**
     * Renamed from FinPulse, and rewritten rather than retitled: the MySQL
     * coursework app became a PostgreSQL one with its own PDF engine, its own
     * SMTP client and a test suite. The old repository URL redirects here.
     */
    slug: "sixpence",
    title: "Sixpence",
    kind: "Personal finance app",
    year: "2026",
    summary:
      "Budgets and savings goals without a bank login, with budgets that show what is left per day against the same day last month.",
    stack: ["PHP 8", "PostgreSQL", "Chart.js", "Docker"],
    role: "Solo developer",
    flow: [
      "Every request enters through one file, public/index.php",
      "The router resolves a clean URL to a single page handler",
      "Session, CSRF token and ownership checked before any write",
      "Post, redirect, get, so a refresh never posts twice",
      "Schema migrations run on the first database connection",
    ],
    repo: "https://github.com/SamisDone/SixPence",
    live: "https://sixpence.web-applications.workers.dev/",
    liveLabel: "Open the app",
    shot: "/shots/sixpence.jpg",
    shotAlt:
      "The Sixpence budgets page: three active budgets with a marker for where an even pace would be today, one flagged as spending fast, and a past month that went over.",
    problem:
      "Finance apps want a bank login before they will show you anything, and the mid-month figure they show you is usually flattering: a running total this month set against a finished one last month, which always reads as progress. The honest alternative, a spreadsheet, tells you what you spent and never whether you are on pace to overspend.",
    approach: [
      {
        lead: "No bank login",
        text: "Everything is entered by hand, so there is no bank connection to trust and nothing to leak.",
      },
      {
        lead: "Budgets that know the date",
        text: "They show what is left per day, and compare this month to the same day last month, not to last month's finished total, which always flatters.",
      },
      {
        lead: "No back-end dependency to audit",
        text: "It is PHP 8 with no framework and no Composer packages: one entry point, prepared statements throughout, CSRF tokens on every form, five failed sign-ins locking an account for fifteen minutes, and a PDF exporter and SMTP client written from scratch.",
      },
      {
        lead: "Works without JavaScript",
        text: "The interface still does its job with it switched off.",
      },
    ],
    outcome:
      "Deployed and open to sign up for, with twelve display currencies, CSV and PDF export, and email and in-app alerts. A 70-test suite covers the money arithmetic, recurrence, migrations and the security properties, and runs against PHP 8.1 through 8.4 and PostgreSQL 16 on every push.",
  },
  {
    slug: "resumeforge",
    title: "ResumeForge",
    kind: "Free tool",
    year: "2025",
    summary:
      "A resume builder with live preview and in-browser PDF export. No account, no upload.",
    stack: ["React", "Tailwind CSS", "React Router", "react-pdf"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/ResumeForge",
    live: "https://resumeforge-sam.netlify.app/",
    liveLabel: "Open the tool",
    shot: "/shots/resumeforge.jpg",
    shotAlt: "The ResumeForge landing page for a free browser-based resume builder.",
    problem:
      "Most online resume builders ask for an account before you can download anything, and some keep your work history on their servers.",
    approach:
      "Six sections, one step at a time, with a live preview beside the form. Editing and preview render from the same state, and each of the three templates has a matching PDF layout drawn with react-pdf, so the download is real text that looks like the preview. Work is saved to local storage as you type and the PDF is built on your machine: no account, no upload, and no copy of your resume on someone else's server.",
    outcome: "Deployed and free to use, with no sign-up in the way. Released under the MIT License.",
  },
  {
    slug: "medihub",
    title: "MediHub",
    kind: "AI healthcare platform",
    year: "2026",
    summary:
      "Hospital management with Gemini-written summaries of medical reports and three separate roles.",
    stack: ["React", "Node.js", "Firebase", "Supabase", "Gemini API"],
    role: "Full-stack developer",
    team: true,
    // 18 of the 21 commits are hers; the teammate's three set up Firebase
    // and the first dashboards.
    myPart:
      "18 of the 21 commits are mine: Gemini 2.5 support with fallback between models, moving the AI proxy to a Vercel serverless function for deployment, payment fixes, and the codebase guide.",
    flow: [
      "Sign-in through Firebase Auth",
      "Session resolves to admin, doctor or patient",
      "Role picks the routes and the reads allowed",
      "Uploaded report goes to Gemini with a structured prompt",
      "Summary of findings, tests and recommendations",
    ],
    repo: "https://github.com/SamisDone/AI-Powered-Hospital-Management-System",
    live: "https://ai-powered-hospital-management-syst.vercel.app/",
    liveLabel: "Open the demo",
    shot: "/shots/medihub.jpg",
    shotAlt: "The MediHub landing page, showing the hospital's AI triage product.",
    problem:
      "Admins, doctors and patients all need the same hospital records, but each should see a different slice of them. And a medical report is written for specialists, so a patient reading their own, or a doctor going through a new patient's history, has to wade through the whole document to find what matters.",
    approach:
      "Every session resolves through Firebase Auth to one of three roles, and the role decides both the route tree the user gets and the reads they are allowed to make. An uploaded report goes to the Gemini API with a structured prompt that returns its key findings, results against their reference ranges and recommendations, so patients and doctors read a short summary before the full record. Models are tried in order, so one being unavailable does not break the feature, and a server-side proxy is the fallback after that.",
    outcome:
      "Deployed and publicly reachable, with a separate workspace for each role. The hosted demo has no Gemini key set, so the report summaries work only when you run it with your own.",
  },
  {
    slug: "greenlight",
    title: "Greenlight",
    kind: "Hackathon build",
    year: "2026",
    summary:
      "Lets a robotics team test a motion change on a 3D arm in the browser, driven six ways through one safety-gated pipeline, before it reaches real hardware.",
    stack: ["Next.js", "Three.js", "TypeScript", "Zustand", "Gemini API"],
    role: "Lead developer",
    team: true,
    // From the commit history: 57 of 62 commits, every pipeline module and
    // input path. The teammate's commits are the electrical schematic and the
    // architecture write-up.
    myPart:
      "I wrote all of the software, 57 of the 62 commits: forward and inverse kinematics, the safety gate, the planner and executor, and every input path from the joystick to agentic voice control. A teammate drew the electrical schematic.",
    flow: [
      "Six inputs: joystick, keyboard, voice keyword, voice agent, PIN entry, natural language",
      "One MotionCommand",
      "Inverse-kinematics planner",
      "Safety gate validates the move",
      "Executor animates the arm",
    ],
    repo: "https://github.com/SamisDone/GreenLight-IUT-Techathon-Hackathon",
    live: "https://greenlight-ptsd.vercel.app/",
    liveLabel: "Open the simulator",
    shot: "/shots/greenlight.jpg",
    shotAlt:
      "The Greenlight control suite mid-run: the 3D robot arm moving between keys as it enters the PIN 1536, with key 1 verified, beside jog control, voice input and live joint readouts.",
    problem:
      "Vantage Robotics tests every software change on a real arm, which is slow, risky and expensive. A motion change should be provable before hardware is involved at all.",
    approach:
      "Six inputs, joystick, keyboard, voice keywords, a Gemini voice agent, autonomous PIN entry and natural language, all become one MotionCommand and run through one pipeline: an inverse-kinematics planner, a safety gate that validates the move, then an executor that animates it. It is one pipeline triggered six ways rather than six features bolted together, so no input can skip the gate.",
    outcome:
      "Finalist at IUT Techathon 2026. Built for the competition and deployed, drivable in a browser with no hardware in the loop, alongside a Wokwi hardware simulation.",
  },
  {
    /**
     * Her own account, but a four-person team, so `role` and `myPart` both
     * matter here. 18 of the 48 commits are hers and they name what she did:
     * "Implement LLM interpreter and guardrail validator (role B)". The
     * optimizer is prism-rkive's, the scaffolding and CI are PratikDev's, and
     * the final validator is altafur-fuad's. None of those are claimed below.
     */
    slug: "dimsum",
    title: "DimSum",
    kind: "Hackathon build",
    year: "2026",
    summary:
      "Turns a campus operator's plain-English notes into the cheapest 24-hour power plan that breaks no rules.",
    stack: ["Bun", "TypeScript", "Gemini API", "HiGHS", "Zod"],
    role: "Interpreter and guardrails",
    team: true,
    myPart:
      "I built stages two and three: the Gemini call that turns each note into a structured directive, and the deterministic guardrail layer that repairs or discards what comes back. That includes the retry ladder and the regex fallback for when the model is rate limited, and the extractor cases for notes that wrap past midnight or mix units. Dropping the thinking config cut median model latency from about 5.7 seconds to 2.3 without costing accuracy.",
    flow: [
      "Energy data and operator notes, checked against a Zod schema",
      "Gemini turns each note into a flat, structured directive",
      "Guardrails repair the unsafe ones and discard the rest",
      "HiGHS solves a linear program for the cheapest legal plan",
      "A second validator replays all twelve checks independently",
      "Totals recomputed from the hourly plan, never carried over",
    ],
    repo: "https://github.com/SamisDone/DimSum-BUP-CSE-Fest-Preli-Team-PTSD",
    live: "https://dimsum.web-applications.workers.dev/",
    liveLabel: "Open the console",
    shot: "/shots/dimsum.jpg",
    shotAlt:
      "The DimSum operator console, showing its six named pipeline stages above a scenario ready to run.",
    problem:
      "A campus operator writes notes in plain English, and only some of them are instructions: one says solar will drop to 20 percent after lunch, the next says the cafeteria menu changes tomorrow. Acting on the wrong one is expensive. Handing the whole job to a language model is worse, because what comes back is a plausible schedule that quietly violates a battery reserve.",
    approach:
      "Six stages, each one distrusting the stage before it. The model never writes the schedule; it only emits flat fields, never a nested object, so a malformed response cannot reach the solver, and the guardrails assemble the structure themselves rather than taking the model's word for whether a directive even applies. A linear program decides the plan, and a final validator written from the problem statement rather than copied from the optimizer replays every check on the result. Where the program is infeasible, the softest families of directive are dropped in order until it is not.",
    outcome:
      "Deployed and runnable on the organisers' published scenarios, all ten reproducing the reference cost exactly, with 22 of 22 guardrail tests, 18 of 18 extractor tests and 53 unit tests across the optimizer and validator.",
  },
];

/**
 * The next tier, after `featured` in the /work index, each with its own case
 * study. Everything here is either team work where her share
 * is small or not visible in the commits, or work with no page to open: solo
 * work that is not deployed, or a service that only answers requests.
 */
export const notable: Project[] = [
  {
    /**
     * RUET CSE Fest 2K27, as team curl-marx, four people. The repository is
     * PratikDev's. Her commits are Part B: src/facts.ts, src/evaluate.ts,
     * src/subjects.ts, src/time.ts, their tests, scripts/replay.mjs and most
     * of the README. The Durable Object, sequencer and money pipeline are
     * PratikDev's and the compiler is walee94's; neither is claimed below.
     * The 245 tests were run on 2026-12-26. No placing is stated, because the
     * repository does not give one. The live URL is a JSON service with no
     * page to capture, so the panel shows figures from the README.
     */
    slug: "nightwatch",
    title: "Night Watch",
    kind: "Hackathon build",
    year: "2026",
    summary:
      "Compiles a bank's fraud rules from plain English, then answers approve, hold or decline for every payment in a night of events.",
    stack: ["TypeScript", "Hono", "Cloudflare Workers", "Durable Objects", "Workers AI"],
    role: "Rule engine",
    team: true,
    myPart:
      "I built the rule engine: the facts and 49 fraud features a rule can read, such as failed logins in the last 45 minutes, and the evaluator that runs the rules in order and combines their decisions. I also wrote the matcher that maps a rule's wording to one of those features, which the compiler uses as its second opinion, the tests for all three, a script that replays a sample night against the live service, and most of the README. The event sequencer, the money pipeline and the compiler are my teammates' work.",
    flow: [
      "One night's bank events arrive over HTTP, sometimes out of order, twice or not at all",
      "A Durable Object per night puts them back in order and repeats its first answer to a duplicate",
      "The fraud desk's English rules are parsed into condition trees; a model is asked only about a phrase the parser cannot map",
      "Each payment is checked against the balance, then against the rules in force",
      "Approve, hold or decline, with the rules that matched and the facts they read",
    ],
    repo: "https://github.com/PratikDev/curl-marx-night-watch",
    figures: [
      { value: "49", label: "Fraud features" },
      { value: "72", label: "Keywords matched" },
      { value: "100+", label: "Wordings tested" },
      { value: "245", label: "Tests" },
    ],
    figuresSource: { href: "https://github.com/PratikDev/curl-marx-night-watch#tests", label: "Tests in the README" },
    problem:
      "A fraud desk changes its rules during the night and writes them in English. The service has to turn each sentence into something it can run, apply it from that moment on, and keep every account's balance right while events arrive late, twice or never.",
    approach: [
      {
        lead: "A parser first, a model second",
        text: "The rules are compiled by a deterministic parser, so the same sentence always gives the same condition tree. A Workers AI model sees only a subject phrase the parser cannot map, and its answer counts only if it is a keyword from the table.",
      },
      {
        lead: "Features as data",
        text: "The 49 features are one row each for the events counted, the key they share, the time window and the aggregation, and one function computes them all. A missing value makes a condition false rather than an error.",
      },
      {
        lead: "Decisions that explain themselves",
        text: "When several rules match, the most severe decision wins, and every decision comes back with the rules that matched and the facts they read.",
      },
    ],
    outcome:
      "Built for RUET CSE Fest 2K27 as team curl-marx and deployed on Cloudflare Workers, as a service with no web page. 245 tests pass, including both of the organisers' sample rulesets compiled to their published answers.",
  },
  {
    /**
     * The repo is Huntrix_friction, after the team; the product is Unread, and
     * the product is what the card names.
     */
    slug: "unread",
    title: "Unread",
    kind: "Hackathon build",
    year: "2026",
    summary:
      "A reader that will not let you move on until you have shown you understood the last part.",
    stack: ["TanStack Start", "React", "TypeScript", "Claude API"],
    role: "Team build",
    team: true,
    // Her 9 commits on the repository are the theme work.
    myPart:
      "I built the light and dark theme support across the app, replacing hardcoded colours with theme-aware variables on every page.",
    repo: "https://github.com/Seyamalam/Huntrix_friction",
    live: "https://huntrix-friction.vercel.app/",
    liveLabel: "Try the friction",
    shot: "/shots/huntrix.jpg",
    shotAlt:
      "The Unread landing page: AI should stop you from pretending you read.",
    problem:
      "The hackathon theme was friction, where the obvious move is to remove it. Summaries have made it trivial to finish an article without reading it, and nothing in the tooling can tell having read something apart from having skimmed a summary of it.",
    approach:
      "An article becomes a locked reading room. One section opens, and the next stays shut until the reader puts the claim in their own words at a checkpoint, with the model pushing back on a vague answer rather than giving the point away. The completion report is built from what the reader proved, not from what the article said. Friction is the product here rather than a feature bolted onto one, which is the whole argument.",
    outcome:
      "Deployed and open to try, with a public reading room and author-side analytics on top of the checkpoints.",
  },
  {
    /**
     * The repository is not on her account: this is someone else's project
     * that she worked on, which is exactly why `role` is set. A card that
     * links to another person's repo and says nothing about authorship is the
     * reading to avoid.
     */
    slug: "narrativeguard",
    title: "Narrative Guard",
    kind: "AI governance tool",
    year: "2026",
    summary:
      "Audits a draft against a team's own brand rules before it goes out, and says where it breaks them.",
    stack: ["Next.js", "TypeScript", "Convex", "RAG", "Gemini API"],
    role: "Contributor",
    team: true,
    // Her 3 commits on the repository.
    myPart:
      "I built the analytics page: the charts, the filters and the Convex queries behind them.",
    repo: "https://github.com/PratikDev/narrative-guard",
    live: "https://narrative-guard.vercel.app/",
    liveLabel: "Open the app",
    shot: "/shots/narrativeguard.jpg",
    shotAlt:
      "The Narrative Guard landing page, showing its audit dashboard with scored reports.",
    problem:
      "Brand guidelines are a document nobody rereads. By the time a post, an email or a press release is off-message it has usually already been approved by someone going from memory.",
    approach:
      "A team writes its brand constitution once and it is indexed into a RAG namespace, so an audit is scored against the rules that were actually retrieved rather than against whatever the model believes about the brand. The model writes the report and the findings; the score itself is computed in the backend, which is what stops two runs over the same draft from disagreeing. Workspaces carry owner, admin and member roles, and a finished report exports as a PDF.",
    outcome:
      "Deployed and usable, covering social posts, emails, ads, press releases and website copy, with trend analytics across saved reports.",
  },
  {
    /**
     * Another repository that is not on her account, and the one where the
     * label matters most: the commit history names two other people and not
     * her, and the README credits its author. It was Team PTSD's entry to the
     * SciBlitz 2.0 AI hackathon, and her certificate of achievement from that
     * event is on /certificates, so `role` says team member: true, and not a
     * claim to code the history does not show.
     */
    slug: "kilnwatch",
    title: "KilnWatch",
    kind: "Earth observation",
    year: "2026",
    summary:
      "Finds brick kilns across Bangladesh in satellite imagery, then screens each for the rules it looks to be breaking.",
    stack: ["Next.js", "YOLO11-OBB", "TFLite", "MapLibre", "Sentinel-2"],
    role: "Team member, SciBlitz 2.0",
    team: true,
    // No `myPart`: none of the repository's commits are hers, so the history
    // cannot say what she did. It stays off the top six until she does.
    flow: [
      "Sentinel-2 tiles, 128px at about 10m",
      "YOLO11-OBB finds the kiln",
      "RT-DETR validates, ViT reviews context",
      "Rule engine screens against the Brick Kilns Act 2013",
      "Flagged, or marked as needing a human to confirm",
    ],
    repo: "https://github.com/PratikDev/illegal-brick-kiln-detector",
    live: "https://sciblitz-ptsd-ibkd.vercel.app",
    liveLabel: "Open the scanner",
    shot: "/shots/kilnwatch.jpg",
    shotAlt:
      "KilnWatch over Sentinel-2 imagery of Bangladesh, with detection counts and a national replay feed.",
    problem:
      "Illegal brick kilns are a serious air quality problem in Bangladesh and the enforcement bottleneck is not the law, it is knowing where they are. Finding them by inspection means driving to them.",
    approach:
      "Detection and legality are deliberately kept apart. Computer vision finds the kiln, an ensemble of a rotated-box YOLO11, an RT-DETR validator and a ViT context reviewer, working on 128px Sentinel-2 tiles at roughly 10m resolution. A separate rule engine then screens each detection against the measurable parts of the Brick Kilns Act 2013, on location, technology and land use. What needs a human or a government record to confirm is marked as needing one rather than asserted.",
    outcome:
      "Deployed and openable, with 50 georeferenced signals across five priority districts, real TFLite inference behind a Live AI mode, and an A4 evidence brief generated in the browser.",
  },
  {
    slug: "anomlite",
    title: "AnomLite",
    kind: "Deep learning research",
    year: "2026",
    summary:
      "A hybrid model for multiclass crime detection in surveillance video, small enough to run on constrained hardware.",
    stack: ["PyTorch", "MobileNetV2", "LSTM"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/Violence-Detection",
    // A trained model has no interface to photograph. These are its own
    // published results, the same figures the outcome states, shown in the
    // box a screenshot would take rather than leaving that box empty.
    figures: [
      { value: "79%", label: "Accuracy" },
      { value: "0.97", label: "ROC AUC" },
      { value: "0.75", label: "Macro F1" },
      { value: "0.97", label: "Incident recall" },
    ],
    // All four are in the README's results section. It no longer gives a
    // parameter count: the notebook's prose claimed 11 million beside a ROC
    // AUC of 0.99 that the measured run does not show.
    figuresSource: { href: "https://github.com/SamisDone/Violence-Detection#readme", label: "Results in the README" },
    problem:
      "Anomaly detection on surveillance footage usually means a model too heavy to run anywhere near the camera, so the video has to travel to the compute instead.",
    approach:
      "32 frames from each clip go through MobileNetV2 for the spatial features, and an LSTM over the sequence models how they change, which keeps the network small enough for constrained hardware. Trained on the UCF-Crime dataset across 14 classes, from abuse and arson through to normal video. Normal clips outnumber every other class about five to one, so the loss is weighted by inverse class frequency.",
    outcome:
      "Measured on the validation split, which also decided when training stopped, not on a separate test set: 79 percent accuracy and a 0.75 macro F1 across 14 classes, and 0.97 ROC AUC for normal against any incident. As a detector it flagged 392 of 404 incident clips; its weaker side is false alarms, 110 of 375 normal clips.",
  },
];

/**
 * Everything else: coursework, small browser games, and projects with no
 * deployment. Named only on /repositories, so they do not dilute the work above.
 */
export const otherWork: Project[] = [
  {
    slug: "stockmaster",
    title: "StockMaster",
    kind: "Inventory tracker",
    year: "2025",
    summary:
      "An inventory dashboard for a small shop: products, suppliers, stock levels, orders and analytics, running entirely in the browser.",
    stack: ["Next.js", "TypeScript", "Zustand", "Tailwind CSS"],
    // The README credits three students; the commits are a single upload.
    role: "Developer, in a team of three",
    team: true,
    repo: "https://github.com/SamisDone/StockMaster",
    shot: "/shots/stockmaster.jpg",
    shotAlt: "The StockMaster landing page for its inventory management system.",
    problem:
      "A small shop needs to know what is running low, what has been ordered and what is actually selling, and a spreadsheet answers each of those on a different tab.",
    approach:
      "A service layer reads and writes each kind of record in local storage, and one Zustand store per feature shares the result with every page, so the dashboard, the analytics and the tables always show the same numbers. Moving to a real backend means replacing the services; the stores and pages would not change. Completing a purchase adds its items to stock and completing a sale takes them out, and a sale for more than is on hand is refused. Revenue and best sellers count completed sale orders only, so purchases and cancelled orders do not inflate them.",
    outcome: "Working in the browser with no backend: low-stock alerts, purchase and sale orders, supplier reviews, six months of revenue, and admin and user roles.",
  },
  {
    slug: "kandesk",
    title: "KanDesk",
    kind: "Task manager",
    year: "2026",
    summary: "A Kanban board with full CRUD, priorities, filtering and protected routes.",
    stack: ["React", "Tailwind CSS", "TanStack Router"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/KanDesk-A-full-featured-Kanban-task-manager",
    shot: "/shots/kandesk.jpg",
    shotAlt: "The KanDesk landing page above its three-column board.",
    problem:
      "Most Kanban demos stop at dragging a card between three columns and skip everything that makes one usable past the first day.",
    approach:
      "Three columns with counts, create, edit, move and delete with confirmation, colour-coded priority that can be filtered across every column at once, search, and light and dark themes. The board is a reducer over five actions, saved to local storage, and routing keeps it behind a sign-in check; the sign-in is a mock, so the app runs without a server.",
    outcome: "Working board with the full task lifecycle and protected routing in place.",
  },
  {
    slug: "sortnplay",
    title: "SortnPlay",
    kind: "Algorithm visualizer",
    year: "2024",
    summary: "Eight sorting algorithms animated one comparison and swap at a time, with live counts and their complexity.",
    stack: ["Vanilla JS"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/Sorting-Algorithm-Simulator",
    live: "https://sortnplay.netlify.app/",
    liveLabel: "Open the visualizer",
    shot: "/shots/sortnplay.jpg",
    shotAlt: "The SortnPlay sorting visualizer with its controls and bar chart.",
    problem:
      "Sorting complexity is taught as a table of Big-O values, which gives you the answer without ever showing the behaviour behind it.",
    approach:
      "No framework and no animation library. Each algorithm, from bubble sort to counting and radix sort, is an async function that recolours the bars and awaits a short sleep before every comparison and swap, which is what turns an ordinary sort into an animation. Speed, array size and pause are controls, and counters show the comparisons, swaps and elapsed time beside the algorithm's best, average and worst case.",
    outcome: "Deployed and open to try in a browser, with eight algorithms.",
  },
  {
    slug: "pixelart",
    title: "Pixel Art Pad",
    kind: "Drawing tool",
    year: "2026",
    summary: "A pixel grid with pen, eraser and flood fill, exporting straight to an image.",
    stack: ["JavaScript", "Canvas"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/Pixel-Art-App",
    live: "https://pixelartweb.netlify.app/",
    liveLabel: "Open the pad",
    shot: "/shots/pixelart.jpg",
    shotAlt: "The Pixel Art Pad, a drawing grid with a colour palette and tools.",
    problem:
      "Drawing pixel art in a general image editor means fighting antialiasing and a canvas that does not think in cells.",
    approach:
      "No framework and no libraries. The grid is the data structure, the tools write into it directly, and flood fill walks neighbours from the clicked cell. Grid size switches between 16, 24, 32 and 48 squares, and export writes the grid out as an image.",
    outcome: "Deployed, with pen, eraser, fill, four grid sizes and image export.",
  },
  {
    slug: "hangman",
    title: "Hangman",
    kind: "Browser game",
    year: "2026",
    summary:
      "Hangman on nearly 700 words in 25 categories, with the figure drawn a stroke at a time.",
    stack: ["JavaScript", "Local storage"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/HangMan",
    live: "https://hangman-sam.netlify.app/",
    liveLabel: "Play it",
    shot: "/shots/hangman.jpg",
    shotAlt: "The Hangman game board with its letter keyboard and score.",
    problem:
      "A guessing game gives away nothing about how close you are to losing unless the state is visible at a glance.",
    approach:
      "The figure is drawn one stroke per wrong guess, so the remaining margin is the picture rather than a counter. Guesses come from the on-screen keyboard or the physical one, there is a hint for when a word stalls, and the win and loss count persists in local storage.",
    outcome: "Deployed and playable, on 697 words in 25 categories, from animals to space.",
  },
  {
    slug: "glitch",
    title: "Glitch Breach",
    kind: "Browser game",
    year: "2026",
    summary:
      "A cyberpunk typing game: fix corrupted terminal commands before the clock runs out.",
    stack: ["React", "JavaScript", "Local storage"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/GLITCH-BREACH",
    live: "https://glitch-breach-sam.netlify.app/",
    liveLabel: "Play it",
    shot: "/shots/glitch.jpg",
    shotAlt: "The Glitch Breach game screen, a green-on-black terminal interface.",
    problem:
      "Typing games mostly test speed on ordinary prose. Almost none of them make you read what you are typing closely enough to spot what is wrong with it.",
    approach:
      "105 corrupted terminal commands, 35 per difficulty level, and the player has to type the corrected version before the timer runs out. Harder levels have longer commands, more time and a higher multiplier, a streak bonus rewards runs of correct answers, and seconds left add to the score, so speed and accuracy are both worth something.",
    outcome: "Deployed and playable, with three lives per run and a top-ten leaderboard kept in the browser.",
  },
  {
    slug: "task-scheduling",
    title: "Task Scheduling with ML, DL and DRL",
    kind: "Research comparison",
    year: "2026",
    summary:
      "Traditional CPU schedulers benchmarked against learned ones on the same simulated workload.",
    stack: ["Python", "scikit-learn", "TensorFlow", "Jupyter"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/Task-Scheduling-using-Traditional-ML-DL-DRL",
    problem:
      "Learned schedulers are usually reported against their own baselines, which makes it hard to tell whether they beat first-come-first-served by a margin worth the complexity.",
    approach:
      "Six classic algorithms, from FCFS and shortest remaining time first to round robin and preemptive priority, run on simulated workloads. A Random Forest, an SVM and a Keras network learn to pick the best algorithm for a workload from six features, and a DQN agent picks the next task directly. All nine are measured on average waiting time over the same 300 fresh workloads.",
    outcome: "Shortest remaining time first stayed the scheduler to beat. The learned selectors tied with it, because it is the best choice in 165 of 200 test workloads and they learned to almost always pick it, and the DQN agent did not learn a useful policy in 200 episodes.",
  },
  {
    slug: "page-replacement",
    title: "Page Replacement Algorithms",
    kind: "OS algorithms",
    year: "2025",
    summary: "FIFO, LRU and optimal replacement implemented and compared in C++.",
    stack: ["C++"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/Page-Replacement-Algorithms",
    problem:
      "Page replacement is taught as three rules and a hit-rate table, which hides how differently the policies behave on the same reference string.",
    approach:
      "Each policy is its own C++ program that prints the frames after every reference and marks each hit or fault. LRU keeps a linked list in order of use with a hash map into it, so each reference is O(1). Optimal needs to know the future, so it is there as the lower bound.",
    outcome: "On the textbook reference string with three frames: 15 faults for FIFO, 12 for LRU and 9 for optimal.",
  },
  {
    slug: "roundrobin",
    title: "Adaptive Round Robin",
    kind: "OS scheduling simulator",
    year: "2025",
    summary: "A round robin scheduler that picks the next process by remaining time and waiting time, compared with six classic schedulers.",
    stack: ["C++"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/Adaptive-Priority-Round-Robin",
    problem:
      "Round robin is easy to state and hard to feel. A fixed quantum punishes short jobs, and a table of numbers does not show you why.",
    approach:
      "A command-line simulator in C++ with seven algorithms, or all of them on the same input, each printing a Gantt chart and response, waiting and turnaround times. The adaptive variant keeps round robin's quantum but recalculates a priority before every slice, one over the remaining time plus a tenth of the time spent waiting, so short jobs finish quickly and long ones still age their way to the front.",
    outcome: "On the worked example it cut average waiting time by about 28% against plain round robin, keeping a response time close to it.",
  },
  {
    slug: "microops",
    title: "Microops",
    kind: "Hackathon build",
    year: "2025",
    summary: "A slow file download API given S3 storage, CI/CD and observability inside a 24 hour hackathon.",
    stack: ["Hono", "MinIO", "Docker", "OpenTelemetry", "React"],
    role: "Team build",
    team: true,
    repo: "https://github.com/SamisDone/Microops-Hackathon",
    problem:
      "The starting point was a download API whose requests take from 10 seconds to over two minutes, longer than Cloudflare, nginx or a load balancer will hold a request open.",
    approach:
      "MinIO as self-hosted S3 storage, a GitHub Actions pipeline that lints, runs the end-to-end tests and builds the Docker image, and OpenTelemetry traces to Jaeger, Sentry error tracking, Prometheus and Grafana, and a React dashboard. For the long downloads, a design that returns a job ID at once, queues the work for workers, streams progress back and hands out a presigned URL when the file is ready.",
    outcome: "Three of the four challenges built and the fourth designed, in 24 hours. Finalists at the Micro-Ops Hackathon, CUET CSE Fest 2025.",
  },
  {
    slug: "ems",
    title: "Energy Monitoring System",
    kind: "Real-time dashboard",
    year: "2026",
    summary:
      "An office power dashboard and a Discord bot reading the same live backend.",
    stack: ["React", "TypeScript", "Discord API"],
    role: "Contributor",
    team: true,
    // Her 10 commits on the repository.
    myPart:
      "I wrote the documentation, including the bot guide and the hardware section, and the link-preview metadata.",
    repo: "https://github.com/PratikDev/energy-monitoring-system",
    problem:
      "Office power gets audited from a meter reading at the end of the month, which gives you the total and nothing about which light was left on over a weekend.",
    approach:
      "Every light and fan reports into one real-time backend and two clients read it: a dashboard in the browser and a bot in Discord. An alert reaches whoever is already in Discord rather than waiting for someone to think to open a tab.",
    outcome:
      "Dashboard, bot and alerting built against one shared real-time backend. The hosted demo is offline at the moment, so the repo is the thing to read.",
  },
  {
    slug: "rentease",
    title: "RentEase",
    kind: "Property management system",
    year: "2026",
    summary:
      "Properties, units, leases, payments and utilities, with landlords and tenants seeing different halves of it.",
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    role: "Landlord front end",
    team: true,
    // She built Frontend/Landlord, which a teammate uploaded to the shared
    // repository, so its history shows only her 6 commits: the logout fix and
    // the documentation.
    myPart:
      "I built the landlord portal's front end in React and TypeScript: the dashboard, properties, tenants, leases, payments, utilities and analytics. I also fixed the tenant logout redirect and wrote the project and codebase documentation.",
    repo: "https://github.com/maha-shweta/Rent_Ease",
    problem:
      "A landlord and a tenant need the same lease, the same payment record and the same utility bill, and almost none of the same controls over any of them.",
    approach:
      "One schema over properties, units, leases, payments, utilities and announcements, with two portals on top of it. A unit's availability follows from its lease rather than being a field someone remembers to update, which is the kind of thing that goes wrong first in a rental system.",
    outcome:
      "Full-stack system with both portals working over a Postgres schema.",
  },
  {
    slug: "debate-marksheet",
    title: "Debate Marksheet",
    kind: "Tournament tool",
    year: "2025",
    summary:
      "A Bangla adjudicator's marksheet for parliamentary debate that exports the round as an A4 PDF.",
    stack: ["HTML", "JavaScript", "html2pdf"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/Debate-Marksheet-Bangla",
    problem:
      "Inter-departmental rounds are scored on paper, and the adjudicator adds the columns by hand between speeches while the next speaker is already standing up.",
    approach:
      "One HTML file, in Bangla with English alongside, laid out the way the format actually runs: government and opposition, prime minister through whip, the reply speeches, the result and the adjudicators' sign-off. It exports the finished sheet to an A4 PDF, so the record survives the evening without anyone photographing a piece of paper.",
    outcome:
      "Used for inter-departmental rounds. One file, no build step, no install, which is what makes it usable by whoever is adjudicating.",
  },
  {
    slug: "ssis-ssrs",
    title: "ETL and Reporting Pipeline",
    kind: "Data engineering",
    year: "2026",
    summary:
      "An SSIS package that copies a customer table into a backup database, and an SSRS report that lists the customers.",
    stack: ["SSIS", "SSRS", "SQL Server"],
    role: "Solo developer",
    repo: "https://github.com/SamisDone/SSIS-SSRS-ETL-Reporting",
    problem:
      "A small Microsoft BI exercise: move a table between two SQL Server databases with Integration Services, and report on it with Reporting Services.",
    approach:
      "One data flow task with an ADO.NET source and destination copies the customer table from one database into a backup table in another, column for column, with bulk insert where possible. The report reads the customers through a shared data source and lists one row per customer.",
    outcome:
      "Working package and report in two Visual Studio projects, built against SQL Server.",
  },
];

export type Milestone = {
  year: string;
  kind: "Publication";
  title: string;
  venue: string;
  /** Reviewed before acceptance: draws the "Peer reviewed" stamp. */
  peerReviewed?: boolean;
  note: string;
  href?: string;
  /**
   * The full author list in publication order, spelled the way the venue
   * spells it, with `selfIndex` saying which one is me.
   *
   * Printed rather than summarised, because the position is the information.
   * Fourth of six and first of five are different contributions, and a reader
   * given neither assumes the weaker one.
   */
  authors?: string[];
  selfIndex?: number;
  /**
   * The repository the paper points at. The ACL abstract names it, so a reader
   * who wants to reproduce the result should not have to go looking for it.
   */
  code?: string;
};

/** Academic output only. Employment is a separate section. */
export const research: Milestone[] = [
  {
    year: "2026",
    kind: "Publication",
    title:
      "A Machine Learning and Explainable AI-Based Multiclass Police Fraud Prediction Scheme with SHAP Based Interpretability",
    venue: "ICECTE 2026, IEEE",
    peerReviewed: true,
    authors: [
      "M. Chowdhury",
      "J. Islam",
      "Md. A. I. Semon",
      "S. Sarker",
      "M. M. Barua",
      "A. Akter",
    ],
    selfIndex: 3,
    note: "Peer reviewed. SHAP attribution on every prediction, so a flagged case traces back to the features that drove it.",
    href: "https://ieeexplore.ieee.org/document/11429440",
  },
  {
    /**
     * This was filed as a competition placing and nothing else, which sold it
     * short: the system paper is published, peer reviewed, and first author.
     *
     * The link used to go to OpenReview, which stops a visitor at a browser
     * check before showing them anything. The Anthology page is the version of
     * record and carries the DOI.
     */
    year: "2026",
    kind: "Publication",
    title:
      "Still Loading@DravidianLangTech 2026: Telugu Prompt-Style Recovery using Multilingual Transformers",
    venue: "Proceedings of DravidianLangTech, ACL 2026",
    // Shared-task system papers in the workshop's proceedings are reviewed
    // before they are accepted, as the IEEE one is.
    peerReviewed: true,
    authors: [
      "Samonwita Sarker",
      "Isnat Mehrin Sami",
      "Priyontee Mojumder",
      "Arpita Mallik",
      "Hasan Murad",
    ],
    selfIndex: 0,
    code: "https://github.com/priyontee-mojumder/Still-Loading-Prompt-Recovery-for-LLM-in-Telugu",
    note: "First author. Sorting Telugu transcripts into nine communicative styles, comparing four multilingual transformers under focal loss. The MuRIL system placed 7th at 0.1703 macro F1, where chance sits near 0.11.",
    href: "https://aclanthology.org/2026.dravidianlangtech-1.58/",
  },
];

/**
 * What is being worked on now, which a ledger of finished output cannot show.
 * One entry, because there is one.
 */
export const currentResearch = {
  kind: "Undergraduate thesis, in progress",
  title: "Grapheme-aware Bangla and English scene text recognition",
  note: "Reading text off photographs where Bangla and Latin script share a frame. Bangla graphemes are composed rather than laid out one character after the next, so a recogniser that treats a word as a flat sequence gives up the conjuncts.",
};

export type Role = {
  org: string;
  role: string;
  period: string;
  location?: string;
  points: string[];
  /** The receipt for the role, shown as a proof mark beside it. */
  href?: string;
  hrefLabel?: string;
};

export const experience: Role[] = [
  {
    // Every commit on the private repository is hers, all in December 2026.
    org: "Fast Lane Financials",
    role: "Freelance web developer",
    period: "December 2026",
    location: "Canada (remote)",
    href: "https://fast-lane-financials.qn-ef.workers.dev/",
    hrefLabel: "The site",
    points: [
      "Built and deployed a landing page in English and Canadian French for a company that sells financial education plans, in React and TypeScript on Cloudflare Workers, with a picker to compare its five plans.",
      "Kept the two languages in step by design: a missing French text fails the build, and a test fails if any number differs between them.",
    ],
  },
  {
    // From the BdREN-Innovation/Cortex repository: her 47 of the 84 commits on
    // Team A's branch, and her two pull requests. The BDREN crawl, the
    // Crawl4AI crawler and the CUET general-portion builders are teammates'
    // work and are not claimed here. PR #3 is still in review. She leads the
    // team; five people commit to its branch.
    org: "Cortex, BdREN Innovation",
    role: "Team Lead, crawler team (3-week industrial attachment)",
    period: "September 2026",
    location: "Bangladesh",
    // Her own 47 commits on the public repository, filtered by author, rather
    // than the repository root, where the teammates' work is mixed in.
    href: "https://github.com/BdREN-Innovation/Cortex/commits/main/?author=SamisDone",
    hrefLabel: "Cortex on GitHub",
    points: [
      "Led the five-person crawler team for Cortex, a RAG assistant that crawls a website into a vector database and answers questions with citations: split the CUET capture into portions with named owners, and took the team's work through review in its pull requests.",
      "Built the CUET scraper in Python. cuet.ac.bd is a Next.js app whose pages ship no content, so the scraper reads the public JSON API first and falls back to a headless browser only for what the API misses, capturing 735 documents, all 382 faculty profiles and 1,106 linked files.",
      "Traced every document and file back to the page and endpoint it came from, so a citation downstream points at a real source, and added a 26-check verification stage and privacy rules that drop personal fields the site does not show.",
      "Hardened the team's shared crawler after review, with one rate limiter per host across pages, files and robots.txt, a record of every skipped page and failed download, and 13 new tests. Wrote the data guide the knowledge team builds on.",
    ],
  },
  {
    org: "Fleet AI, Inc.",
    // "Generalist" is the contract title and means nothing to a reader on its
    // own, so the work comes first and the title stays in brackets.
    role: "AI evaluation contractor (Generalist)",
    period: "May to August 2026",
    location: "Remote",
    points: [
      "Authored 70+ long-horizon evaluation tasks for agentic AI across simulated enterprise environments, each a multi-step workflow grounded in data that genuinely exists in that environment.",
      "QA-reviewed other contributors' tasks before they shipped, for rubric coverage, action counts and the project's rules, and checked that each was solvable, unambiguous, not a repeat, and correct at the edges where an agent goes wrong.",
    ],
  },
  {
    // Named and worded as the resume has it. One line; the full case study is the
    // second card on /work.
    org: "PIERRA",
    role: "Freelance web developer",
    period: "2025",
    location: "Montreal (remote)",
    href: "https://pierrafinal.vercel.app/",
    hrefLabel: "The site",
    points: [
      "Shipped a bilingual English and French site for an exterior design firm, brief to launch, in Next.js and Tailwind CSS, with copy in one typed dictionary and French hand-written over machine translation where the wording matters.",
    ],
  },
];

export const about = {
  paragraphs: [
    // The extensions, the client site and the two papers are on Home and
    // Research with their receipts; saying them again here, unlinked, made
    // About longer than three phone screens.
    // The first sentence is the resume's summary line, so the two say the same.
    "I am a full-stack engineer building LLM-backed products end to end: React and Next.js front ends, Node.js and Python back ends, and the guardrails, evaluation and data pipelines around the model. I study Computer Science and Engineering at CUET and graduate in 2027.",
    "Half of my time goes to building software, and the other half to research on explainable AI and NLP, with a thesis in progress on reading Bangla off photographs.",
    "The thread between the two is that I like problems where the engineering and the reasoning both have to hold up. A model whose predictions you can defend. An extension that keeps a promise about your privacy. A schema that stays correct as it grows.",
  ],
  // The resume's Technical Skills, less what nothing on the site uses: each item
  // links to the work that uses it (skillReceipts in src/lib/projects.ts), so
  // Java, C, scikit-learn and the resume's non-tool phrases are left off. The
  // resume's Full-Stack line is split in two so the four columns fill.
  stack: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Rust", "C++", "PHP", "SQL"] },
    { group: "Full-stack", items: ["React", "Next.js", "Tailwind CSS", "Node.js", "FastAPI", "Django", "Bun", "REST"] },
    { group: "Databases and cloud", items: ["PostgreSQL", "SQLite", "Redis", "Cloudflare Workers", "Docker"] },
    { group: "AI engineering", items: ["Gemini API", "Workers AI", "Claude API", "RAG", "PyTorch", "Transformers", "SHAP"] },
  ],
};

/**
 * Off the resume, and on the site for the first time. A portfolio that never says
 * where someone studies sends a recruiter looking for it, and the only copy
 * was a PDF download away.
 */
export const education = [
  {
    school: "Chittagong University of Engineering and Technology",
    award: "B.Sc. in Computer Science and Engineering",
    period: "2023 to 2027",
    /**
     * The same line the resume prints, so a reader who has both sees one figure.
     * The site used to plot term GPAs instead and print no cumulative at all,
     * which put the Level 2 dip front and centre and still disagreed with the
     * resume. Confirm 3.51 against the transcript before changing it.
     */
    note: "CGPA 3.51 after six of eight terms, latest term 3.85.",
  },
  {
    school: "Viqarunnisa Noon College",
    award: "Higher Secondary Certificate",
    period: "2021",
    note: "GPA 5.00 of 5.00.",
  },
];

export const leadership = [
  {
    org: "CUET MUN Club",
    role: "President",
    period: "Current",
    note: "Leads the club and its national conferences, and a delegate on committees covering international technology governance.",
  },
  {
    org: "CUET Computer Club",
    role: "Vice President (Organizing)",
    period: "Current",
    note: "Runs the organizing side of the club: its workshops, bootcamps and intra-university events. Competes in inter-university programming contests.",
  },
  {
    org: "IEEE Computer Society, CUET Student Branch Chapter",
    role: "General Secretary, Development Wing",
    period: "Current",
    note: "Secretary of the chapter's development wing.",
  },
  {
    org: "CUET Debating Society",
    role: "Joint General Secretary",
    period: "Current",
    note: "Helps run the society and its inter-departmental tournaments, and competes in inter-university parliamentary debate.",
  },
];

/**
 * Placings, kept apart from the research ledger. A datathon finish is a result,
 * not a publication, and filing it under "Published work" made the ledger claim
 * something it was not. The ACL shared task appears here as a placing and on
 * the research page as the paper, because it is genuinely both.
 */
/** A receipt under an entry: a published record (href) or a page here (to). */
export type Receipt = { label: string; href?: string; to?: string };

export const competitions: { result: string; event: string; period: string; note: string; receipts?: Receipt[] }[] = [
  {
    // The Chattogram local round, as Team PTSD. The placing is from the owner.
    result: "First runner-up",
    event: "NASA Space Apps Challenge 2026, Chattogram",
    period: "2026",
    note: "Team PTSD. Our entry, Bloop, plays NASA's ocean temperature and rainfall imagery as live sound, so people who cannot see the maps can explore them. I owned the interface and accessibility.",
    receipts: [
      { label: "Bloop's case study", to: "/work/bloop" },
      { label: "Bloop, live", href: "https://bloop-ptsd.pages.dev/" },
      { label: "Certificate", to: "/certificates#nasa-space-apps-chattogram-2026" },
    ],
  },
  {
    result: "7th place",
    event: "DravidianLangTech shared task, ACL 2026",
    period: "2026",
    note: "Telugu prompt-style recovery, against international teams.",
    receipts: [{ label: "The system paper, ACL Anthology", href: "https://aclanthology.org/2026.dravidianlangtech-1.58/" }],
  },
  {
    /* Certificate of achievement, IEEE CUET Student Branch with SheSTEM. The
       certificate names no placing; the finalist result is from the owner,
       as are the three below it that were "Participant" until she
       corrected them. */
    result: "Finalist",
    event: "AI Hackathon, SciBlitz 2.0",
    period: "2026",
    note: "Organised by the IEEE CUET Student Branch with SheSTEM. Team PTSD's entry was KilnWatch, which finds brick kilns in satellite imagery.",
    receipts: [
      { label: "Certificate of achievement", to: "/certificates#sciblitz-ai-hackathon-2026" },
      { label: "KilnWatch", to: "/work/kilnwatch" },
    ],
  },
  {
    result: "Finalist",
    event: "IUT Techathon",
    period: "2026",
    note: "Team PTSD. Greenlight lets a robotics team test a motion change on a 3D arm in the browser before it reaches real hardware. I was the lead developer and wrote all of the software.",
    receipts: [
      { label: "Greenlight's case study", to: "/work/greenlight" },
      { label: "Certificate", to: "/certificates#iut-techathon-2026" },
    ],
  },
  {
    result: "Finalist",
    event: "The Infinity AI BuildFest 2026",
    period: "2026",
    note: "A national AI build competition run by CloudCamp Bangladesh with BRAC University's CSE department.",
  },
  {
    result: "Finalist",
    event: "PoliMemeDecode Datathon, CUET CSE Fest",
    period: "2025",
    note: "Political meme classification over image and text together: DenseNet-121 and BanglaBERT with EasyOCR, at 0.9008 macro F1.",
  },
  {
    result: "Finalist",
    event: "MicroOps Hackathon",
    period: "2025",
    note: "24-hour hackathon. A full-stack MVP, API and client, submitted inside the deadline.",
    receipts: [
      { label: "Microops case study", to: "/work/microops" },
      { label: "Certificate", to: "/certificates#micro-ops-hackathon-2025" },
    ],
  },
  {
    // From the certificate of excellence itself.
    result: "Best Delegate",
    event: "MATRIX MUN Ver. 1",
    period: "2024",
    note: "Represented the Kingdom of Belgium in UNW.",
    receipts: [{ label: "Certificate", to: "/certificates#matrix-mun-best-delegate-2024" }],
  },
];

export type CertificateGroup = "course" | "event" | "school";

export type Certificate = {
  /** The image's name in public/certificates, and the row's anchor on /certificates. */
  slug: string;
  title: string;
  issuer: string;
  /** As printed on the certificate, or the year alone when it prints no day. */
  date: string;
  group: CertificateGroup;
  /** What it was for, where the title does not already say. */
  note?: string;
  /** A record the issuer keeps, for the certificates that have one. */
  verify?: string;
};

/**
 * Every certificate, kept on the site as an image rather than linked to a
 * Drive folder. Each one was read off the certificate itself; the photographed
 * ones (most of "school") were flattened and evenly lit into scans by
 * scratch tooling, and the full-size copies live in public/certificates under
 * the slug. scripts/make-image-variants.py writes the grid thumbnails.
 *
 * Left out on purpose, though they sit in the same Drive folders: board exam
 * certificates, admit and registration cards, transcripts and the like. They
 * print her parents' names, date of birth and registration numbers, and they
 * are records, not achievements.
 *
 * The freeCodeCamp "Full-Stack Development" line this list used to open with
 * is gone: freeCodeCamp's own record says she does not hold it, and there was
 * no "Data Science" certificate from DataCamp either, only the four courses
 * below.
 */
export const certificates: Certificate[] = [
  // Courses and training, newest first.
  { slug: "cuet-mysoft-heaven-ai-workshop", group: "course", title: "Quality Software Development with AI and IT Entrepreneurship", issuer: "CUET CSE with Mysoft Heaven", date: "25 Jul 2026", note: "Day-long workshop." },
  { slug: "edge-csharp-dotnet", group: "course", title: "C# .NET", issuer: "EDGE, Bangladesh Computer Council, at IICT CUET", date: "Jun 2026", note: "80 hours of training, April to May 2026." },
  { slug: "edge-basic-programming-with-python", group: "course", title: "Basic Programming with Python", issuer: "EDGE, Bangladesh Computer Council, at IICT CUET", date: "Jun 2026", note: "42 hours of training, April to May 2026." },
  { slug: "latex-research-paper-formatting", group: "course", title: "LaTeX: Automate Your Research Paper Formatting", issuer: "Unique Schooling", date: "15 Mar 2026" },
  { slug: "datacamp-introduction-to-docker", group: "course", title: "Introduction to Docker", issuer: "DataCamp", date: "8 Jan 2026" },
  { slug: "datacamp-introduction-to-sql", group: "course", title: "Introduction to SQL", issuer: "DataCamp", date: "1 Jan 2026" },
  { slug: "datacamp-understanding-prompt-engineering", group: "course", title: "Understanding Prompt Engineering", issuer: "DataCamp", date: "1 Jan 2026" },
  { slug: "datacamp-introduction-to-python", group: "course", title: "Introduction to Python", issuer: "DataCamp", date: "15 Oct 2025" },
  { slug: "freecodecamp-javascript-algorithms", group: "course", title: "JavaScript Algorithms and Data Structures", issuer: "freeCodeCamp", date: "31 Jul 2025", note: "About 300 hours.", verify: "https://www.freecodecamp.org/certification/samonwita_tanu/javascript-algorithms-and-data-structures-v8" },
  { slug: "freecodecamp-responsive-web-design", group: "course", title: "Responsive Web Design", issuer: "freeCodeCamp", date: "19 Mar 2025", note: "About 300 hours.", verify: "https://www.freecodecamp.org/certification/samonwita_tanu/responsive-web-design" },
  { slug: "ieee-cuet-cv-webinar", group: "course", title: "Level Up Your Skill: CV Making and Social Communication", issuer: "IEEE CUET Student Branch", date: "Dec 2024", note: "Webinar, certificate of appreciation." },

  // Competitions and events, newest first.
  { slug: "nasa-space-apps-chattogram-2026", group: "event", title: "First runner-up, NASA Space Apps Chattogram 2026", issuer: "NASA Space Apps Chattogram", date: "13 to 14 Nov 2026", note: "Certificate of achievement, as Team PTSD with Bloop." },
  { slug: "nasa-space-apps-2026", group: "event", title: "NASA Space Apps Challenge 2026", issuer: "NASA", date: "14 to 15 Nov 2026", note: "Galactic Problem Solver, for taking part as Team PTSD with Bloop." },
  { slug: "cuetmunc-talk-like-a-pro-2026", group: "event", title: "Talk Like a Pro 2026, Director of DISEC", issuer: "CUET MUN Club", date: "2026", note: "Certificate of recognition for directing the Disarmament and International Security Committee." },
  { slug: "iut-techathon-2026", group: "event", title: "Techathon Nationals and Rover Summit 2026", issuer: "IUT Robotics Society", date: "10 to 11 Jul 2026", note: "Finalist, as Team PTSD in the Techathon segment, with Greenlight. Certificate of participation." },
  { slug: "sciblitz-ai-hackathon-2026", group: "event", title: "AI Hackathon, SciBlitz 2.0", issuer: "IEEE CUET Student Branch with SheSTEM", date: "2026", note: "Finalist, as Team PTSD, with KilnWatch. Certificate of achievement." },
  { slug: "infinity-ai-buildfest-2026", group: "event", title: "The Infinity AI BuildFest 2026", issuer: "CloudCamp Bangladesh and BRAC University CSE", date: "2026", note: "Finalist. This certificate is for the preliminary round." },
  { slug: "micro-ops-hackathon-2025", group: "event", title: "Micro-Ops Hackathon, CUET CSE Fest 2025", issuer: "CUET CSE", date: "2025", note: "Finalist, as team Brain.exe Not Found. Certificate of participation." },
  { slug: "shestem-techtalk-impromptu-speech", group: "event", title: "TECHTalk, the first impromptu speech contest at CUET", issuer: "IEEE CUET WIE Affinity Group with SheSTEM", date: "2025" },
  { slug: "matrix-mun-best-delegate-2024", group: "event", title: "Best Delegate, MATRIX MUN Ver. 1", issuer: "MATRIX MUN", date: "16 to 17 Mar 2024", note: "Certificate of excellence, representing the Kingdom of Belgium in UNW." },
  { slug: "matrix-mun-participation-2024", group: "event", title: "MATRIX MUN Ver. 1", issuer: "MATRIX MUN", date: "16 to 17 Mar 2024", note: "Certificate of participation." },

  // School, Viqarunnisa Noon School and College, newest first.
  { slug: "drmc-language-festival-2022", group: "school", title: "1st place, Pop Culture Quiz", issuer: "7th DRMC-Walton National Language Festival", date: "28 to 30 Jan 2022" },
  { slug: "bdbo-2020-second-runner-up", group: "school", title: "Second runner-up, regional round", issuer: "Bangladesh Biology Olympiad 2020", date: "2020", note: "Certificate of achievement, higher secondary category." },
  { slug: "bdbo-2020-participation", group: "school", title: "Bangladesh Biology Olympiad 2020", issuer: "Bangladesh Biology Olympiad", date: "2020", note: "Certificate of participation, regional round." },
  { slug: "vnsc-merit-2018", group: "school", title: "Certificate of Merit, 2018", issuer: "Viqarunnisa Noon School and College", date: "26 Jan 2019", note: "Class 10, for a GPA of 5." },
  { slug: "vnsc-science-festival-2018", group: "school", title: "VNSC 19th Inter and 2nd National Science Festival", issuer: "Viqarunnisa Noon Science Club", date: "2018", note: "Olympiad." },
  { slug: "vnsc-merit-2017", group: "school", title: "Certificate of Merit, 2017", issuer: "Viqarunnisa Noon School and College", date: "28 Jan 2018", note: "Class 9, for a GPA of 5." },
  { slug: "british-council-volunteer-2017", group: "school", title: "Certification of Recognition, volunteer", issuer: "British Council Bangladesh", date: "2017", note: "Helped run the Book Reading Competition 2017, which more than 600 readers took part in." },
  { slug: "british-council-book-reading-2017", group: "school", title: "Book Reading Competition 2017", issuer: "British Council Bangladesh", date: "2017" },
  { slug: "vnsc-triune-festival-2015", group: "school", title: "Triune Festival 1.0, Anime Quiz", issuer: "Viqarunnisa Noon School", date: "2015" },
  { slug: "vnsc-craft-exhibition-2014", group: "school", title: "Craft Exhibition and Competition", issuer: "VNS Art and Craft Club", date: "13 Nov 2014" },
  { slug: "british-council-world-voice-2014", group: "school", title: "World Voice Bangladesh", issuer: "British Council Bangladesh", date: "17 to 21 Aug 2014" },
  { slug: "british-council-book-reading-2012", group: "school", title: "Book Reading Competition 2012", issuer: "British Council Bangladesh", date: "2012" },
];

export const certificateGroups: { id: CertificateGroup; title: string }[] = [
  { id: "course", title: "Courses and training" },
  { id: "event", title: "Competitions and events" },
  { id: "school", title: "At school" },
];

export type CgpaPoint = { label: string; full: string; value: number };

/** Term GPAs, drawn as the trend chart on About beside the CGPA line. */
export const cgpaHistory: CgpaPoint[] = [
  { label: "L1 T1", full: "Year 1, Term 1", value: 3.45 },
  { label: "L1 T2", full: "Year 1, Term 2", value: 3.44 },
  { label: "L2 T1", full: "Year 2, Term 1", value: 3.43 },
  { label: "L2 T2", full: "Year 2, Term 2", value: 3.33 },
  { label: "L3 T1", full: "Year 3, Term 1", value: 3.58 },
  { label: "L3 T2", full: "Year 3, Term 2", value: 3.85 },
];

export const trajectoryNote =
  "Level 2 was the low point. The climb after it is the part I would rather be judged on.";

/**
 * The education entry above the chart carries the cumulative 3.51, the same
 * figure the resume prints, so this caption only has to say what each point is.
 */
/** Pinned to the chart: its y axis starts at 3.0, not 0. */
export const trajectoryAxisNote = "Axis zoomed to 3.0 to 4.0";

export const trajectoryCaption =
  "Latest term 3.85. Six terms of eight. Each point is one term alone.";

/**
 * The strip under the hero, declared here rather than at the top of the file
 * because the last claim counts the project lists and has to read them after
 * they exist.
 */
const workIndex = [...featured, ...notable];
const deployed = workIndex.filter((p) => p.live).length;

export const proof: Proof[] = [
  {
    value: totalInstalls,
    label: "installs across two Chrome extensions",
    // The two extensions, listed, rather than one of them. When there is a
    // Web Store developer page to link, it goes here with `internal` removed.
    href: "/work?kind=chrome",
    internal: true,
    short: "Web Store",
  },
  {
    // "1" rendered at the same size as the others undersold this badly. The
    // venue is the claim worth reading, not the count.
    value: "IEEE",
    label: "peer-reviewed paper at ICECTE 2026",
    href: "https://ieeexplore.ieee.org/document/11429440",
    short: "IEEE Xplore",
  },
  {
    // Was "7th of the field", which implies a denominator. The shared task
    // overview does not publish the number of teams anywhere I can cite, so
    // the placing stands on its own and the ACL Anthology page is the receipt.
    // That link also replaces the OpenReview one, which puts visitors through
    // a browser check before showing them anything.
    value: "7th",
    label: "place, DravidianLangTech, ACL 2026",
    href: "https://aclanthology.org/2026.dravidianlangtech-1.58/",
    short: "ACL Anthology",
  },
  {
    // This slot read "300+ competitive programming problems solved" over a
    // link to Codeforces, where the profile shows 83 solved at 1053. The 300+
    // is real and spread across judges, but the receipt attached to it argued
    // the opposite on the first click, which costs more than the claim is
    // worth. What replaces it is checkable in full: every one of these has a
    // live URL on the work page.
    //
    // It counts the projects on /work only. Counting the small browser games as
    // well made the number bigger and the claim weaker.
    value: String(deployed),
    label: `of ${workIndex.length} projects live`,
    href: "/work",
    internal: true,
    short: "All work",
  },
];

/**
 * The contact form, sent through Static Forms (staticforms.dev).
 *
 * `apiKey` is the form's key from the Static Forms dashboard, starting
 * "sf_". It is public: it ships in the HTML.
 *
 * While `fallback` is true, /contact shows the notice above the form with a
 * mailto link, server-rendered so it shows with JavaScript off too. It is for
 * an outage only. The form stays visible either way. A real test message was
 * accepted by the endpoint on 8 November 2026, so it is off.
 */
export const contactForm = {
  apiKey: "sf_060c8f20d2831410b4d1f96d",
  fallback: false,
  fallbackNotice: "The form is down at the moment. Email me directly:",
};

/**
 * The privacy page, written from what the site actually does.
 *
 * The hosting section paraphrases Cloudflare's privacy policy (effective
 * 4 November 2025), section 2 on End Users. How she keeps and deletes
 * messages is her own statement.
 *
 * The analytics section says what Cloudflare's own documents say, and what
 * the beacon was seen to send on 7 November 2026 (one POST per page view to
 * cloudflareinsights.com/cdn-cgi/rum; no cookies, no localStorage). Cloudflare's
 * current docs do not mention cookies, so that sentence cites the launch post.
 *
 * The contact form section says only what Static Forms' own documents say:
 * its privacy policy (last updated 28 October 2026), its cookie policy and
 * its pricing page. The account was set up with EU data residency, so form
 * data (submissions, attachments, webhook and AI reply logs) is stored in
 * AWS eu-central-1, Frankfurt; account and billing data and request logs are
 * processed in the US for every account; email goes out through AWS SES in
 * the US with Singapore as the failover; the AI spam check (TypeSafe AI via
 * Vercel AI Gateway) runs on every account whatever the region, on filtered
 * and redacted fields without the IP address, and the policy names no
 * location for it; the free plan stores submissions for one year.
 */
export const privacy = {
  updated: "2026-12-29",
  sections: [
    {
      heading: "In short",
      body: [
        "This site sets no cookies. Apart from what any web host receives, the only personal data it handles is what you type into the contact form, and only if you send it.",
        "It keeps two small values in your browser's session storage, one each for the page tabs and the Research page's scan. They only record that an animation has already played, so it plays once per visit instead of every time. They hold nothing about you, and your browser deletes them when you close the tab.",
      ],
    },
    {
      heading: "The contact form",
      body: [
        "When you send the form, your name, your email address and your message go to Static Forms (staticforms.dev), a third-party form service, which emails them to me. Nothing is sent until you press Send message.",
        "The form also carries a hidden field that people never see or fill in. It is there to catch automated spam, and it holds no data about you.",
        "Static Forms stores your message in the EU, with Amazon Web Services in Frankfurt, and on the free plan keeps it for up to one year. It emails it to me through Amazon's email service in the United States, with Singapore as the fallback, and it processes its own account and billing records and its request logs in the United States.",
        "Before delivering a message, Static Forms runs an automated spam check on it through TypeSafe AI and Vercel AI Gateway. The check sees some of the form's fields, with email addresses and other recognised details removed, and never your IP address. Static Forms says this check runs on every account whatever region it stores data in, and does not say where it runs.",
        "Its cookie policy lists cookies only for its own website and dashboard, none for sending a form.",
        "I keep your message in my email for as long as I need it to reply, and I will delete it if you ask me to.",
      ],
      sources: [
        { label: "Static Forms privacy policy, 28 October 2026", href: "https://www.staticforms.dev/privacy-policy" },
        { label: "Static Forms pricing (storage on the free plan)", href: "https://www.staticforms.dev/pricing" },
        { label: "Static Forms cookie policy", href: "https://www.staticforms.dev/cookie-policy" },
      ],
    },
    {
      heading: "Analytics",
      body: [
        "The site counts page views with Cloudflare Web Analytics. Cloudflare Pages, which hosts the site, adds its script to every page.",
        "On each page view the script sends a report to cloudflareinsights.com: the address of the page, the page you came from, the name and version of your browser and operating system, and how long the page took to load and draw. Each report carries a random identifier for that one page view and nothing that links it to another visit.",
        "It sets no cookies and puts nothing in your browser's local storage; I checked this in a fresh browser. Cloudflare says it uses no client-side state such as cookies or localStorage for analytics, does not track visitors over time by their IP address, browser details or any other fixed attribute, and that Web Analytics does not collect or use visitors' personal data.",
        "Cloudflare says it does not log query strings. It keeps every report for 7 days, then keeps an aggregate of about a tenth of them, and I can see the previous six months.",
      ],
      sources: [
        { label: "Cloudflare Web Analytics overview", href: "https://developers.cloudflare.com/web-analytics/about/" },
        { label: "Cloudflare Web Analytics FAQ", href: "https://developers.cloudflare.com/web-analytics/faq/" },
        {
          label: "Where the beacon sends its data",
          href: "https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/",
        },
        { label: "Cloudflare's launch post, December 2020", href: "https://blog.cloudflare.com/privacy-first-web-analytics/" },
      ],
    },
    {
      heading: "Search and the API",
      body: [
        "The site's search runs in your browser. What you type is matched on your own device and is not sent anywhere.",
        "The JSON files and the MCP server on the Developers page are read-only and need no account or key. They only return what the pages already say, and I keep no record of who asks for them or what they ask. Like every page here, they are delivered by Cloudflare.",
      ],
    },
    {
      heading: "Hosting",
      body: [
        "The site is served by Cloudflare Pages. Like any web host, Cloudflare receives your IP address and the page you asked for in order to deliver it. Its privacy policy describes this as processing your interactions with its customers' sites, including IP addresses and traffic routing data, which it handles as a processor on its customer's instructions.",
      ],
      sources: [{ label: "Cloudflare privacy policy, 4 November 2025", href: "https://www.cloudflare.com/privacypolicy/" }],
    },
    {
      heading: "Your data",
      body: [
        "You can ask me what I hold from a message you sent, and ask me to delete it, by writing to the address under Contact at the top of this page.",
      ],
    },
  ],
  note: "This page describes what the site does in plain language. It is not legal advice and has not been reviewed by a lawyer.",
};
