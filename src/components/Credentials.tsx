import { Link } from "react-router-dom";
import { experience, research } from "../data/content";
import { breakable } from "../lib/breakable";
import { domainOf } from "../lib/projects";
import Arrow from "./Arrow";

type Card = { title: string; venue: string; line: string; href: string; internal?: boolean };

const [ieee, acl] = research;
/** Found by name: the list is in date order, so its first entry changes with
    every new job. */
const cortex = experience.find((role) => role.org.startsWith("Cortex"))!;

/** "Team Lead, crawler team (3-week industrial attachment)": the role is the
    title, and what kind of post it was opens the line under it. */
const [cortexRole, cortexKind] = cortex.role.replace(")", "").split(" (");

/** Both papers and the Cortex role, from the same entries their pages read. */
const CARDS: Card[] = [
  { title: ieee.title, venue: ieee.venue, line: ieee.note, href: ieee.href! },
  { title: acl.title, venue: acl.venue, line: acl.note, href: acl.href! },
  {
    title: cortexRole,
    venue: cortex.org,
    // The opening of the first point, up to its colon: the team, and what
    // Cortex is.
    line: `${cortexKind}. ${cortex.points[0].split(": ")[0]}.`,
    href: "/experience",
    internal: true,
  },
];

/**
 * The end of Home: the two papers and the Cortex role, drawn like the proof
 * row, so the page closes on evidence rather than on a lone button. One under
 * another below lg, three across from there.
 */
export default function Credentials() {
  return (
    <section aria-labelledby="credentials" className="shell tier-b">
      <h2 id="credentials" className="sr-only">
        Research and experience
      </h2>
      <ul className="m-0 grid list-none border-t-4 border-ink p-0 lg:grid-cols-3">
        {CARDS.map((card, i) => {
          const body = (
            <>
              <span className="t-label text-ink-2">{card.venue}</span>
              <h3 className="t-h3 mt-2">{breakable(card.title)}</h3>
              {/* Below lg a paper's own title says enough. */}
              <span className={`t-small mt-2 ${card.internal ? "block" : "hidden lg:block"}`}>{card.line}</span>
              <span className="t-label mt-auto block pt-3 text-ink-2">
                {card.internal ? card.href : domainOf(card.href)}
                {" "}
                <Arrow dir={card.internal ? "right" : "out"} />
              </span>
            </>
          );
          const cls =
            "press press-quiet flex h-full flex-col p-4 text-ink no-underline [--fill-hover:var(--section-tint)]";
          return (
            <li key={card.title} className={i > 0 ? "border-t-2 border-ink lg:border-l-2 lg:border-t-0" : ""}>
              {card.internal ? (
                <Link to={card.href} className={cls}>
                  {body}
                </Link>
              ) : (
                <a href={card.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {body}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
