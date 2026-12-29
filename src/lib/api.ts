/**
 * The site as data: the JSON files under /api/v1 and the answers the MCP
 * server gives (functions/mcp.ts). Both read this one module, which reads
 * content.ts, so neither can say something the pages do not.
 *
 * vite.config.ts writes the files into every build; nothing here is edited by
 * hand. The phone number is on the resume only and is never put in here.
 */
import {
  about,
  certificates,
  competitions,
  currentResearch,
  education,
  experience,
  featured,
  leadership,
  notable,
  otherWork,
  profile,
  research,
  resumes,
  type Project,
} from "../data/content.ts";
import { SITE_URL, absolute } from "./site.ts";

/** A path here as a full address, without the resume's cache-busting ?v=. */
const full = (href: string) => (href.startsWith("/") ? absolute(href.split("?")[0]) : href);

const projectData = (p: Project, leading: boolean) => ({
  slug: p.slug,
  title: p.title,
  kind: p.kind,
  year: p.year,
  summary: p.summary,
  role: p.role ?? (p.team ? "Team build" : "Solo developer"),
  team: Boolean(p.team),
  myPart: p.myPart ?? null,
  leading,
  stack: p.stack,
  howItWorks: p.flow ?? [],
  problem: p.problem,
  approach: typeof p.approach === "string" ? [{ lead: null, text: p.approach }] : p.approach,
  outcome: p.outcome,
  figureNote: p.figureNote ?? null,
  page: absolute(`/work/${p.slug}`),
  live: p.live ?? null,
  source: p.repo ?? null,
});

export type ProjectData = ReturnType<typeof projectData>;

/** Every project, strongest first, in the order /repositories lists them. */
export const projects: ProjectData[] = [
  ...featured.map((p) => projectData(p, true)),
  ...[...notable, ...otherWork].map((p) => projectData(p, false)),
];

export const profileData = {
  name: profile.name,
  positioning: profile.positioning,
  standfirst: profile.standfirst,
  location: profile.location,
  lookingFor: profile.status,
  workMode: profile.workMode,
  email: profile.email,
  links: {
    site: absolute("/"),
    github: profile.github,
    linkedin: profile.linkedin,
    googleScholar: profile.scholar,
    codeforces: profile.codeforces,
  },
  resumes: [
    ...resumes.map((r) => ({ title: r.title, note: r.note, url: full(r.href) })),
    { title: "Markdown", note: "The main resume as plain text", url: full(profile.resumeMdUrl) },
  ],
  about: about.paragraphs,
  skills: about.stack,
  education,
};

export const researchData = {
  publications: research.map((m) => ({
    title: m.title,
    venue: m.venue,
    year: m.year,
    peerReviewed: Boolean(m.peerReviewed),
    authors: m.authors ?? [],
    authorPosition: m.selfIndex === undefined ? null : m.selfIndex + 1,
    note: m.note,
    url: m.href ?? null,
    code: m.code ?? null,
  })),
  inProgress: [currentResearch],
};

export const experienceData = {
  roles: experience.map((r) => ({
    organisation: r.org,
    role: r.role,
    period: r.period,
    location: r.location ?? null,
    points: r.points,
    url: r.href ?? null,
  })),
  leadership: leadership.map((l) => ({ organisation: l.org, role: l.role, period: l.period, note: l.note })),
  competitions: competitions.map((c) => ({
    result: c.result,
    event: c.event,
    year: c.period,
    note: c.note,
    receipts: (c.receipts ?? []).map((r) => ({ label: r.label, url: r.href ?? full(r.to!) })),
  })),
  certificates: certificates.map((c) => ({
    title: c.title,
    issuer: c.issuer,
    date: c.date,
    note: c.note ?? null,
    url: c.verify ?? absolute(`/certificates#${c.slug}`),
  })),
};

/** What the Developers page, the OpenAPI file and llms.txt say about each file. */
export const ENDPOINTS = [
  { path: "/api/v1/profile.json", id: "getProfile", what: "Who I am, what I am looking for, links, skills, education and resumes", data: profileData },
  { path: "/api/v1/projects.json", id: "listProjects", what: "Every project, with my role, the stack, the problem, how it works and links", data: projects },
  { path: "/api/v1/research.json", id: "getResearch", what: "Publications with their full author lists, and the thesis in progress", data: researchData },
  { path: "/api/v1/experience.json", id: "getExperience", what: "Work, club roles, competition results and certificates", data: experienceData },
] as const;
export const OPENAPI_PATH = "/api/v1/openapi.json";
export const MCP_PATH = "/mcp";

/** What to keep straight when repeating any of this, in one sentence. */
export const CREDIT_NOTE =
  "Some projects were built by a team. Where team is true, role and myPart say what Samonwita did; please do not credit the whole project to one person.";

/**
 * A JSON Schema read off the data itself, so the description cannot drift
 * from the files. A key that is null anywhere is marked as nullable, and an
 * array's items are described by all of them together.
 */
type Schema = { type?: string | string[]; properties?: Record<string, Schema>; required?: string[]; items?: Schema };
function schemaOf(values: unknown[]): Schema {
  const present = values.filter((v) => v !== null);
  const nullable = present.length < values.length;
  const first = present[0];
  const type = (t: string) => (nullable ? [t, "null"] : t);
  if (first === undefined) return values.length ? { type: "null" } : {};
  if (Array.isArray(first)) return { type: type("array"), items: schemaOf((present as unknown[][]).flat()) };
  if (typeof first === "object") {
    const rows = present as Record<string, unknown>[];
    const keys = [...new Set(rows.flatMap((r) => Object.keys(r)))];
    return {
      type: type("object"),
      properties: Object.fromEntries(keys.map((k) => [k, schemaOf(rows.filter((r) => r[k] !== undefined).map((r) => r[k]))])),
      required: keys.filter((k) => rows.every((r) => r[k] !== undefined)),
    };
  }
  return { type: type(typeof first) };
}

function openapi() {
  return {
    openapi: "3.1.0",
    info: {
      title: `${profile.name}, portfolio API`,
      version: "1.0.0",
      description: `The content of ${SITE_URL} as read-only JSON. No key, no sign-in. ${CREDIT_NOTE}`,
      contact: { name: profile.name, url: absolute("/contact") },
    },
    servers: [{ url: SITE_URL }],
    paths: Object.fromEntries(
      ENDPOINTS.map((e) => [
        e.path,
        {
          get: {
            operationId: e.id,
            summary: e.what,
            responses: {
              200: {
                description: "The data, as of the last build of the site",
                content: { "application/json": { schema: schemaOf([{ data: e.data }]) } },
              },
            },
          },
        },
      ]),
    ),
  };
}

/** Every file to write into the build, by its name there. */
export function apiFiles(): { fileName: string; source: string }[] {
  const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;
  return [
    ...ENDPOINTS.map((e) => ({ fileName: e.path.slice(1), source: json({ data: e.data }) })),
    { fileName: OPENAPI_PATH.slice(1), source: json(openapi()) },
  ];
}
