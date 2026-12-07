import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { prefetchAll, prefetchRest } from "@/lib/queryClient";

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
