import assert from 'node:assert/strict';
import test from 'node:test';
import { ESLint } from 'eslint';

test('React, accessibility and import diagnostics still run on ESLint 10', async () => {
  const [result] = await new ESLint().lintText(
    'export default () => <img src="example.png" aria-madeup="invalid" />',
    { filePath: 'app/page.tsx' },
  );
  const rules = new Set(result.messages.map(message => message.ruleId));
  for (const rule of [
    'react/display-name',
    'jsx-a11y/alt-text',
    'jsx-a11y/aria-props',
    'import/no-anonymous-default-export',
  ]) {
    assert.ok(rules.has(rule), `Missing diagnostic from ${rule}`);
  }
});
