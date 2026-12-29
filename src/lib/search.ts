/**
 * What the search box looks through, and how it ranks a match.
 *
 * The list is built from content.ts and the page titles in the browser, so it
 * can never fall behind the pages, and nothing a visitor types leaves their
 * device. There are about a hundred entries, so a plain pass over all of them
 * on each key press is quicker than any index would be to load.
 */
import {
  certificates,
  competitions,
  currentResearch,
  experience,
  leadership,
  profile,
  research,
  resumes,
} from "../data/content";
import { ROUTE_META } from "./meta";
import { ALL_PROJECTS, caseStudyPath, teamLine } from "./projects";

export type Entry = {
  kind: string;
  title: string;
  note: string;
  href: string;
  /** Opens in a new tab: a PDF, not a page. */
  file?: boolean;
  /** Names a person would search by: a stack, a role, a venue. */
  keywords: string[];
  /** The rest of what the page says, which counts for least. */
  text: string;
};

/** What people type for a page when they do not type its name. The oldest
    word for a resume is in here because visitors use it. */
const PAGE_KEYWORDS: Record<string, string[]> = {
  "/": ["home", "start"],
  "/work": ["work", "projects", "portfolio", "case studies"],
  "/experience": ["experience", "jobs", "career", "employment"],
  "/research": ["research", "papers", "publications", "thesis"],
  "/about": ["about", "education", "university", "cgpa", "gpa", "skills", "stack", "principles", "photo"],
  "/activities": ["activities", "clubs", "leadership", "competitions", "hackathons", "awards"],
  "/contact": ["contact", "email", "hire", "message", "linkedin", "github", "location", "time zone"],
  "/repositories": ["repositories", "source", "code", "github", "all projects"],
  "/certificates": ["certificates", "courses", "training"],
  "/developers": ["developers", "api", "json", "mcp", "openapi", "endpoints"],
  "/privacy": ["privacy", "cookies", "analytics", "data"],
};

const pages: Entry[] = Object.entries(PAGE_KEYWORDS).map(([path, keywords]) => ({
  kind: "Page",
  title: path === "/" ? "Home" : ROUTE_META[path].heading,
  note: ROUTE_META[path].description,
  href: path,
  keywords,
  text: "",
}));

const resumeEntries: Entry[] = [
  ...resumes.map((r) => ({
    kind: "Resume",
    title: `Resume, ${r.title}`,
    note: `${r.note}. PDF.`,
    href: r.href,
    file: true,
    keywords: ["resume", "cv", "pdf", "download"],
    text: "",
  })),
  {
    kind: "Resume",
    title: "Resume in Markdown",
    note: "The main resume as plain text.",
    href: profile.resumeMdUrl,
    file: true,
    keywords: ["resume", "cv", "markdown", "text"],
    text: "",
  },
];

export const ENTRIES: Entry[] = [
  ...pages,
  ...resumeEntries,
  ...ALL_PROJECTS.map((p) => ({
    kind: "Project",
    title: p.title,
    note: [teamLine(p) ?? p.role, p.summary].filter(Boolean).join(". "),
    href: caseStudyPath(p),
    keywords: [p.kind, p.year, ...p.stack],
    text: [p.problem, typeof p.approach === "string" ? p.approach : p.approach.map((a) => `${a.lead} ${a.text}`).join(" "), p.outcome, p.myPart ?? ""].join(" "),
  })),
  ...research.map((m) => ({
    kind: "Research",
    title: m.title,
    note: `${m.venue}. ${m.note}`,
    href: "/research",
    keywords: [m.venue, m.kind, m.year],
    text: (m.authors ?? []).join(" "),
  })),
  {
    kind: "Research",
    title: currentResearch.title,
    note: currentResearch.kind,
    href: "/research",
    keywords: ["thesis", "ocr"],
    text: currentResearch.note,
  },
  ...experience.map((r) => ({
    kind: "Experience",
    title: `${r.role}, ${r.org}`,
    note: `${r.period}${r.location ? `. ${r.location}` : ""}`,
    href: "/experience",
    keywords: [r.period],
    text: r.points.join(" "),
  })),
  ...leadership.map((l) => ({
    kind: "Leadership",
    title: `${l.role}, ${l.org}`,
    note: l.note,
    href: "/activities",
    keywords: ["club"],
    text: "",
  })),
  ...competitions.map((c) => ({
    kind: "Competition",
    title: `${c.result}, ${c.event}`,
    note: c.note,
    href: "/activities",
    keywords: [c.period],
    text: "",
  })),
  ...certificates.map((c) => ({
    kind: "Certificate",
    title: c.title,
    note: `${c.issuer}, ${c.date}`,
    href: `/certificates#${c.slug}`,
    keywords: ["certificate", c.issuer],
    text: c.note ?? "",
  })),
];

