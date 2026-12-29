import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import type { Project } from "../data/content";
import { scan } from "../lib/motion";
import { returningFrom } from "../lib/transitions";
import {
  ALL_PROJECTS,
  LEADING,
  MORE,
  WORK_FILTERS,
  WORK_INDEX,
  caseStudyPath,
  filtersOf,
  preloadShot,
  teamLine,
} from "../lib/projects";
import { ProjectFrame, Thumb } from "./Exhibit";
import { Label, ProofMark, TextLink } from "./ui";
import DecodeText from "./DecodeText";

/** useLayoutEffect warns when rendered to a string; there is nothing to
    measure on a server. */
const useIsoLayoutEffect = typeof window === "undefined" ? () => {} : useLayoutEffect;

/* The row is an index line: what kind of thing it is, not its summary. The
   summary and stack are on the case study and on /repositories. */
const COLS = "md:grid-cols-[40px_minmax(0,1fr)_minmax(0,1.4fr)_48px_128px]";

/** The kinds a list holds, so CSS can hide it with its heading when none match. */
const kindsIn = (list: Project[]) => [...new Set(list.flatMap(filtersOf))].join(" ");

/** The printed number is the project's place in the full list. Under a filter,
    index.css swaps it for a counter over the projects still shown, so a
    filtered list reads 01, 02, 03 and not 01, 06, 09. */
function Num({ n }: { n: number }) {
  return (
    <span data-rownum data-stamp className="inline-block">
      <span data-rownum-n>{String(n).padStart(2, "0")}</span>
    </span>
  );
}

/** The title, its link stretched over the whole entry. Live and Code sit
    above the stretch with their own targets. */
function Title({ project }: { project: Project }) {
  return (
    <h3 className="t-h3">
      <Link
        to={caseStudyPath(project)}
        className="text-ink no-underline after:absolute after:inset-0 after:z-10 after:content-['']"
      >
        <span data-morph-title={project.slug} className="inline-block">
          {project.title}
        </span>
      </Link>
    </h3>
  );
}

function Links({ project, className }: { project: Project; className: string }) {
  return (
    <div className={`relative z-20 flex items-baseline gap-4 ${className}`}>
      {project.live && (
        <ProofMark href={project.live} label={`${project.title}, live`} className="t-small">
          Live
        </ProofMark>
      )}
      {project.repo && (
        <TextLink href={project.repo} label={`${project.title} source code`} className="t-small">
          Code
        </TextLink>
      )}
    </div>
  );
}

/** One of the six that open the page: its screenshot, then what it is. Two
    across on a phone, where the summary waits for the case study. */
function Lead({ project, n }: { project: Project; n: number }) {
  return (
    <li
      data-kinds={filtersOf(project).join(" ")}
      data-slug={project.slug}
      onPointerEnter={() => preloadShot(project)}
      onFocus={() => preloadShot(project)}
    >
      <div data-row className="press press-quiet flex h-full flex-col [--fill-hover:var(--section-tint)] [--out-x:12px] [--out-y:12px]">
        <Thumb
          project={project}
          eager={n <= 3}
          sizes="(min-width: 1280px) 368px, (min-width: 1024px) 30vw, 46vw"
        />
        <Label className="mt-3 text-ink">
          <Num n={n} /> {project.kind}, {project.year}
        </Label>
        <div className="mt-2">
          <Title project={project} />
        </div>
        <p className="t-small mt-1 hidden sm:block">{project.summary}</p>
        {teamLine(project) && <Label className="mt-2">{teamLine(project)}</Label>}
        <Links project={project} className="mt-auto pt-3" />
      </div>
    </li>
  );
}

export function Row({ project, n, onPick }: { project: Project; n: number; onPick?: () => void }) {
  const pick = () => {
    preloadShot(project);
    onPick?.();
  };
  return (
    <li
      className="border-b border-ink"
      data-kinds={filtersOf(project).join(" ")}
      data-slug={project.slug}
      onPointerEnter={pick}
      onFocus={pick}
    >
      <div
        data-row
        className={`press press-quiet grid grid-cols-[24px_minmax(min-content,1fr)_auto] gap-x-3 md:gap-x-4 gap-y-1 py-2 [--fill-hover:var(--section-tint)] [--out-x:12px] md:items-start ${COLS}`}
      >
        <span className="t-label pt-1 text-ink">
          <Num n={n} />
        </span>
        <Title project={project} />
        {/* On a phone, under the title and as wide as the row, so the links
            beside the title do not squeeze it. */}
        <div className="col-span-2 col-start-2 [grid-row:2] md:hidden">
          <Label>
            {project.kind}, {project.year}
          </Label>
          {teamLine(project) && <Label className="mt-1">{teamLine(project)}</Label>}
        </div>
        <div className="hidden md:block">
          <p className="t-small">{project.kind}</p>
          {teamLine(project) && <Label className="mt-1">{teamLine(project)}</Label>}
        </div>
        <Label date className="hidden pt-1 md:block">
          {project.year}
        </Label>
        {/* On the narrowest phones a long one-word title keeps its width and
            the links stack instead. */}
        <Links project={project} className="flex-wrap justify-end gap-y-2" />
      </div>
    </li>
  );
}

const kindFrom = (search: string) => {
  const k = new URLSearchParams(search).get("kind");
  return WORK_FILTERS.some((f) => f.key === k) ? k : null;
};

