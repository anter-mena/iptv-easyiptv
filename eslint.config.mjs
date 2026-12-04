import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";
import reactHooks from "eslint-plugin-react-hooks";

export default defineConfig([
  globalIgnores(["dist/**", ".astro/**", ".vercel/**", "node_modules/**"]),
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { "react-hooks": reactHooks },
    rules: reactHooks.configs.recommended.rules,
  },
  {
    // Empty catch blocks are intentional (e.g. storage access that may throw).
    rules: { "no-empty": ["error", { allowEmptyCatch: true }] },
  },
  {
    // The GA4 and Clarity snippets are kept verbatim from the vendors.
    files: ["**/*.astro/**"],
    rules: { "prefer-rest-params": "off" },
  },
  {
    files: ["**/*.{js,mjs}"],
    languageOptions: { globals: { process: "readonly", console: "readonly", URL: "readonly", fetch: "readonly" } },
  },
]);
