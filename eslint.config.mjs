import globals from "globals";
import pluginJs from "@eslint/js";
import pluginReactConfig from "eslint-plugin-react/configs/recommended.js";
import { fixupConfigRules } from "@eslint/compat";
import pluginPrettier from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default [
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
  },
  {
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: globals.browser,
    },
  },
  pluginJs.configs.recommended,
  ...fixupConfigRules(pluginReactConfig),
  {
    plugins: {
      prettier: pluginPrettier,
    },
    rules: {
      ...prettierConfig.rules, // Disable rules that conflict with Prettier
      "prettier/prettier": [
        "error",
        { endOfLine: "auto", trailingComma: "es5" },
      ], // Treat Prettier issues as ESLint errors
      "no-unused-vars": [
        "error",
        { vars: "all", args: "after-used", ignoreRestSiblings: false },
      ],
      "comma-dangle": [
        "error",
        {
          arrays: "always-multiline", // Allow trailing commas in arrays and objects, but not in function parameters
          objects: "always-multiline",
          imports: "always-multiline",
          exports: "always-multiline",
          functions: "never", // Disable trailing commas in function parameters
        },
      ],
      "react/prop-types": "off",
    },
  },
];
