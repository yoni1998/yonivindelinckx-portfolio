import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  // Files to ignore
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      "build/**",
      ".cache/**",
      ".tmp/**",
      "coverage/**",
      "types/generated/**",
    ],
  },

  // JavaScript and TypeScript recommended rules
  {
    files: ["**/*.{js,mjs,cjs,ts,tsx}"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },

  // Node.js environment (Strapi backend)
  {
    files: [
      "config/**/*",
      "database/**/*",
      "src/**/*",
      "scripts/**/*",
      "types/**/*",
      "*.config.{js,mjs,cjs,ts}",
    ],
    ignores: ["src/admin/**"],
    languageOptions: {
      globals: globals.node,
    },
  },

  // Browser environment (Strapi admin customizations)
  {
    files: ["src/admin/**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      globals: globals.browser,
    },
  },

  // Project-specific rules
  {
    files: ["**/*.{js,mjs,cjs,ts,tsx}"],
    rules: {
      // Variables
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],

      // Code quality
      "no-console": "warn",
      "no-debugger": "error",
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: ["error", "always"],
      curly: ["error", "all"],

      // TypeScript
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          prefer: "type-imports",
          fixStyle: "separate-type-imports",
        },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
]);
