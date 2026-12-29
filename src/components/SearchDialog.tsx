import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { search, SUGGESTIONS, type Entry } from "../lib/search";
import Arrow from "./Arrow";

const optionId = (i: number) => `search-option-${i}`;

/**
 * The search itself: a modal <dialog> holding a field and a list of links.
 *
 * Focus stays in the field the whole time. Up and Down move the marked row,
 * which the field names through aria-activedescendant, and Enter follows it.
 * The rows are real links, so a middle click or Ctrl click opens a tab as it
 * would anywhere else.
 */
export default function SearchDialog({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement | null>(null);
  const list = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const blank = !query.trim();
  const results = blank ? SUGGESTIONS : search(query);

  useEffect(() => {
    dialog.current?.showModal();
    const html = document.documentElement;
    html.style.setProperty("--scrollbar", `${window.innerWidth - html.clientWidth}px`);
    html.classList.add("menu-open");
    return () => html.classList.remove("menu-open");
  }, []);

  const mark = (i: number) => {
    setActive(i);
    document.getElementById(optionId(i))?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    // A key that is still composing a letter, in Bangla say, is not for us.
    if (event.nativeEvent.isComposing || !results.length) return;
    const last = results.length - 1;
    const to =
      event.key === "ArrowDown" ? (active === last ? 0 : active + 1) : event.key === "ArrowUp" ? (active === 0 ? last : active - 1) : undefined;
    if (to !== undefined) {
      event.preventDefault();
      mark(to);
    } else if (event.key === "Enter") {
      event.preventDefault();
      document.getElementById(optionId(active))?.click();
    }
  };

  const onPick = (event: MouseEvent) => {
    // A new tab leaves this one, and the search, as they are.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    onClose();
  };

  const row = (entry: Entry, i: number) => {
    const selected = i === active;
    const props = {
      id: optionId(i),
      role: "option",
      "aria-selected": selected,
      tabIndex: -1,
      onClick: onPick,
      onPointerMove: () => !selected && setActive(i),
      className: `block border-b border-ink px-4 py-3 text-ink no-underline ${selected ? "bg-section-tint" : ""}`,
    };
    const body = (
      <>
        <span className="flex items-baseline justify-between gap-4">
          <span className="t-body font-semibold">
            {entry.title} {entry.file && <Arrow dir="out" />}
          </span>
          <span className="t-label shrink-0 text-ink">{entry.kind}</span>
        </span>
        <span className="search-note t-small mt-1 text-ink">{entry.note}</span>
      </>
    );
    return entry.file ? (
      <a key={entry.href} href={entry.href} target="_blank" rel="noopener noreferrer" {...props}>
        {body}
      </a>
    ) : (
      <Link key={`${entry.href} ${entry.title}`} to={entry.href} {...props}>
        {body}
      </Link>
    );
  };

  const count = blank ? "" : results.length === 1 ? "1 result" : `${results.length} results`;

  return (
    <dialog
      ref={dialog}
      aria-label="Search this site"
      className="search"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="search-sheet border-4 border-ink bg-paper">
        <div className="flex gap-3 border-b-2 border-ink p-3">
          <input
            autoFocus
            type="search"
            role="combobox"
            aria-label="Search this site"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results.length ? optionId(active) : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
            placeholder="A project, a tool or a page"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              if (list.current) list.current.scrollTop = 0;
            }}
            onKeyDown={onKeyDown}
            className="field min-w-0 flex-1"
          />
          <button type="button" onClick={onClose} className="btn btn-secondary press shrink-0">
            Close
          </button>
        </div>
        <div ref={list} id="search-results" role="listbox" aria-label={blank ? "Pages and resumes" : "Results"} className="search-list">
          {results.map(row)}
        </div>
        {!results.length && (
          <p className="t-body m-0 p-4">
            Nothing here matches “{query.trim()}”. Try a project's name, a tool such as Rust, or a year.
          </p>
        )}
        <div className="flex items-center justify-between gap-4 border-t-2 border-ink px-4 py-2">
          <span className="t-label text-ink-2">{count || "Pages and resumes"}</span>
          <span aria-hidden className="t-label hidden text-ink-2 [@media(hover:hover)]:block">
            Up, down, Enter, Esc
          </span>
        </div>
        {/* Read out as the results change, since focus never leaves the field. */}
        <p role="status" className="sr-only">
          {blank ? "" : results.length ? count : `Nothing matches ${query.trim()}`}
        </p>
      </div>
    </dialog>
  );
}
