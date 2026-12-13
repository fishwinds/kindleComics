import test from 'node:test';
import assert from 'node:assert/strict';
import { shuffledTrackIndexes } from './music-player.js';

test('random order plays every track once per round and avoids repeating at the boundary', () => {
  const order = shuffledTrackIndexes(9, 4, () => 0.5);

  assert.deepEqual([...order].sort((left, right) => left - right), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  assert.notEqual(order[0], 4);
});

test('random order handles a single track', () => {
  assert.deepEqual(shuffledTrackIndexes(1, 0, () => 0), [0]);
});

test('random order can avoid a repeated track at the end of a prepended round', () => {
  const order = shuffledTrackIndexes(9, 4, () => 0.5, 'last');

  assert.notEqual(order.at(-1), 4);
});
