import assert from 'node:assert/strict';
import { test } from 'node:test';
import { run, sample } from './tool.mjs';

test('handles representative input and rejects invalid input', () => {
  const rendered = run(sample.input);
  assert.match(rendered, /a \\\| b/);
  assert.equal(run(rendered), rendered);
  assert.throws(() => run('| one | two |\n| --- |'), /column count/);
});

test('keeps unmatched backticks as literal text', () => {
  const rendered = run('| Label | Notes |\n| --- | --- |\n| Type a ` here | Works |');
  assert.match(rendered, /Type a ` here\s*\| Works/);
  assert.equal(run(rendered), rendered);
});

test('pairs only equal-length, unescaped backtick runs', () => {
  const input = '| Label | Notes |\n| --- | --- |\n| ``x | y`` plus ` | Works |';
  assert.match(run(input), /``x \| y`` plus `\s*\| Works/);

  const escaped = '| Label | Notes |\n| --- | --- |\n| x ` y \\` | Works |';
  assert.match(run(escaped), /x ` y \\`\s*\| Works/);
});
