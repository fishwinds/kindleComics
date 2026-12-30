import test from 'node:test';
import assert from 'node:assert/strict';
import { shuffledTrackIndexes, tracksForLight } from './music-player.js';

test('the desk light selects seven daytime tracks or the three night tracks', () => {
  assert.deepEqual(tracksForLight('day'), [
    'gondola.mp3', 'a-moment-when-tension-breaks.mp3', 'barefoot-in-the-park.mp3',
    'waking-up-in-the-morning.mp3', 'yoin-joryo.mp3', 'seaside-street.mp3', 'aqua.mp3',
  ]);
  assert.deepEqual(tracksForLight('night'), [
    'fly-me-to-the-moon.mp3', 'em09a-new-piano-edit.mp3', 'kk-a09-miyagi.mp3',
  ]);
});

test('random order plays every track once per round and avoids repeating at the boundary', () => {
  for (const light of ['day', 'night']) {
    const tracks = tracksForLight(light);
    const repeat = shuffledTrackIndexes(tracks.length, undefined, () => 0.5)[0];
    const order = shuffledTrackIndexes(tracks.length, repeat, () => 0.5);
    assert.deepEqual([...order].sort((left, right) => left - right), tracks.map((_, i) => i));
    assert.notEqual(order[0], repeat);
  }
});

test('random order handles a single track', () => {
  assert.deepEqual(shuffledTrackIndexes(1, 0, () => 0), [0]);
});

test('random order can avoid a repeated track at the end of a prepended round', () => {
  for (const light of ['day', 'night']) {
    const count = tracksForLight(light).length;
    const repeat = shuffledTrackIndexes(count, undefined, () => 0.5).at(-1);
    const order = shuffledTrackIndexes(count, repeat, () => 0.5, 'last');
    assert.notEqual(order.at(-1), repeat);
  }
});
