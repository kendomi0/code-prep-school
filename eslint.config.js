import js from "@eslint/js";
import globals from "globals";
import { defineConfig, globalIgnores } from "eslint/config";
import vitestGlobals from "eslint-plugin-vitest-globals";
import reactHooks from 'eslint-plugin-react-hooks';

export default defineConfig([
  globalIgnores([
    "dist/**",
  ]),
  {
    rules: {
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
  reactHooks.configs.flat.recommended,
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
    files: ["**/*.test.{js,jsx}", "**/*.spec.{js,jsx}"],
    ...vitestGlobals.configs["flat/recommended"],
  },
]);
