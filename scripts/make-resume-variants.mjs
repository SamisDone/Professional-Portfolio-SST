/*
 * Builds the three resumes for particular kinds of role from the main one.
 *
 *   node scripts/make-resume-variants.mjs
 *
 * Reads resume/Samonwita_Sarker_Resume.tex and writes three PDFs into
 * public/resumes/. A variant is a list below: its summary line, the order of
 * the sections and skills, which projects, and which of their bullets. The
 * bullets themselves always come from the main file, so a variant can leave
 * something out but cannot say anything the main resume does not. Only the
 * summary line is written here, and every claim in it is in an entry below it.
 *
 * Education is always first after the summary, and jobs stay in date order.
 *
 * Run it after every change to the main resume. It needs pdflatex, like the
 * main build, and stops if a project or bullet it names is gone, if a variant
 * runs over its page limit, or if any line runs past the margin.
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "resume", "Samonwita_Sarker_Resume.tex"), "utf8").replace(/\r\n/g, "\n");
/** Ignored by git, and apart from resume/, where an editor may be building. */
const work = join(root, "resume", "variants");
const out = join(root, "public", "resumes");

const ALL = "all";
const VARIANTS = [
  {
    file: "Samonwita_Sarker_Resume_Full_Stack",
    pages: 2,
    summary:
      "Full-stack engineer building web products end to end: React and Next.js front ends, Node.js, Python and PHP back ends, and databases that enforce their own rules.",
    skills: ["Full-Stack", "Languages", "AI Engineering"],
    sections: ["EDUCATION", "SKILLS", "EXPERIENCE", "PROJECTS", "RESEARCH", "LEADERSHIP"],
    projects: {
      Stocktake: ALL,
      Holdfast: ALL,
      OurJob: [0, 1, 3],
      Sixpence: ALL,
      "Chrome Extensions": ALL,
      Bloop: ALL,
      RentEase: ALL,
      Fileverge: ALL,
      Parked: [0, 1],
      "Kaker Theng": [0, 1],
    },
  },
  {
    file: "Samonwita_Sarker_Resume_AI_ML",
    pages: 2,
    summary:
      "AI engineer building LLM products whose output is checked in code, with evaluation work on agentic AI and two peer-reviewed papers, on explainable AI and on NLP.",
    skills: ["AI Engineering", "Languages", "Full-Stack"],
    sections: ["EDUCATION", "SKILLS", "EXPERIENCE", "RESEARCH", "PROJECTS", "LEADERSHIP"],
    projects: {
      OurJob: ALL,
      Stocktake: ALL,
      DimSum: ALL,
      Greenlight: ALL,
      "Kaker Theng": ALL,
      Bloop: ALL,
      Holdfast: [0],
    },
  },
  {
    file: "Samonwita_Sarker_Resume_One_Page",
    pages: 1,
    summary:
      "Full-stack engineer building LLM-backed products end to end: React and Next.js front ends, Node.js and Python back ends, and the guardrails, evaluation and data pipelines around the model.",
    skills: ["Languages", "Full-Stack", "AI Engineering"],
    sections: ["EDUCATION", "SKILLS", "EXPERIENCE", "PROJECTS", "RESEARCH", "LEADERSHIP"],
    experience: { "BdREN Innovation": ALL, "Fleet AI": [0], Freelance: [0] },
    projects: {
      Stocktake: [2],
      OurJob: [0],
      Holdfast: [0],
      "Chrome Extensions": ALL,
      Bloop: [0],
    },
    /** The thesis by its title alone. */
    shortResearch: true,
  },
];

const stop = (message) => {
  console.error(`make-resume-variants: ${message}`);
  process.exit(1);
};

// The file is cut at its own "%----SUMMARY----" lines.
const parts = source.split(/^%-+([A-Z]+)-+\n/m);
const head = parts[0];
const sections = {};
for (let i = 1; i < parts.length; i += 2) sections[parts[i]] = parts[i + 1];
for (const name of ["HEADING", "SUMMARY", "EDUCATION", "SKILLS", "EXPERIENCE", "PROJECTS", "RESEARCH", "LEADERSHIP"]) {
  if (!sections[name]) stop(`the main resume has no ${name} section`);
}
sections.LEADERSHIP = sections.LEADERSHIP.replace("\\end{document}", "");

/**
 * A section's entries, each cut into its heading and its bullets, with the
 * text before the first and after the last. `command` starts an entry.
 */
