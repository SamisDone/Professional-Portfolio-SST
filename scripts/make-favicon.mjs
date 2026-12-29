/*
 * Draws the mark (src/lib/logo.ts) into public/: favicon.svg, favicon.ico at
 * 16, 32 and 48px, and for public/site.webmanifest icon-192.png, icon-512.png
 * and icon-maskable-512.png. A phone may cut the last one to a circle, so the
 * mark is smaller on it, inside the middle 80% that is always kept.
 *
 * Browsers that read the SVG never ask for this file, but crawlers, feed
 * readers and older browsers ask for /favicon.ico by name. Each size is a PNG
 * inside the ICO container, which every browser since IE11 reads.
 *
 * Run by hand after changing the mark, never during a build, and then
 * scripts/make-og.mjs, which draws it on the social cards:
 *
 *   node scripts/make-favicon.mjs
 */
import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { logoSvg } from "../src/lib/logo.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(resolve(root, "src/index.css"), "utf8");
const token = (name) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`))[1];
// Pink, the colour of Home, which is what the header shows there.
const svg = logoSvg(token("ink"), token("paper"), token("pink"));
writeFileSync(resolve(root, "public/favicon.svg"), svg);
const SIZES = [16, 32, 48];

const browser = await chromium.launch();
const pngs = [];
for (const size of [...SIZES, 192, 512]) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(
    `<!doctype html><style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`,
  );
  const png = await page.screenshot({ type: "png" });
  if (SIZES.includes(size)) pngs.push(png);
  else writeFileSync(resolve(root, `public/icon-${size}.png`), png);
  await page.close();
}
{
  const page = await browser.newPage({ viewport: { width: 512, height: 512 } });
  await page.setContent(
    `<!doctype html><style>*{margin:0}body{height:512px;display:grid;place-items:center;background:${token("ink")}}svg{display:block;width:336px;height:336px}</style>${svg}`,
  );
  writeFileSync(resolve(root, "public/icon-maskable-512.png"), await page.screenshot({ type: "png" }));
}
await browser.close();

// ICONDIR, one ICONDIRENTRY per size, then the PNGs.
const header = Buffer.alloc(6 + 16 * SIZES.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(SIZES.length, 4);
let offset = header.length;
SIZES.forEach((size, i) => {
  const at = 6 + 16 * i;
  header.writeUInt8(size, at);
  header.writeUInt8(size, at + 1);
  header.writeUInt8(0, at + 2);
  header.writeUInt8(0, at + 3);
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(pngs[i].length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += pngs[i].length;
});

const ico = Buffer.concat([header, ...pngs]);
writeFileSync(resolve(root, "public/favicon.ico"), ico);
console.log(`favicon.ico: ${SIZES.join(", ")}px, ${(ico.length / 1024).toFixed(1)}kB`);
