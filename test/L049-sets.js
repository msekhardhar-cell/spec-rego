import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rego } from '../src/index.js';

const run = (query, extra = {}) => rego({ query, ...extra });

test('set intersection (&)', () => {
  assert.equal(run('{1, 2} & {2, 3}'), '[{"expressions":[{"text":"{1, 2} \u0026 {2, 3}","value":[2]}]}]');
});

test('set union (|)', () => {
  assert.equal(run('{1, 2} | {2, 3}'), '[{"expressions":[{"text":"{1, 2} | {2, 3}","value":[1,2,3]}]}]');
});

test('intersection(set of sets)', () => {
  assert.equal(run('intersection({{1, 2}, {2, 3}})'), '[{"expressions":[{"text":"intersection({{1, 2}, {2, 3}})","value":[2]}]}]');
  assert.equal(run('intersection(set())'), '[{"expressions":[{"text":"intersection(set())","value":[]}]}]');
});

test('union(set of sets)', () => {
  assert.equal(run('union({{1, 2}, {2, 3}})'), '[{"expressions":[{"text":"union({{1, 2}, {2, 3}})","value":[1,2,3]}]}]');
});

test('sets type error', () => {
  assert.throws(() => run('{1} & 1'), (err) => err.code === 'rego_type_error' || err.code === 'eval_type_error');
  assert.throws(() => run('1 | {1}'), (err) => err.code === 'rego_type_error' || err.code === 'eval_type_error');
  assert.throws(() => run('intersection({1})'), (err) => err.code === 'rego_type_error' || err.code === 'eval_type_error');
});
