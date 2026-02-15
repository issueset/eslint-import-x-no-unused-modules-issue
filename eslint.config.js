import js from "@eslint/js";
import { config, configs } from "typescript-eslint";
import { flatConfigs } from "eslint-plugin-import-x";

export default config(
  js.configs.recommended,
  configs.recommended,
  flatConfigs.recommended,
  flatConfigs.typescript,
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "import-x/no-unused-modules": [
        "error",
        {
          missingExports: true,
        },
      ],
    },
  },
);