function entries(section, command) {
  const chunks = section.split(new RegExp(`^(?=[ \\t]*\\\\${command}\\b)`, "m"));
  const before = chunks.shift();
  const END = "\\resumeItemListEnd\n";
  const last = chunks.at(-1);
  const cut = last.lastIndexOf(END) + END.length;
  const after = last.slice(cut);
  chunks[chunks.length - 1] = last.slice(0, cut);
  return {
    before,
    after,
    items: chunks.map((chunk) => {
      const [, heading, list] = /^([\s\S]*?)[ \t]*\\resumeItemListStart\n([\s\S]*?)[ \t]*\\resumeItemListEnd/.exec(chunk) ?? stop(`cannot read an entry: ${chunk.slice(0, 80)}`);
      return { heading, bullets: list.split("\n").filter((line) => line.trim().startsWith("\\resumeItem{")) };
    }),
  };
}

function choose({ before, after, items }, wanted) {
  const body = Object.entries(wanted).map(([name, which]) => {
    const found = items.filter((e) => e.heading.includes(`{${name}`) || e.heading.includes(`: ${name}`));
    if (found.length !== 1) stop(`"${name}" names ${found.length} entries in the main resume`);
    const [{ heading, bullets }] = found;
    const kept = which === ALL ? bullets : which.map((i) => bullets[i] ?? stop(`"${name}" has no bullet ${i}`));
    return `${heading}          \\resumeItemListStart\n${kept.join("\n")}\n          \\resumeItemListEnd\n`;
  });
  return `${before}${body.join("\n")}${after}`;
}

/** The three skill lines in another order. The "\\" sits between lines, not
    after the last. */
function skills(section, order) {
  const lines = section.split("\n").filter((l) => l.includes("\\textbf{"));
  const rows = order.map((name) => {
    const line = lines.find((l) => l.trim().startsWith(`\\textbf{${name}}`)) ?? stop(`no skills line starts with ${name}`);
    return line.replace(/\s*\\\\\s*$/, "");
  });
  const first = section.indexOf(lines[0]);
  const end = section.indexOf(lines.at(-1)) + lines.at(-1).length;
  return `${section.slice(0, first)}${rows.join(" \\\\\n")}${section.slice(end)}`;
}

/** Cut the thesis to its title: the bold part of the bullet. */
const shorten = (section) => section.replace(/(\\resumeItem\{\\textbf\{Undergraduate thesis[^{}]*\})[^{}]*\}/, "$1}");

mkdirSync(work, { recursive: true });
mkdirSync(out, { recursive: true });

const projects = entries(sections.PROJECTS, "resumeProjectHeading");
const jobs = entries(sections.EXPERIENCE, "resumeSubheading");

for (const v of VARIANTS) {
  const built = {
    ...sections,
    SUMMARY: `{\\small ${v.summary}}\n\\vspace{-6pt}\n\n`,
    SKILLS: skills(sections.SKILLS, v.skills),
    EXPERIENCE: v.experience ? choose(jobs, v.experience) : sections.EXPERIENCE,
    PROJECTS: choose(projects, v.projects),
    RESEARCH: v.shortResearch ? shorten(sections.RESEARCH) : sections.RESEARCH,
  };
  const tex = [
    // No dates or random ids in the PDF, so building it twice gives one file.
    head.replace("\\begin{document}", "\\pdfinfoomitdate=1\n\\pdftrailerid{}\n\\begin{document}"),
    ...["HEADING", "SUMMARY", ...v.sections].map((name) => `%-----------${name}-----------\n${built[name]}`),
    "\\end{document}\n",
  ].join("");
  writeFileSync(join(work, `${v.file}.tex`), tex);

  try {
    execFileSync("pdflatex", ["-interaction=nonstopmode", "-halt-on-error", `${v.file}.tex`], { cwd: work, stdio: "pipe" });
  } catch (error) {
    stop(`pdflatex failed on ${v.file}\n${String(error.stdout ?? error).slice(-1200)}`);
  }
  const log = readFileSync(join(work, `${v.file}.log`), "latin1");
  const pages = Number(/Output written on [\s\S]*?\((\d+)\s+pages?/.exec(log)?.[1]);
  if (!(pages <= v.pages)) stop(`${v.file} is ${pages} pages, over its limit of ${v.pages}`);
  const wide = [...log.matchAll(/Overfull \\hbox \(([\d.]+)pt/g)].filter((m) => Number(m[1]) > 1);
  if (wide.length) stop(`${v.file} has ${wide.length} line(s) past the margin, the widest by ${wide[0][1]}pt`);

  copyFileSync(join(work, `${v.file}.pdf`), join(out, `${v.file}.pdf`));
  console.log(`${v.file}.pdf  ${pages} page${pages === 1 ? "" : "s"}`);
}
