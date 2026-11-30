/**
 * Records the looping clip a project's screenshot plays on the site, and the
 * same clip as a GIF for the GitHub profile README.
 *
 *   node scripts/record-loops.mjs           # all of them
 *   node scripts/record-loops.mjs bloop     # just this one
 *
 * Each clip is recorded off the live product, like the stills from
 * scripts/capture-shots.mjs, and starts on the same page the still shows, so
 * the frame does not jump when the video takes over from its poster.
 *
 *   public/shots/<id>-loop.mp4   H.264, 1120px, no audio. The site finds it at
 *                                build time (vite.config.ts) and plays it over
 *                                the screenshot, never under reduced motion.
 *   .loops/<id>.gif              640px, 10fps, for the profile repository's
 *                                assets/ folder. Not committed here.
 *
 * Playwright moves a real mouse but draws no pointer, so a clip that clicks
 * carries a small cursor dot, appended to document.body. It is the only thing
 * in a clip that is not the product.
 *
 * Needs a Playwright browser (npx playwright install chromium) and ffmpeg
 * with libx264 on the PATH.
 */
import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const shots = join(root, "public", "shots");
const gifs = join(root, ".loops");
const tmp = join(gifs, "raw");
// The size scripts/capture-shots.mjs takes its stills at, so a clip and its
// poster frame the page the same way.
const W = 1400;
const H = 875;

const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/** The cursor dot: ink with a paper ring, so it reads on any ground. */
const CURSOR = () => {
  const add = () => {
    if (document.getElementById("rl-cursor")) return;
    const dot = document.createElement("div");
    dot.id = "rl-cursor";
    dot.style.cssText =
      "position:fixed;left:-40px;top:-40px;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;" +
      "background:#111;border:3px solid #f3f1ec;z-index:2147483647;pointer-events:none;transition:transform 80ms";
    document.body.append(dot);
    addEventListener("mousemove", (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
    }, true);
    addEventListener("mousedown", () => (dot.style.transform = "scale(0.7)"), true);
    addEventListener("mouseup", () => (dot.style.transform = ""), true);
  };
  if (document.body) add();
  else addEventListener("DOMContentLoaded", add);
};

/** Moves the mouse to the middle of a locator in visible steps. */
async function pointAt(page, locator, steps = 18) {
  const box = await locator.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps });
}

const LOOPS = [
  // Bloop on the home page, where its still is taken: the globe turns, Start
  // listening opens the intro, Esc skips to Listen's map, and the needle is
  // walked with Shift and the arrow keys, ten degrees a press, from the Bay
  // of Bengal south past the equator and west across the open Indian Ocean,
  // so every stop has a reading. The readout under the map changes with
  // every move. The sound it makes is the
  // product, and a silent clip cannot carry it; the readout is what can.
  {
    id: "bloop",
    url: "https://bloop-ptsd.pages.dev/",
    async setup(page) {
      await page.mouse.move(W * 0.62, H * 0.3);
    },
    async act(page) {
      await pause(1600);
      await pointAt(page, page.getByRole("button", { name: "Start listening" }), 16);
      await pause(250);
      await page.getByRole("button", { name: "Start listening" }).click();
      await pause(2300);
      await page.keyboard.press("Escape");
      // The keyboard drives the rest, so the pointer leaves the frame.
      await page.evaluate(() => document.getElementById("rl-cursor")?.remove());
      await pause(1500);
      await page.locator("#sound-map").focus();
      for (const key of ["Down", "Down", "Down", "Left", "Left", "Left"]) {
        await page.keyboard.press(`Shift+Arrow${key}`);
        await pause(650);
      }
      await pause(900);
    },
  },
];

/**
 * Records one loop. `setup` runs before the clip counts; the WebM is cut from
 * the moment `act` begins, so a slow first load never opens on a blank frame.
 */
async function record(browser, loop) {
  const dir = join(tmp, loop.id);
  rmSync(dir, { recursive: true, force: true });
  const born = Date.now();
  const ctx = await browser.newContext({
    viewport: { width: W, height: H },
    recordVideo: { dir, size: { width: W, height: H } },
  });
  await ctx.addInitScript(CURSOR);
  const page = await ctx.newPage();
  await page.goto(loop.url, { waitUntil: "networkidle", timeout: 60000 });
  // Give the page's entry animations time to settle, as the stills do.
  await pause(3500);
  if (loop.setup) await loop.setup(page);
  const start = (Date.now() - born) / 1000;
  await loop.act(page);
  const end = (Date.now() - born) / 1000;
  await ctx.close();
  const webm = join(dir, readdirSync(dir).find((f) => f.endsWith(".webm")));
  const cut = ["-y", "-loglevel", "error", "-ss", start.toFixed(2), "-to", end.toFixed(2), "-i", webm];

  const mp4 = join(shots, `${loop.id}-loop.mp4`);
  execFileSync("ffmpeg", [
    ...cut,
    // 1120px covers the case study's exhibit at 1.5x; faststart puts the
    // index first so the poster can hand over before the file has arrived.
    "-vf", "fps=30,scale=1120:-2:flags=lanczos",
    "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p",
    "-movflags", "+faststart", "-an",
    mp4,
  ]);

  const gif = join(gifs, `${loop.id}.gif`);
  execFileSync("ffmpeg", [
    ...cut,
    // The profile's other GIFs are 640x400. One palette for the whole clip,
    // built from what changes, keeps the map's colours steady frame to frame.
    "-vf",
    "fps=10,scale=640:-2:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];" +
      "[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle",
    "-loop", "0",
    gif,
  ]);

  const kb = (f) => `${Math.round(statSync(f).size / 1024)}kB`;
  console.log(`${loop.id}  ${(end - start).toFixed(1)}s  mp4 ${kb(mp4)}  gif ${kb(gif)}`);
}

const only = new Set(process.argv.slice(2));
const loops = only.size ? LOOPS.filter((l) => only.has(l.id)) : LOOPS;
const unknown = [...only].filter((id) => !LOOPS.some((l) => l.id === id));
if (unknown.length) throw new Error(`no such loop: ${unknown.join(", ")}`);

mkdirSync(tmp, { recursive: true });
const browser = await chromium.launch();
for (const loop of loops) await record(browser, loop);
await browser.close();
rmSync(tmp, { recursive: true, force: true });
