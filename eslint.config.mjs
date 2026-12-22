import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  // Report existing browser-state synchronization without changing its timing.
  {
    files: ["hooks/use-elapsed-time.ts", "pages/index.tsx", "pages/chat-stream.tsx"],
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  // The existing chat overlay selects comments based on the current time.
  {
    files: ["pages/chat-stream.tsx"],
    rules: { "react-hooks/purity": "warn" },
  },
]);
