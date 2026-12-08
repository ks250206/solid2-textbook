import assert from 'node:assert/strict';
import { test } from 'node:test';
import { decodeRuns, filterRuns, parseNewRun, parseSearch, type Run } from './model.ts';

const runs: Run[] = [{ id:'a', title:'基板', technique:'XRD', done:true },
  { id:'b', title:'セル', technique:'EIS', done:false }];
test('search normalizes query and unknown status', () => {
  assert.deepEqual(parseSearch([' eis ', 'xps'], 'unknown'), { q:'eis', status:'all' });
});
test('measurement method and completion filters combine', () => {
  assert.deepEqual(filterRuns(runs, { q:'eis', status:'open' }), [runs[1]]);
  assert.deepEqual(filterRuns(runs, { q:'eis', status:'done' }), []);
});
test('input accepts trimmed titles and rejects invalid input', () => {
  assert.deepEqual(parseNewRun(' a ', 'XPS'), { ok:true, value:{ title:'a', technique:'XPS' } });
  assert.equal(parseNewRun(' ', 'XRD').ok, false);
  assert.equal(parseNewRun('a', 'bogus').ok, false);
  assert.equal(parseNewRun('a'.repeat(81), 'XRD').ok, false);
});
test('local storage data rejects duplicates and invalid structure', () => {
  assert.deepEqual(decodeRuns(JSON.stringify(runs)), runs);
  assert.throws(() => decodeRuns(JSON.stringify([runs[0], runs[0]])));
  assert.throws(() => decodeRuns('{"items":[]}'));
});
