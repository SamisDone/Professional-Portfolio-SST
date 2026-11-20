import { certificateGroups, certificates } from "../data/content";
import { TextLink } from "./ui";
import DecodeText from "./DecodeText";

/**
 * The images in public/certificates, listed at build time (vite.config.ts),
 * by file stem. Each certificate in content.ts names its image by slug.
 */
const IMAGES = new Map(
  __CERTIFICATES__.map(({ file, thumb, thumb2x }) => [
    file.replace(/\.\w+$/, ""),
    {
      src: `/certificates/${file}`,
      thumb: thumb && `/certificates/${thumb}`,
      srcSet: thumb && thumb2x ? `/certificates/${thumb} 480w, /certificates/${thumb2x} 960w` : undefined,
    },
  ]),
);

/** A grid cell's width: three columns in the 1280px shell, two, or one. */
const CELL_SIZES = "(min-width: 1024px) min(384px, calc((100vw - 128px) / 3)), (min-width: 640px) calc((100vw - 80px) / 2), calc(100vw - 40px)";

/**
 * Every certificate, kept here rather than in a Drive folder: a thumbnail of
 * each in three groups, each opening full size in the same sheet as the
 * site's screenshots (Inspect, through `data-inspect`). Each row carries its
 * slug as an id, so Activities can link a placing straight to its
 * certificate (/certificates#nasa-space-apps-2026).
 */
export default function Certificates() {
  return (
    <>
      <section className="shell tier-a">
        <DecodeText tabIndex={-1} className="t-h1 band">
          Certificates.
        </DecodeText>
        <p className="t-body mt-6 max-w-[60ch]">
          All {certificates.length}, as images, newest first in each group. The ones I only had on paper are scanned
          from photographs. Select one to see it full size.
        </p>
      </section>

      {certificateGroups.map((group) => {
        const items = certificates.filter((c) => c.group === group.id);
        return (
          <section key={group.id} aria-labelledby={`certs-${group.id}`} className="shell tier-b">
            <h2 id={`certs-${group.id}`} className="t-h3">
              {group.title} <span className="t-label text-ink-2">{items.length}</span>
            </h2>
            <ul className="m-0 mt-4 grid list-none grid-cols-1 gap-x-4 gap-y-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((c) => {
                const image = IMAGES.get(c.slug);
                return (
                  <li key={c.slug} id={c.slug} className="scroll-mt-24">
                    <figure className="m-0">
                      {image && (
                        <a href={image.src} data-inspect="Certificate" className="block border-2 border-ink bg-paper-2" style={{ aspectRatio: "1.414" }}>
                          <img
                            src={image.thumb ?? image.src}
                            srcSet={image.srcSet}
                            sizes={image.srcSet && CELL_SIZES}
                            alt={`Certificate: ${c.title}, ${c.issuer}`}
                            loading="lazy"
                            decoding="async"
                            width={480}
                            height={339}
                            className="block h-full w-full object-contain"
                          />
                          <span className="sr-only">, full size</span>
                        </a>
                      )}
                      <figcaption className="t-small mt-2">
                        <span className="block font-semibold">{c.title}</span>
                        <span className="block text-ink-2">
                          {c.issuer}, {c.date}
                        </span>
                        {c.note && <span className="block text-ink-2">{c.note}</span>}
                      </figcaption>
                    </figure>
                    {c.verify && (
                      <p className="t-small m-0 mt-1">
                        <TextLink href={c.verify}>Verify on freeCodeCamp</TextLink>
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </>
  );
}
