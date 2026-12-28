import queryPlugin from "@tanstack/eslint-plugin-query";
import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  ...coreWebVitals,
  ...typescript,
  ...queryPlugin.configs["flat/recommended"],
  globalIgnores([".next/**", ".github/**", "out/**", "build/**", "next-env.d.ts"]),
]);
