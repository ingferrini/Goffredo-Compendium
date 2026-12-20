import assert from 'node:assert/strict';
import test from 'node:test';

import {particleScale, play3dEffect} from '../scripts/environmental-effects/effect-3d.mjs';
import {regionElevation} from '../scripts/environmental-effects/runtime.mjs';

const preset = {animation: 'jb2a.explosion.02.orange', activationCoverage: 100, placement: {mode: 'template', shape: 'circle'}};
const location = {x: 3500, y: 2100, width: 1600, height: 1600, elevation: 10};

function deps({threeD = true} = {}) {
  const calls = [];
  class Particle3D {
    constructor(type) { calls.push(['type', type]); }
    to(point) { calls.push(['to', point]); return this; }
    sprite(path) { calls.push(['sprite', path]); return this; }
    scale(value) { calls.push(['scale', value]); return this; }
    start(broadcast) { calls.push(['start', broadcast]); return 'particle-id'; }
  }
  return {calls, deps: {is3dBoard: () => threeD, Particle3D, gridSize: 100}};
}

test('the scale covers the placed area: a 40-foot radius on 5-foot cells is 16 cells across, scale 8', () => {
  assert.equal(particleScale({width: 1600, height: 1600}, 100), 8);
  assert.equal(particleScale({width: 1600, height: 800}, 100, 150), 12);
});

test('on the 3D board the activation plays at the area centre and surface, for every client', () => {
  const {calls, deps: d} = deps();
  assert.equal(play3dEffect(preset, location, {}, d), 'particle-id');
  assert.deepEqual(calls, [
    ['type', 'jb2aexplosion'],
    ['to', {x: 3500, y: 2100, z: 10}],
    ['sprite', 'jb2a.explosion.02.orange'],
    ['scale', 8],
    ['start', true]
  ]);
});

test('a preview stays on the GM screen', () => {
  const {calls, deps: d} = deps();
  play3dEffect(preset, location, {broadcast: false}, d);
  assert.deepEqual(calls.at(-1), ['start', false]);
});

test('the 2D board, a scene-wide effect, or a missing 3D Canvas play nothing', () => {
  const flat = deps({threeD: false});
  assert.equal(play3dEffect(preset, location, {}, flat.deps), null);
  assert.deepEqual(flat.calls, []);

  const scene = deps();
  assert.equal(play3dEffect({...preset, placement: {mode: 'scene'}}, location, {}, scene.deps), null);
  assert.deepEqual(scene.calls, []);

  assert.equal(play3dEffect(preset, location, {}, {is3dBoard: () => true, Particle3D: undefined, gridSize: 100}), null);
});

test('the area elevation is the picked surface, or 0 for an unbounded 2D Region', () => {
  assert.equal(regionElevation({elevation: {bottom: 10, top: 10}}), 10);
  assert.equal(regionElevation({elevation: {bottom: 0, top: 20}}), 10);
  assert.equal(regionElevation({elevation: {bottom: -Infinity, top: Infinity}}), 0);
  assert.equal(regionElevation({elevation: {bottom: 5, top: Infinity}}), 5);
  assert.equal(regionElevation(null), 0);
});
