import { useEffect, useRef, useState, type ComponentType } from "react";
import { flushSync } from "react-dom";

type Dialog = ComponentType<{ onClose: () => void }>;

let loading: Promise<Dialog> | undefined;
/** The dialog and the search list are a chunk of their own, fetched when the
    button is pointed at, so no page pays for them until someone searches. */
const load = () =>
  (loading ??= import("./SearchDialog").then(
    (m) => m.default,
    (error) => {
      // Not cached, so the next press tries again.
      loading = undefined;
      throw error;
    },
  ));

const warm = () => void load().catch(() => {});

/**
 * The Search button in the header, and Ctrl K or Cmd K from anywhere. The
 * shortcut stands down while another dialog is open. If the dialog's code
 * cannot be fetched, the button goes to the page that lists every project.
 */
export default function Search() {
  const [Dialog, setDialog] = useState<Dialog | null>(null);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement | null>(null);

  const show = () => {
    load().then(
      (component) => {
        setDialog(() => component);
        setOpen(true);
      },
      () => window.location.assign("/repositories"),
    );
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || event.shiftKey || event.altKey) return;
      if (event.ctrlKey === event.metaKey) return;
      if (document.querySelector("dialog[open]")) {
        // Pressed again inside the search itself, it must not reach the
        // browser's own Ctrl K, which would leave the page.
        if (document.querySelector("dialog.search[open]")) event.preventDefault();
        return;
      }
      event.preventDefault();
      show();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  /** Shuts it and hands focus back to the button, unless a page change is
      about to move focus to the new page's heading. */
  const close = () => {
    flushSync(() => setOpen(false));
    button.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={show}
        onPointerEnter={warm}
        onFocus={warm}
        aria-label="Search"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        title="Search (Ctrl K)"
        className="btn btn-secondary press search-button"
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 16 16"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="square"
        >
          <circle cx="6.5" cy="6.5" r="4.5" />
          <path d="M10 10l4 4" />
        </svg>
      </button>
      {open && Dialog && <Dialog onClose={close} />}
    </>
  );
}