/** Lower case, accents dropped, split on everything but the marks that tell
    C++, C# and Next.js apart from plain letters. */
const words = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .split(/[^\p{L}\p{N}+#.]+/u)
    .map((w) => w.replace(/^\.+|\.+$/g, ""))
    .filter(Boolean);

/** "Next.js" also as "nextjs", "Full-stack" also as "fullstack". */
const joined = (s: string) => words(s).join("").replaceAll(".", "");
const nameWords = (names: string[]) => [...new Set(names.flatMap((n) => [...words(n), joined(n)]))];

const INDEX = ENTRIES.map((entry) => ({
  entry,
  title: nameWords([entry.title]),
  keywords: nameWords(entry.keywords),
  text: [...new Set([...words(entry.note), ...words(entry.text)])],
  // The words listed above for a page or a resume were chosen for it, so one
  // of them typed whole means that page before any title that happens to hold it.
  chosen: entry.kind === "Page" || entry.kind === "Resume",
}));

/** Words that say nothing about what is being looked for. */
const FILLER = new Set("a an and are at do does for how i in is it me my of on or she the to what where with you your".split(" "));

/** How well one typed word matches a list of words, or 0. */
function best(token: string, list: string[], whole: number, start: number, inside: number) {
  let score = 0;
  for (const w of list) {
    if (w === token) return whole;
    if (w.startsWith(token)) score = Math.max(score, start);
    // Only for longer words: "ai" is inside "chair", and in half the site.
    else if (token.length > 3 && w.includes(token)) score = Math.max(score, inside);
  }
  return score;
}

/**
 * Entries that match every word typed, best first. A word in the title counts
 * for most, then a stack, role or venue, then anywhere in the page's text.
 * Equal scores keep the site's own order, which puts the strongest work first.
 */
export function search(query: string): Entry[] {
  const typed = words(query);
  const meant = typed.filter((t) => !FILLER.has(t));
  const tokens = meant.length ? meant : typed;
  if (!tokens.length) return [];
  const phrase = joined(tokens.join(" "));

  const hits: { entry: Entry; score: number }[] = [];
  for (const { entry, title, keywords, text, chosen } of INDEX) {
    let score = 0;
    for (const token of tokens) {
      const s = Math.max(
        best(token, title, 12, 9, 4),
        best(token, keywords, chosen ? 13 : 7, 5, 3),
        // Two letters start too many words of prose to mean anything.
        best(token, text, 2, token.length > 2 ? 1 : 0, 0),
      );
      if (!s) {
        score = 0;
        break;
      }
      score += s;
    }
    // "fullstack" and "kakertheng", typed as one word, or the title itself.
    const whole = [...title, ...keywords].includes(phrase) ? 10 : 0;
    if (score || whole) hits.push({ entry, score: score + whole });
  }
  return hits.sort((a, b) => b.score - a.score).map((h) => h.entry);
}

/** Shown before anything is typed: the pages, then the resumes. */
export const SUGGESTIONS: Entry[] = [...pages, ...resumeEntries];
