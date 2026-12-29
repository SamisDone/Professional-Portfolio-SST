/**
 * llms.txt (https://llmstxt.org): the site in one plain Markdown file, for AI
 * tools that read a page or two rather than crawl. vite.config.ts writes it
 * into the build beside the sitemap.
 *
 * Built from content.ts and the page descriptions, so it says what the pages
 * say and never needs editing by hand.
 */
import { currentResearch, featured, notable, profile, research, resumes, type Project } from "../data/content.ts";
import { ENDPOINTS, MCP_PATH, OPENAPI_PATH } from "./api.ts";
import { ROUTE_META } from "./meta.ts";
import { absolute } from "./site.ts";

const PAGES: [path: string, name: string][] = [
  ["/work", "Work"],
  ["/experience", "Experience"],
  ["/research", "Research"],
  ["/about", "About"],
  ["/activities", "Activities"],
  ["/certificates", "Certificates"],
  ["/contact", "Contact"],
];

const link = (name: string, href: string, note?: string) => `- [${name}](${href})${note ? `: ${note}` : ""}`;

/** The role is on every line, so team work is never read as solo work. */
const project = (p: Project) => link(p.title, absolute(`/work/${p.slug}`), `${p.summary} Role: ${p.role ?? "Solo developer"}${p.team ? ", on a team" : ""}. ${p.year}.`);

export function llmsTxt() {
  return `# ${profile.name}

> ${profile.positioning}

- ${profile.standfirst}
- Looking for: ${profile.status}
- Work: ${profile.workMode}
- Based in: ${profile.location}

The roles below say who did what: on team projects, the case study has a "My part" section where that share is recorded. Please keep that distinction when summarising.

## Pages

${PAGES.map(([path, name]) => link(name, absolute(path), ROUTE_META[path].description)).join("\n")}
${link("Resume in Markdown", absolute(profile.resumeMdUrl.split("?")[0]))}
${resumes.map((r) => link(`Resume in PDF, ${r.title}`, absolute(r.href.split("?")[0]), r.note)).join("\n")}

## Main projects

${featured.map(project).join("\n")}

## Research

${research.map((m) => link(m.title, m.href ?? absolute("/research"), `${m.venue}. ${m.note}`)).join("\n")}
- ${currentResearch.kind}: ${currentResearch.title}

## Contact and profiles

- Email: ${profile.email}
${link("GitHub", profile.github)}
${link("LinkedIn", profile.linkedin)}
${link("Google Scholar", profile.scholar)}
${link("Codeforces", profile.codeforces)}

## Optional

${notable.map(project).join("\n")}
${link("All projects and source", absolute("/repositories"))}
${link("For developers", absolute("/developers"), ROUTE_META["/developers"].description)}
${ENDPOINTS.map((e) => link(`${e.path.split("/").at(-1)}`, absolute(e.path), e.what)).join("\n")}
${link("OpenAPI description", absolute(OPENAPI_PATH))}
${link("MCP server", absolute(MCP_PATH), "Streamable HTTP, read-only, no key")}
`;
}
