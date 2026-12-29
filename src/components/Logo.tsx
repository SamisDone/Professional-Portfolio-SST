import { LOGO_BOX, LOGO_COLOUR, LOGO_S, LOGO_STROKE } from "../lib/logo";

/**
 * The mark (see lib/logo.ts), its second colour the one of the section the
 * page is in. Decoration beside a name or inside a labelled link, so it has no
 * name of its own.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox={`0 0 ${LOGO_BOX} ${LOGO_BOX}`} className={`block shrink-0 ${className}`}>
      <rect width={LOGO_BOX} height={LOGO_BOX} fill="var(--ink)" />
      <g fill="none" strokeWidth={LOGO_STROKE}>
        <path stroke="var(--section)" d={LOGO_COLOUR} />
        <path stroke="var(--paper)" d={LOGO_S} />
      </g>
    </svg>
  );
}
