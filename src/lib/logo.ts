/**
 * The mark: two scripts in one letter. The paper strokes are a Latin S. With
 * the coloured strokes, which carry its top bar on into the headline, the arch
 * and the stem, the whole is the Bangla letter sa, the first letter of the
 * name in both scripts.
 *
 * Drawn as 8-unit strokes on a 64-unit ink square, so at 16px every straight
 * stroke is 2px and lands on whole pixels. The coloured strokes go first: the S
 * lies over the start of the arch.
 *
 * Read by components/Logo.tsx, and by scripts/make-favicon.mjs and
 * scripts/make-og.mjs, which draw the icons and the social cards from it.
 */
export const LOGO_BOX = 64;
export const LOGO_STROKE = 8;
export const LOGO_COLOUR = "M34 12H60M52 12V56M26 34C34 24 46 24 52 38";
export const LOGO_S = "M36 12H12V16C12 29 32 25 32 40A12 12 0 0 1 8 40V37";

/** The mark as a standalone SVG, for a file or a page outside the site. */
export const logoSvg = (ink: string, paper: string, colour: string, attributes = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LOGO_BOX} ${LOGO_BOX}"${attributes}>
  <rect width="${LOGO_BOX}" height="${LOGO_BOX}" fill="${ink}"/>
  <g fill="none" stroke-width="${LOGO_STROKE}">
    <path stroke="${colour}" d="${LOGO_COLOUR}"/>
    <path stroke="${paper}" d="${LOGO_S}"/>
  </g>
</svg>
`;
