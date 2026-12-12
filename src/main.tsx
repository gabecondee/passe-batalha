import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import "./lib/safeDomMutations";
import App from "./App.tsx";
import "@fontsource-variable/nunito";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <App />
  </MotionConfig>,
);
