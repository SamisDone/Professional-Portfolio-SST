import { Link } from "react-router-dom";
import { howIWork } from "../data/content";
import Arrow from "./Arrow";

/**
 * The end of Home: three steps, each told through the project that taught it
 * and linking there. Drawn as the cards above it are, so the page closes on
 * work to open. One under another below lg, three across from there.
 */
export default function HowIWork() {
  return (
    <section aria-labelledby="how-i-work" className="shell tier-b">
      <div className="border-t-4 border-ink pt-6">
        <h2 id="how-i-work" className="t-h2">
          How I work
        </h2>
        <ol className="m-0 mt-6 grid list-none border-t-2 border-ink p-0 lg:grid-cols-3">
          {howIWork.map((step, i) => (
            <li key={step.title} className={i > 0 ? "border-t-2 border-ink lg:border-l-2 lg:border-t-0" : ""}>
              <Link
                to={step.to}
                className="press press-quiet flex h-full flex-col p-4 text-ink no-underline [--fill-hover:var(--section-tint)]"
              >
                <h3 className="t-h3">{step.title}</h3>
                <span className="t-body mt-2 block">{step.text}</span>
                <span className="t-label mt-auto block pt-4 text-ink-2">
                  {step.from} <Arrow dir="right" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
