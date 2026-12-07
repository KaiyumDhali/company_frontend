import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { prefetchAll, prefetchRest } from "@/lib/queryClient";
import { IMAGE_BASE, PROD_IMAGE_BASE } from "@/api";

// If an image is missing on the local backend, retry once from production storage.
if (IMAGE_BASE !== PROD_IMAGE_BASE) {
  document.addEventListener(
    "error",
    (e) => {
      const el = e.target;
      if (el instanceof HTMLImageElement && !el.dataset.fallback && el.src.startsWith(IMAGE_BASE)) {
        el.dataset.fallback = "1";
        el.src = el.src.replace(IMAGE_BASE, location.protocol + PROD_IMAGE_BASE);
      }
    },
    true
  );
}

// Fire the data request immediately (in parallel with React rendering)
prefetchAll().finally(() => {
  const idle = (cb: () => void) =>
    "requestIdleCallback" in window ? (window as any).requestIdleCallback(cb) : setTimeout(cb, 300);

  idle(() => {
    prefetchRest();
    // preload every page chunk so route changes are instant
    import("./pages/About");
    import("./pages/Services");
    import("./pages/Products");
    import("./pages/Portfolio");
    import("./pages/Contact");
  });
});

createRoot(document.getElementById("root")!).render(<App />);
