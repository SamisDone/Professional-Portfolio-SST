import { useEffect, useLayoutEffect, useRef, useState, type ImgHTMLAttributes, type Ref } from "react";
import type { Project } from "../data/content";
import { captionFor, shotLoop, shotPreview } from "../lib/projects";
import { ProofMark } from "./ui";

/** useLayoutEffect warns when rendered to a string; this is the same hook
    with the warning removed, since there is nothing to measure on a server. */
const useIsoLayoutEffect = typeof window === "undefined" ? () => {} : useLayoutEffect;

/**
 * A screenshot in AVIF and WebP, at 700px and 1400px so a screen takes its 1x
 * or 2x size, with the 1400px JPEG for a browser that reads neither. The
 * variants are written by scripts/optimise-shots.mjs and
 * scripts/make-image-variants.py.
 */
export function ShotPicture({
  src,
  sizes,
  imgRef,
  ...img
}: { src: string; sizes: string; imgRef?: Ref<HTMLImageElement> } & Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "sizes">) {
  const stem = src.replace(/\.(jpg|jpeg|png)$/i, "");
  const set = (ext: string) => `${stem}-700.${ext} 700w, ${stem}.${ext} 1400w`;
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img ref={imgRef} src={src} sizes={sizes} {...img} />
    </picture>
  );
}

/**
 * A short muted loop over a project's screenshot, playing only while on
 * screen, and never under reduced motion. With `hover`, it also waits until
 * the visitor is pointing at or focused inside the section around it, and its
 * project is the one showing. It takes no pointer events, so the picture's
 * link still opens it.
 */
function ShotVideo({ src, poster, hover, active }: { src: string; poster: string; hover?: boolean; active?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const state = useRef({ inView: false, hovering: false, active });
  const sync = useRef(() => {});

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    sync.current = () => {
      const s = state.current;
      if (s.inView && !motion.matches && (!hover || (s.hovering && s.active))) el.play().catch(() => {});
      else el.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      state.current.inView = entry.isIntersecting;
      sync.current();
    });
    observer.observe(el);
    const onMotion = () => sync.current();
    motion.addEventListener("change", onMotion);
    const area = hover ? el.closest("section") : null;
    const set = (hovering: boolean) => () => {
      state.current.hovering = hovering;
      sync.current();
    };
    const enter = set(true);
    const leave = set(false);
    area?.addEventListener("pointerover", enter);
    area?.addEventListener("pointerleave", leave);
    area?.addEventListener("focusin", enter);
    area?.addEventListener("focusout", leave);
    // A frame's video mounts when its row is picked, by which time the
    // pointer or focus is already inside the section and no pointerover or
    // focusin is coming until it moves again.
    if (area) {
      state.current.hovering = area.matches(":hover") || area.contains(document.activeElement);
      sync.current();
    }
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotion);
      area?.removeEventListener("pointerover", enter);
      area?.removeEventListener("pointerleave", leave);
      area?.removeEventListener("focusin", enter);
      area?.removeEventListener("focusout", leave);
    };
  }, [hover]);

  useEffect(() => {
    state.current.active = active;
    sync.current();
  }, [active]);

  return (
    <video
      ref={video}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      tabIndex={-1}
      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
    />
  );
}

/**
 * A screenshot shown as an exhibit: 16:10, a 2px ink frame, and a caption bar
 * saying what it is, where it was captured and when.
 *
 * Until the file decodes, the frame shows a 20px preview of the same picture,
 * scaled up, with the caption already in place, so nothing moves when it
 * arrives. The image fades in over 150ms. The server render, and so the page
 * with JavaScript off, shows the image tag as it is.
 */
