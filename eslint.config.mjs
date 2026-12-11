// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [{
  // `eslint .` lints everything it can reach; `next lint` used to skip these.
  ignores: [".next/**", "out/**", "build/**", "coverage/**", "next-env.d.ts", "public/storybook/**", "storybook-static/**"],
}, ...nextVitals, ...nextTypescript, ...storybook.configs["flat/recommended"]];

export default eslintConfig;
