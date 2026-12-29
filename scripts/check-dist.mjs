/*
 * The last step of `npm run build`: fails if dist/ is not a finished site.
 *
 * The first Cloudflare Pages deployment served the raw template on every
 * route, "__PAGE_TITLE__" in the tab and "__CANONICAL__" in the head. A host
 * only publishes a build that exits 0, so this makes sure a build with that
 * in it cannot.
 *
 *   node scripts/check-dist.mjs
 *
 * Fails when any built HTML file:
 *   - still holds a template token (__ANYTHING__) or the dev entry
 *     /src/main.tsx, so the route-meta plugin or the client build did not run
 *   - has an empty <div id="root">, so prerender did not run
 *   - has a template token anywhere in <body>
 *   - has bare text in <head> (outside a tag, comment, script, style or
 *     title): a browser ends the head at the first text it meets and moves
 *     everything after it into the body
 * and when a page in the sitemap, 404.html, llms.txt, a JSON file of the API,
 * a resume, or the manifest or one of its icons has no file at all.
 *
 * The bare-text rule also runs on the index.html template itself, because
 * that is what the dev server serves: an unfilled token written as raw text
 * there showed on screen in development and pushed the title, meta tags,
 * font preloads and icons into the body.
 *
 * It also fails when an inline script in a page has no matching sha256 in
 * the Content-Security-Policy in dist/_headers, because Cloudflare would
 * then block it: the motion switch in index.html is one.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, relative, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const problems = [];

if (!existsSync(dist)) {
  console.error("check-dist: no dist/ folder. Run the build first.");
  process.exit(1);
}

function* html(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* html(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}

const headers = existsSync(join(dist, "_headers")) ? readFileSync(join(dist, "_headers"), "utf8") : "";
const allowed = new Set([...headers.matchAll(/'(sha256-[A-Za-z0-9+/=]+)'/g)].map((m) => m[1]));

/** Text in <head> that is not inside a tag, comment, script, style or title. */
function bareHeadText(src) {
  const head = src.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  if (head === undefined) return "no <head>";
  const text = head
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|title)\b[^>]*>[\s\S]*?<\/\1>/g, "")
    .replace(/<[^>]+>/g, "")
    .trim();
  return text ? text.slice(0, 60) : "";
}

const template = readFileSync(join(root, "index.html"), "utf8");
const templateText = bareHeadText(template);
if (templateText) problems.push(`index.html (template, as the dev server serves it): bare text in <head>: "${templateText}"`);

let pages = 0;
for (const file of html(dist)) {
  pages++;
  const rel = relative(dist, file).replaceAll("\\", "/");
  const src = readFileSync(file, "utf8");
  const tokens = [...new Set(src.match(/__[A-Z][A-Z0-9_]*__/g) ?? [])];
  if (tokens.length) problems.push(`${rel}: template token(s) left in: ${tokens.join(", ")}`);
  const bodyHtml = src.slice(src.indexOf("<body"));
  const bodyTokens = [...new Set(bodyHtml.match(/__[A-Z][A-Z0-9_]*__/g) ?? [])];
  if (bodyTokens.length) problems.push(`${rel}: template token(s) in <body>: ${bodyTokens.join(", ")}`);
  const headText = bareHeadText(src);
  if (headText) problems.push(`${rel}: bare text in <head>: "${headText}"`);
  if (src.includes("/src/main.tsx")) problems.push(`${rel}: links the dev entry /src/main.tsx, not a built bundle`);
  for (const [, body] of src.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    const hash = `sha256-${createHash("sha256").update(body).digest("base64")}`;
    if (!allowed.has(hash)) problems.push(`${rel}: inline script ${hash} is not in the CSP in _headers`);
  }
  const mount = src.indexOf('<div id="root">');
  if (mount === -1) problems.push(`${rel}: no <div id="root">`);
  else if (/^\s*<\/div>/.test(src.slice(mount + '<div id="root">'.length))) problems.push(`${rel}: empty root, prerender did not run`);
}

const expected = ["404.html", "index.html"];
const sitemap = join(dist, "sitemap.xml");
if (existsSync(sitemap)) {
  for (const [, loc] of readFileSync(sitemap, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = new URL(loc).pathname;
    expected.push(path === "/" ? "index.html" : `${path.slice(1)}.html`);
  }
} else problems.push("sitemap.xml is missing");
expected.push("llms.txt", "site.webmanifest", "api/v1/openapi.json");
// Every JSON file the OpenAPI description lists, and every resume the API
// links to on this site. Each JSON file has to parse.
const readJson = (f) => {
  try {
    return JSON.parse(readFileSync(join(dist, f), "utf8"));
  } catch (error) {
    if (existsSync(join(dist, f))) problems.push(`${f} is not valid JSON: ${error.message}`);
    return undefined;
  }
};
for (const path of Object.keys(readJson("api/v1/openapi.json")?.paths ?? {})) {
  expected.push(path.slice(1));
  readJson(path.slice(1));
}
for (const { url } of readJson("api/v1/profile.json")?.data.resumes ?? []) expected.push(decodeURIComponent(new URL(url).pathname.slice(1)));
const manifest = join(dist, "site.webmanifest");
if (existsSync(manifest)) for (const { src } of JSON.parse(readFileSync(manifest, "utf8")).icons) expected.push(src.slice(1));
for (const f of new Set(expected)) if (!existsSync(join(dist, f))) problems.push(`${f} is missing`);

if (problems.length) {
  console.error(`check-dist: ${problems.length} problem(s), so this build must not deploy\n`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log(`check-dist: ${pages} HTML files built and prerendered, no template tokens, every sitemap page present`);
