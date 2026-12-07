import assert from 'node:assert/strict';
import { test } from 'node:test';
import { run, sample } from './tool.mjs';

test('handles representative input and rejects invalid input', () => {
  const rendered = run(sample.input);
  assert.match(rendered, /a \\\| b/);
  assert.equal(run(rendered), rendered);
  assert.throws(() => run('| one | two |\n| --- |'), /column count/);
});
