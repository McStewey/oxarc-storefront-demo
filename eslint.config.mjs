import { defineConfig, globalIgnores } from 'eslint/config';
import { fixupPluginRules } from '@eslint/compat';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  // eslint-plugin-react 7 uses context.getFilename(), removed in ESLint 10.
  ...nextVitals.map(config => config.plugins?.react
    ? { ...config, plugins: { ...config.plugins, react: fixupPluginRules(config.plugins.react) } }
    : config),
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'build/**', '.cloudflare/output/**', 'next-env.d.ts']),
]);

export default eslintConfig;
