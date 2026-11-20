import { certificates, competitions, leadership } from "../data/content";
import Entry from "./Entry";
import { Button } from "./ui";
import DecodeText from "./DecodeText";

/**
 * Club roles, competitions and certificates, as two ledgers side by side
 * built from the same entry row as About.
 */
/** Certificates shown on a phone before "Show all". */
const PHONE_CERTS = 5;

/** The courses, by name: the ledger here. Every certificate, with its image,
    is on /certificates. */
const COURSES = certificates.filter((c) => c.group === "course").map((c) => `${c.title}, ${c.issuer}`);

export default function Activities() {
  return (
    <>
      <section className="shell tier-a">
        <DecodeText tabIndex={-1} className="t-h1 band max-w-[18ch]">
          Outside the terminal.
        </DecodeText>
        <div className="mt-6">
          <Button to="/certificates" variant="primary">
            View all {certificates.length} certificates
          </Button>
        </div>
      </section>

      <div className="shell tier-b grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <section aria-labelledby="leadership">
            <h2 id="leadership" className="t-h3">
              Leadership
            </h2>
            <ol data-ledger="top" className="m-0 mt-4 list-none p-0">
              {leadership.map((l) => (
                <Entry key={l.org} title={l.role} meta={l.org} period={l.period} note={l.note} />
              ))}
            </ol>
          </section>

          <section aria-labelledby="certifications" className="mt-8">
            <h2 id="certifications" className="t-h3">
              Courses and training
            </h2>
            {/* On a phone the list stops at five; the rest open in place from
                a native disclosure, so every certificate is still in the HTML.
                From sm the whole list shows and the disclosure is not drawn. */}
            <ul data-ledger="bottom" className="m-0 mt-4 grid list-none border-t-2 border-ink p-0 sm:grid-cols-2 sm:gap-x-6">
              {COURSES.map((c, i) => (
                <li key={c} className={`tint-row t-small border-b border-ink py-2 ${i >= PHONE_CERTS ? "max-sm:hidden" : ""}`}>
                  {c}
                </li>
              ))}
            </ul>
            {COURSES.length > PHONE_CERTS && (
              <details className="mt-3 sm:hidden">
                <summary className="link tap t-small cursor-pointer font-semibold">
                  Show all {COURSES.length} courses
                </summary>
                <ul className="m-0 grid list-none p-0">
                  {COURSES.slice(PHONE_CERTS).map((c) => (
                    <li key={c} className="t-small border-b border-ink py-3">
                      {c}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        </div>

        <section aria-labelledby="competitions" className="lg:col-span-6">
          <h2 id="competitions" className="t-h3">
            Competitions
          </h2>
          <ol data-ledger="top" className="m-0 mt-4 list-none p-0">
            {competitions.map((c) => (
              <Entry key={c.event} title={c.result} meta={c.event} period={c.period} note={c.note} receipts={c.receipts} />
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
