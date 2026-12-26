/**
 * A place to break after an "@". The ACL paper's title carries
 * "Loading@DravidianLangTech", one unbreakable run that reached the rule of
 * its cell on Home at 1024px and pushed Research sideways at 320px; now it can
 * turn the line at the sign.
 */
export const breakable = (title: string) =>
  title.split("@").flatMap((part, i) => (i === 0 ? [part] : ["@", <wbr key={i} />, part]));
