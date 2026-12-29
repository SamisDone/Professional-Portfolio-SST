import { about, education, principles, profile } from "../data/content";
import Entry from "./Entry";
import Trajectory from "./Trajectory";
import { caseStudyPath, skillReceipts } from "../lib/projects";
import { Button, Label, ProofMark, TextLink } from "./ui";
import DecodeText from "./DecodeText";

/** "IEEE paper", "ACL paper": the publisher named last in a venue. */
const paperName = (venue: string) => `${venue.split(", ").at(-1)?.split(" ")[0]} paper`;

/**
 * One skill and its receipt: the first live project that uses it, or a
 * published paper when no project does, with the rest behind a native
 * disclosure, so all of it is in the HTML and works without JavaScript.
 */
function Skill({ name }: { name: string }) {
  const { projects, papers } = skillReceipts(name);
  const links = [
    ...projects.map((p) => (
      <TextLink key={p.slug} to={caseStudyPath(p)} label={`${name}, used in ${p.title}`} className="t-small">
        {p.title}
      </TextLink>
    )),
    ...papers.map((m) => (
      <ProofMark key={m.href} href={m.href!} label={`${name}, in the paper ${m.title}`} className="t-small">
        {paperName(m.venue)}
      </ProofMark>
    )),
  ];
  const [first, ...rest] = links;
  return (
    <li className="grid grid-cols-[auto_1fr] items-baseline gap-x-3">
      <span className="t-body font-semibold">{name}</span>
      {/* The receipts have a column of their own, so a "+N" that wraps, and
          the list it opens, hang under the first receipt. */}
      <span className="tap-row flex flex-wrap items-baseline gap-x-5 gap-y-1">
        {first}
        {rest.length > 0 && (
          <details className="skill-more">
            <summary className="link tap t-small">+{rest.length}</summary>
            <ul className="tap-row m-0 mt-1 flex list-none flex-col gap-1 p-0">
              {rest.map((link, i) => (
                <li key={i}>{link}</li>
              ))}
            </ul>
          </details>
        )}
      </span>
    </li>
  );
}

/** The photo, in the same 2px ink frame as the screenshots. */
function Portrait() {
  const { src, alt } = profile.portrait;
  const stem = src.replace(/\.jpg$/, "");
  return (
    <picture className="w-24 shrink-0 self-start sm:w-28 lg:col-span-2 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:w-full">
      <source
        type="image/avif"
        srcSet={`${stem}-320.avif 320w, ${stem}.avif 640w`}
        sizes="(min-width: 1024px) 180px, (min-width: 640px) 112px, 96px"
      />
      <img src={src} alt={alt} width={640} height={800} decoding="async" className="block h-auto w-full border-2 border-ink" />
    </picture>
  );
}

/**
 * Who I am beside where I study. Education is the first thing a recruiter
 * checks, so it takes the top of the right column, with the term-by-term
 * chart under the CGPA line so the figure and the climb read together.
 *
 * The markup is in phone order: the heading, the first paragraph, the two
 * buttons, Education, then the rest of the paragraphs, so a phone reaches the
 * resume and the degree before the longer story. From `lg` the grid puts the
 * buttons straight under the heading and the paragraphs below them, with
 * Education spanning the right column. The last row takes any spare height,
 * so a tall right column never opens gaps between the paragraphs.
 *
 * The photo sits beside the heading at every width. From `lg` it runs down
 * past the buttons too, so it adds no length to the page.
 */
export default function About() {
  const [first, ...rest] = about.paragraphs;
  return (
    <>
      <div className="shell tier-a grid lg:grid-cols-12 lg:grid-rows-[auto_auto_auto_1fr] lg:gap-x-8">
        <div className="flex gap-4 lg:contents">
          <DecodeText tabIndex={-1} className="t-h1 band min-w-0 max-w-[18ch] flex-1 sm:max-w-[12ch] lg:col-span-5 lg:max-w-none lg:self-start lg:row-start-1">
            Build, then ask why.
          </DecodeText>
          <Portrait />
        </div>
        <p className="t-lead mt-8 max-w-measure lg:col-span-7 lg:row-start-3">{first}</p>
        <div className="mt-8 flex flex-wrap gap-4 lg:col-span-5 lg:row-start-2">
          <Button href={profile.resumeUrl} variant="primary">
            Download the resume
          </Button>
          <Button href={profile.linkedin}>LinkedIn</Button>
          <TextLink href={profile.resumeMdUrl} label="Resume in Markdown" className="t-small self-center">
            Resume in Markdown
          </TextLink>
        </div>

        <section
          aria-labelledby="education"
          className="mt-12 lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:mt-0"
        >
          <h2 id="education" className="t-h3">
            Education
          </h2>
          <ol className="m-0 mt-4 list-none p-0">
            {education.map((e) => (
              <Entry key={e.school} title={e.award} meta={e.school} period={e.period} note={e.note} />
            ))}
          </ol>
          <div className="mt-12">
            <Trajectory />
          </div>
        </section>

        <div className="mt-12 flex flex-col gap-4 lg:col-span-7 lg:row-start-4 lg:mt-4">
          {rest.map((p) => (
            <p key={p.slice(0, 24)} className="t-body max-w-measure">
              {p}
            </p>
          ))}
        </div>
      </div>

      <section aria-labelledby="principles" className="shell tier-b">
        <div className="border-t-4 border-ink pt-6">
          <h2 id="principles" className="t-h3">
            What I hold myself to
          </h2>
          <ul className="m-0 mt-4 grid list-none p-0 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <li
                key={p.title}
                className={`flex flex-col border-t border-ink py-4 sm:pr-6 ${i > 0 ? "lg:border-l-2 lg:pl-6" : ""} ${
                  i % 2 === 1 ? "sm:border-l-2 sm:pl-6" : ""
                }`}
              >
                <h3 className="t-body m-0 font-semibold">{p.title}</h3>
                <p className="t-body m-0 mt-1">{p.text}</p>
                <p className="tap-row m-0 mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-3">
                  {p.links.map((l) => (
                    <TextLink key={l.to} to={l.to} className="t-small">
                      {l.label}
                    </TextLink>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="stack" className="shell tier-b">
        <div className="border-t-4 border-ink pt-6">
          <h2 id="stack" className="t-h3">
            What I work with
          </h2>
          <dl className="m-0 mt-4 grid sm:grid-cols-2 lg:grid-cols-4">
            {about.stack.map((group, i) => (
              <div
                key={group.group}
                className={`border-t border-ink py-4 sm:pr-6 ${i > 0 ? "lg:border-l-2 lg:pl-6" : ""} ${
                  i % 2 === 1 ? "sm:border-l-2 sm:pl-6" : ""
                }`}
              >
                <Label as="dt">{group.group}</Label>
                <dd className="m-0 mt-2">
                  <ul className="tap-row m-0 flex list-none flex-col gap-2 p-0">
                    {group.items.map((item) => (
                      <Skill key={item} name={item} />
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
