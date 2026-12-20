import js from "@eslint/js";
import globals from "globals";
import { defineConfig, globalIgnores } from "eslint/config";
import vitestGlobals from "eslint-plugin-vitest-globals";

export default defineConfig([
  globalIgnores([
    "dist/**",
  ]),
  {
    rules: {
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
  },
  {
    files: ["**/*.test.js", "**/*.spec.js"],
    ...vitestGlobals.configs["flat/recommended"],
  },
]);