export function Exhibit({
  project,
  sizes,
  priority = false,
  className = "",
  hoverVideo,
  active,
}: {
  project: Project;
  /** The `sizes` hint, so a phone takes the 700px file. */
  sizes: string;
  priority?: boolean;
  className?: string;
  /** In a project frame: a loop waits for hover and for its turn in the frame. */
  hoverVideo?: boolean;
  active?: boolean;
}) {
  const [loading, setLoading] = useState(typeof window !== "undefined");
  const img = useRef<HTMLImageElement | null>(null);
  const src = project.shot!;
  const preview = shotPreview(src);
  const loop = shotLoop(src);

  // A cached image can finish before React attaches onLoad.
  useIsoLayoutEffect(() => {
    if (img.current?.complete) setLoading(false);
  }, []);

  return (
    <figure className={`m-0 ${className}`}>
      {/* data-exhibit marks the frame the /work thumbnail grows into. */}
      <div
        data-exhibit={project.slug}
        className="relative border-2 border-ink bg-paper-2 bg-cover bg-top"
        style={{ aspectRatio: "16 / 10", backgroundImage: preview && `url(${preview})` }}
      >
        {/* The full-size file. With JavaScript, Inspect opens it in a sheet
            over the page instead (F4); without, this link is the way in. */}
        {/* The link's name is the picture's description plus "full size", so
            a screen reader hears what the screenshot shows, not only its title. */}
        <a href={src} data-inspect className="block h-full">
        <ShotPicture
          imgRef={img}
          src={src}
          sizes={sizes}
          alt={project.shotAlt ?? `${project.title} screenshot`}
          width={1400}
          height={875}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          onLoad={() => setLoading(false)}
          onError={() => setLoading(false)}
          data-loading={loading}
          className="exhibit-img block h-full w-full object-cover object-top"
        />
        <span className="sr-only">, full size</span>
        </a>
        {loop && <ShotVideo src={loop} poster={src} hover={hoverVideo} active={active} />}
      </div>
      <figcaption className="t-label border-2 border-t-0 border-ink px-3 py-2 text-ink-2">
        {captionFor(project)}
      </figcaption>
    </figure>
  );
}

/** A list's own small picture for a project, 16:10, growing into the case
    study's exhibit. Decorative: the title beside it is the link. */
export function Thumb({
  project,
  sizes,
  eager,
}: {
  project: Project;
  sizes: string;
  eager: boolean;
}) {
  if (!project.shot) return null;
  const preview = shotPreview(project.shot);
  return (
    <ShotPicture
      src={project.shot}
      data-exhibit={project.slug}
      sizes={sizes}
      alt=""
      width={700}
      height={438}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={{ backgroundImage: preview && `url(${preview})` }}
      className="aspect-[16/10] w-full border-2 border-ink bg-paper-2 bg-cover bg-top object-cover object-top"
    />
  );
}

/**
 * For work with no interface to photograph. The project's own measured
 * figures, split by ink rules, as tall as the figures need. The panel sizes
 * itself from its own width, not the viewport's: four across when it has the
 * room, as on a case study, and two by two in the 300px /work frame, where
 * four across ran the numbers into each other (.figures in index.css).
 * A 16:10 box the size of a screenshot left four small numbers floating in
 * 740px of nothing. The caption links where the figures are published. Never
 * a mocked-up screen standing in for a real one.
 */
export function FiguresPanel({ project, className = "" }: { project: Project; className?: string }) {
  const figures = (project.figures ?? []).slice(0, 4);
  return (
    <figure className={`figures m-0 ${className}`}>
      <dl className="figures-grid m-0 border-2 border-ink">
        {figures.map((f) => (
          <div
            key={f.label}
            // Reversed so the figure reads first while the markup keeps the
            // order a definition list requires: the term, then its value.
            className="flex flex-col-reverse justify-end gap-2"
          >
            <dt className="t-label text-ink-2">{f.label}</dt>
            <dd className="t-figure m-0">{f.value}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="t-label flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-2 border-t-0 border-ink px-3 py-2 text-ink-2">
        <span>{project.title} / Published results</span>
        {project.figuresSource && (
          <ProofMark href={project.figuresSource.href} className="t-label">
            {project.figuresSource.label}
          </ProofMark>
        )}
      </figcaption>
    </figure>
  );
}

/**
 * One frame showing whichever project is active. Each project that has been
 * shown stays in the frame, stacked in one grid cell, and the swap is a 200ms
 * crossfade. A project joins the stack the first time it is picked, so a frame
 * nobody hovers loads one image. Only the active one can take focus.
 */
export function ProjectFrame({
  projects,
  active,
  sizes,
  priority,
}: {
  projects: Project[];
  active: string;
  sizes: string;
  /** Which project's image is on the first screen and loads at high priority. */
  priority?: string;
}) {
  const [shown, setShown] = useState([active]);
  if (!shown.includes(active)) setShown([...shown, active]);
  return (
    <div className="frame-stack">
      {projects
        .filter((p) => shown.includes(p.slug))
        .map((p) => (
          <div key={p.slug} data-on={p.slug === active || undefined} inert={p.slug !== active}>
            <ProjectVisual project={p} sizes={sizes} priority={p.slug === priority} hoverVideo active={p.slug === active} />
          </div>
        ))}
    </div>
  );
}

/** The screenshot, or the figures, or nothing at all. Never an empty box. */
export function ProjectVisual(props: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
  hoverVideo?: boolean;
  active?: boolean;
}) {
  if (props.project.shot) return <Exhibit {...props} />;
  if (props.project.figures?.length) return <FiguresPanel project={props.project} className={props.className} />;
  return null;
}
