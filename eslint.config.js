import globals from "globals";
import pluginJs from "@eslint/js";
import pluginReactConfig from "eslint-plugin-react/configs/recommended.js";
import pluginJsxA11y from "eslint-plugin-jsx-a11y/configs/recommended.js";

export default [
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    ...pluginJsxA11y,
    languageOptions: {
      ...pluginReactConfig.languageOptions,
      globals: globals.browser
    },
    rules: {
        ...pluginJsxA11y.rules,
        ...pluginReactConfig.rules,
    }
  },
  pluginJs.configs.recommended,
];