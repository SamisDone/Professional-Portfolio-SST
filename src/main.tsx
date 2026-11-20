import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import "./motion.css";
import { AppShell } from "./App.tsx";
import TransitionRouter from "./lib/TransitionRouter.tsx";
import { loadPage, preloadOnIntent } from "./lib/pages";

const app = (
  <StrictMode>
    <TransitionRouter>
      <AppShell />
    </TransitionRouter>
  </StrictMode>
);

/**
 * Hydrated, not re-rendered: React adopts the prerendered DOM instead of
 * throwing it away and building it again, so nothing typed or focused before
 * the script arrives is lost. A page served without prerendered markup (the
 * dev server) is rendered from scratch.
 */
const start = () => {
  const root = document.getElementById("root")!;
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
};

// The prerendered page stays on screen until its code has arrived.
const first = loadPage(window.location.pathname);
if (first) first.then(start, start);
else start();
preloadOnIntent();
