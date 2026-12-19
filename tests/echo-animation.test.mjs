import assert from 'node:assert/strict';
import test from 'node:test';

import {ECHO_ANIMATION, echoAnimationData, playSwapEffect, registerEchoAnimation} from '../scripts/echo-knight/echo-animation.mjs';

function fakeSequence(log) {
  return class {
    constructor() { this.steps = []; }
    effect() { this.current = {calls: []}; this.steps.push(this.current); return this; }
    file(path) { this.current.file = path; return this; }
    play() { log.push(this.steps.map(step => step.file)); return Promise.resolve(); }
  };
}

// Builder calls the fake does not define (atLocation, fadeIn, ...) are accepted and chained.
function deps({patreon = false} = {}) {
  const played = [];
  const Base = fakeSequence(played);
  const Sequence = new Proxy(Base, {
    construct(target) {
      const instance = new target();
      const proxy = new Proxy(instance, {
        get(object, key) {
          if (key in object) {
            const value = object[key];
            return typeof value === 'function' ? (...args) => {
              const result = value.apply(object, args);
              return result === object ? proxy : result;
            } : value;
          }
          return () => proxy;
        }
      });
      return proxy;
    }
  });
  const modules = new Map([['jb2a_patreon', {active: patreon}], ['JB2A_DnD5e', {active: true}]]);
  const ended = [];
  return {played, ended, deps: {Sequence, modules, wait: async () => {}, endEffects: filter => ended.push(filter)}};
}

function token() {
  const updates = [];
  return {updates, alpha: 1, async update(data, options) { updates.push([data, options]); Object.assign(this, data); }};
}

test('the echo animation is a CAT animation of this module', () => {
  assert.deepEqual(ECHO_ANIMATION, {source: 'goffredo-compendium', identifier: 'echoAshes'});
  const data = echoAnimationData();
  assert.equal(data.source, 'goffredo-compendium');
  assert.equal(data.identifier, 'echoAshes');
  assert.deepEqual(data.requirements, ['JB2A_DnD5e']);
  assert.deepEqual(data.inputs, ['summon', 'location', 'token']);
});

test('registration hands the animation to CAT', () => {
  const calls = [];
  registerEchoAnimation({registerAnimation(data) { calls.push(data); }});
  assert.equal(calls.length, 1);
  assert.equal(calls[0].identifier, 'echoAshes');
});

test('registration is skipped on a CAT without animations', () => {
  assert.doesNotThrow(() => registerEchoAnimation({}));
});

test('the echo is placed invisible, then appears on scorched ground in a burst of smoke', async () => {
  const {played, deps: d} = deps();
  const {macros} = echoAnimationData(d);
  const preToken = {source: {}, updateSource(data) { Object.assign(this.source, data); }};
  await macros.prePlace({}, {x: 0, y: 0}, preToken);
  assert.equal(preToken.source.alpha, 0);

  const placed = token();
  await macros.postPlace({}, {x: 0, y: 0}, placed);
  assert.deepEqual(played, [[
    'modules/JB2A_DnD5e/Library/Generic/Fire/ScorchedEarth_01_Black_800x800.webm',
    'modules/JB2A_DnD5e/Library/Generic/Smoke/SmokePuff01_01_Regular_Grey_400x400.webm'
  ], Array(4).fill('modules/JB2A_DnD5e/Library/Generic/Smoke/SmokePlumesLoop01_01_Regular_Grey_400x400.webm')]);
  assert.equal(placed.alpha, 1);
});

test('the echo leaves its lingering smoke behind when dismissed', async () => {
  const {ended, deps: d} = deps();
  const leaving = token();
  await echoAnimationData(d).macros.preRemove({}, leaving);
  assert.deepEqual(ended, [{name: 'goffredo-compendium.echoSmoke', object: leaving}]);
});

test('the echo leaves in a puff of ash', async () => {
  const {played, deps: d} = deps();
  const leaving = token();
  await echoAnimationData(d).macros.preRemove({}, leaving);
  assert.deepEqual(played, [['modules/JB2A_DnD5e/Library/Generic/Smoke/SmokePuff01_02_Regular_Grey_400x400.webm']]);
  assert.equal(leaving.alpha, 0);
});

test('JB2A Patreon files are used when that module is active', async () => {
  const {played, deps: d} = deps({patreon: true});
  await echoAnimationData(d).macros.preRemove({}, token());
  assert.match(played[0][0], /^modules\/jb2a_patreon\//);
});

test('without Sequencer the echo still appears', async () => {
  const {deps: d} = deps();
  const {macros} = echoAnimationData({...d, Sequence: undefined});
  const placed = token();
  placed.alpha = 0;
  await macros.postPlace({}, {x: 0, y: 0}, placed);
  assert.equal(placed.alpha, 1);
});

test('the swap bursts ash on both tokens in one sequence', async () => {
  const {played, deps: d} = deps();
  await playSwapEffect([token(), token()], d);
  const puff = 'modules/JB2A_DnD5e/Library/Generic/Smoke/SmokePuff01_02_Regular_Grey_400x400.webm';
  assert.deepEqual(played, [[puff, puff]]);
});

test('the swap needs no Sequencer', async () => {
  const {deps: d} = deps();
  await assert.doesNotReject(playSwapEffect([token()], {...d, Sequence: undefined}));
});