/**
 * Every project on /work: the six that carry the most weight, each with its
 * screenshot, then the rest as one-line rows under "More projects". Each opens
 * a real page.
 *
 * Filters: chips by kind, worked out from content.ts. Each is a link with a
 * query string, so a filtered view can be shared. The inline script in
 * index.html copies ?kind= onto <html data-kind> before the first paint and
 * CSS hides the projects that do not match, so a shared link never shows every
 * one first. Choosing a chip collapses the ones that leave and moves the ones
 * that stay to their new places, in 250ms (src/motion.css). With JavaScript
 * off the page shows every project, with a note saying so.
 *
 * From 1024px a sticky exhibit frame beside the rows shows the pointed-at or
 * focused row's screenshot, the first row's by default; a phone gets text
 * rows only.
 */
export default function Work() {
  const { search } = useLocation();
  const kind = kindFrom(search);
  const frame = useRef<HTMLDivElement>(null);
  // Coming back from a case study, its row is the one in the frame.
  const [active, setActive] = useState<string>(
    () => MORE.find((p) => p.slug === returningFrom() && (p.shot || p.figures))?.slug ?? MORE.find((p) => p.shot || p.figures)?.slug ?? "",
  );
  const firstFrame = useRef(true);

  const visible = (p: Project) => !kind || filtersOf(p).includes(kind);
  const pick = (p: Project) => {
    if ((p.shot || p.figures) && p.slug !== active) setActive(p.slug);
  };

  // Apply the filter, inside the view transition that moves the rows
  // (lib/transitions.ts), or at once where there is none.
  useIsoLayoutEffect(() => {
    const html = document.documentElement;
    if (kind) html.dataset.kind = kind;
    else delete html.dataset.kind;
    // The frame follows: if its project was filtered out, the first one left.
    const current = MORE.find((p) => p.slug === active);
    if (current && !visible(current)) {
      const next = MORE.find((p) => visible(p) && (p.shot || p.figures));
      if (next) setActive(next.slug);
    }
  }, [kind]);

  // Leaving /work: the filter belongs to this page only.
  useEffect(() => () => void delete document.documentElement.dataset.kind, []);

  // A project new to the frame is handed to the motion layer.
  useEffect(() => {
    if (firstFrame.current) {
      firstFrame.current = false;
      return;
    }
    if (frame.current) scan(frame.current);
  }, [active]);

  const count = (key: string) => WORK_INDEX.filter((p) => filtersOf(p).includes(key)).length;

  return (
    <>
      <section className="shell tier-a">
        <DecodeText tabIndex={-1} className="t-h1 band">
          Selected projects.
        </DecodeText>
        <p className="t-lead mt-4 max-w-[52ch]">
          Six to start with, then the rest. Each opens a case study: how it turned out, the problem, and what I built.
        </p>
      </section>

      <section aria-label="Project index" className="shell tier-c">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <nav aria-label="Filter by kind">
          <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
            {[{ key: null, label: "All", n: WORK_INDEX.length }, ...WORK_FILTERS.map((f) => ({ ...f, n: count(f.key) }))].map(
              (f) => (
                <li key={f.label}>
                  <Link
                    to={f.key ? `/work?kind=${f.key}` : "/work"}
                    data-chip={f.key ?? "all"}
                    aria-current={kind === f.key ? "true" : undefined}
                    className="chip press t-small"
                  >
                    {f.label} <span className="t-label">{f.n}</span>
                  </Link>
                </li>
              ),
            )}
          </ul>
          <noscript>
            <p className="t-small mt-3">Filtering needs JavaScript, so every project is shown below.</p>
          </noscript>
        </nav>
        {/* The way on to every project, here rather than under the table. */}
        <TextLink to="/repositories" className="t-small">
          All {ALL_PROJECTS.length} projects
        </TextLink>
        </div>

        <div data-work-index>
          <div data-kinds={kindsIn(LEADING)}>
            <h2 className="sr-only">Start here</h2>
            <ol className="m-0 grid list-none grid-cols-2 gap-8 p-0 sm:gap-y-12 lg:grid-cols-3">
              {LEADING.map((p, i) => (
                <Lead key={p.slug} project={p} n={i + 1} />
              ))}
            </ol>
          </div>

          <div data-kinds={kindsIn(MORE)} className="tier-b">
            <h2 className="t-h2">More projects</h2>
            <div className="mt-4 lg:grid lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-9">
                <div aria-hidden className={`hidden gap-x-4 border-b-2 border-ink pb-2 md:grid ${COLS}`}>
                  {["No.", "Project", "What it is", "Year", "Proof"].map((h) => (
                    <Label as="span" key={h} className={`text-ink ${h === "Proof" ? "text-right" : ""}`}>
                      {h}
                    </Label>
                  ))}
                </div>
                <ol data-ledger="bottom" className="border-t-2 border-ink md:border-t-0">
                  {MORE.map((p, i) => (
                    <Row key={p.slug} project={p} n={LEADING.length + i + 1} onPick={() => pick(p)} />
                  ))}
                </ol>
              </div>
              <div className="hidden lg:col-span-3 lg:block">
                <div ref={frame} data-work-frame className="sticky top-24">
                  {active && <ProjectFrame projects={MORE} active={active} sizes="(min-width: 1280px) 300px, 24vw" />}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
