/*
 * Writes public/Samonwita_Sarker_Resume.md from the LaTeX resume, so the PDF
 * and the Markdown can never say different things. Run it after editing the
 * .tex; do not edit the .md by hand.
 *
 *   node scripts/make-resume-md.mjs
 *
 * It knows only the commands the resume uses, and fails on any it does not
 * know rather than let LaTeX through into the Markdown.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "resume/Samonwita_Sarker_Resume.tex"), "utf8").replaceAll("\r\n", "\n");
const tex = source
  .split("\\begin{document}")[1]
  .split("\\end{document}")[0]
  // Comments: a % that is not \%.
  .replace(/(?<!\\)%.*$/gm, "");

/** The brace groups that follow position `at`: ["a", "b"] for {a}{b}. */
function groups(text, at, count) {
  const out = [];
  let i = at;
  while (out.length < count) {
    while (/\s/.test(text[i])) i++;
    if (text[i] !== "{") throw new Error(`expected { at: ${text.slice(i, i + 60)}`);
    let depth = 0;
    const start = i + 1;
    for (; i < text.length; i++) {
      if (text[i - 1] === "\\") continue;
      if (text[i] === "{") depth++;
      else if (text[i] === "}" && --depth === 0) break;
    }
    out.push(text.slice(start, i++));
  }
  return { args: out, end: i };
}

/** Replaces \name{..}{..} with what `fn` makes of its arguments. */
function command(text, name, count, fn) {
  const token = `\\${name}{`;
  let at;
  while ((at = text.indexOf(token)) !== -1) {
    const { args, end } = groups(text, at + token.length - 1, count);
    text = text.slice(0, at) + fn(...args) + text.slice(end);
  }
  return text;
}

/** One run of LaTeX text as one line of Markdown. */
function inline(text) {
  text = command(text, "vspace", 1, () => "");
  text = command(text, "lnk", 2, (url, label) => `[${label}](${url})`);
  text = command(text, "textbf", 1, (t) => `**${t}**`);
  text = command(text, "emph", 1, (t) => `*${t}*`);
  text = text
    .replace(/\\(small|Huge|scshape|item)\b/g, "")
    .replaceAll("$|$", "|")
    .replace(/\\([&%#_$])/g, "$1")
    .replaceAll("~", " ")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.includes("\\")) throw new Error(`LaTeX the script does not know: ${text}`);
  return text;
}

const lines = [];

// The heading: name, then the contact lines.
const [name, ...contact] = tex.split("\\begin{center}")[1].split("\\end{center}")[0].split("\\\\");
lines.push(`# ${inline(name)}`, "", contact.map(inline).filter(Boolean).join("  \n"), "");

// The summary sits between the heading and the first section.
const [intro, ...sections] = tex.split("\\end{center}")[1].split("\\section{");
lines.push(inline(intro), "");

for (const section of sections) {
  const close = section.indexOf("}");
  lines.push(`## ${inline(section.slice(0, close))}`, "");
  const body = section.slice(close + 1);
  const entry = /\\(resumeSubheading|resumeProjectHeading|resumeItem)(?=\s*\{)/g;
  let found = false;
  let m;
  while ((m = entry.exec(body))) {
    found = true;
    const count = { resumeSubheading: 4, resumeProjectHeading: 2, resumeItem: 1 }[m[1]];
    const { args, end } = groups(body, m.index + m[0].length, count);
    const [a, b, c, d] = args.map(inline);
    if (lines.at(-1) !== "" && m[1] !== "resumeItem") lines.push("");
    if (m[1] === "resumeItem") lines.push(`- ${a}`);
    // "**Title** | *stack*": the title is the heading, already bold, and the
    // stack joins the year and links under it.
    else if (m[1] === "resumeProjectHeading") {
      const [title, stack] = a.split(" | ");
      lines.push(`### ${title.replaceAll("**", "")}`, "", `${stack} | ${b}`, "");
    }
    else lines.push(`### ${a}`, "", `${c} | ${d} | ${b}`, "");
    entry.lastIndex = end;
  }
  // Technical Skills: lines of "Label: items", not entries.
  if (!found) {
    const text = body.replace(/\\(begin|end)\{itemize\}(\[[^\]]*\])?/g, "").replace(/label=\{\}\]/g, "");
    for (const row of text.split(/\\\\|\$\|\$/)) if (inline(row)) lines.push(`- ${inline(row)}`);
  }
  lines.push("");
}

const out = lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
writeFileSync(join(root, "public/Samonwita_Sarker_Resume.md"), out);
console.log(`make-resume-md: ${out.split("\n").length} lines`);
