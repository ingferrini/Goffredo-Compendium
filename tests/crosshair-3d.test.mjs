import assert from 'node:assert/strict';
import test from 'node:test';

import {aimCrosshair3d, installCrosshair3d, regionPoint, snapPreview, snappedPosition} from '../scripts/platform/crosshair-3d.mjs';

const grid = {
  size: 100,
  distance: 5,
  // Square grid: mode 1 (centre) snaps to the cell centre; resolution -1 is handled by the half-cell shift.
  getSnappedPoint({x, y}) {
    return {x: Math.floor(x / 100) * 100 + 50, y: Math.floor(y / 100) * 100 + 50};
  }
};

function token(overrides = {}) {
  return {width: 1, height: 1, elevation: 0, getCenterPoint: () => ({x: 850, y: 850}), ...overrides};
}

function deps({point = {x: 1060, y: 840, elevation: 0}, distance = 10, occupied = false, threeD = true} = {}) {
  const calls = [];
  return {
    calls,
    is3dBoard: () => threeD,
    pickPoint: async (radius, resolution) => { calls.push(['pick', radius, resolution]); return point; },
    measure: (from, to) => { calls.push(['measure', from, to]); return distance; },
    occupied: () => occupied,
    notify: key => calls.push(['notify', key]),
    grid
  };
}

test('the picked region gives its centre at the height half-way between bottom and top', () => {
  const region = {bounds: {x: 1000, y: 800, width: 100, height: 100}, elevation: {bottom: -2.5, top: 2.5}};
  assert.deepEqual(regionPoint(region), {x: 1050, y: 850, elevation: 0});
  assert.deepEqual(regionPoint({...region, elevation: {bottom: 5, top: 15}}), {x: 1050, y: 850, elevation: 10});
});

test('snapping follows the CAT crosshair: odd tokens to the cell centre, even tokens to the vertex', () => {
  assert.deepEqual(snappedPosition({x: 1060, y: 840}, 1, grid), {x: 1050, y: 850});
  assert.deepEqual(snappedPosition({x: 1060, y: 840}, -1, grid), {x: 1100, y: 800});
});

test('on the 3D board the picked cell is returned like the CAT crosshair: top-left corner of the token', async () => {
  const d = deps();
  const result = await aimCrosshair3d({token: token(), maxRange: 15}, d);
  assert.deepEqual(result, {cancelled: false, x: 1000, y: 800, elevation: 0});
  assert.deepEqual(d.calls[0], ['pick', 2.5, 1]);
});

test('a cancelled 3D pick is a cancelled crosshair', async () => {
  const result = await aimCrosshair3d({token: token()}, deps({point: null}));
  assert.deepEqual(result, {cancelled: true});
});

test('a 3D point beyond the maximum range is refused', async () => {
  const d = deps({distance: 20});
  const result = await aimCrosshair3d({token: token(), maxRange: 15}, d);
  assert.deepEqual(result, {cancelled: true});
  assert.ok(d.calls.some(([type, key]) => type === 'notify' && key === 'GAC.Crosshair3d.OutOfRange'));
});

test('range is measured from the given centre point, less the fudge distance', async () => {
  const d = deps({distance: 17});
  const result = await aimCrosshair3d({token: token(), maxRange: 15, fudgeDistance: 5, centerpoint: {x: 100, y: 200}}, d);
  assert.equal(result.cancelled, false);
  const [, from] = d.calls.find(([type]) => type === 'measure');
  assert.deepEqual(from, {x: 100, y: 200, elevation: 0});
});

test('an occupied space is refused unless overlap checks are off', async () => {
  const refused = deps({occupied: true});
  assert.deepEqual(await aimCrosshair3d({token: token()}, refused), {cancelled: true});
  assert.ok(refused.calls.some(([type, key]) => type === 'notify' && key === 'GAC.Crosshair3d.Invalid'));
  const allowed = await aimCrosshair3d({token: token(), checkOverlap: false}, deps({occupied: true}));
  assert.equal(allowed.cancelled, false);
});

test("the caller's validity functions still decide", async () => {
  const d = deps();
  const seen = [];
  const result = await aimCrosshair3d({token: token(), validityFunctions: [(_crosshair, point) => { seen.push(point); return false; }]}, d);
  assert.deepEqual(result, {cancelled: true});
  assert.deepEqual(seen, [{x: 1050, y: 850, elevation: 0}]);
});

test('installed on CAT, the 2D board keeps the original crosshair untouched', async () => {
  const original = async options => ({from: 'cat', options});
  const crosshairUtils = {aimCrosshair: original};
  installCrosshair3d(crosshairUtils, deps({threeD: false}));
  const options = {token: token(), maxRange: 15};
  assert.deepEqual(await crosshairUtils.aimCrosshair(options), {from: 'cat', options});
});

test('installed on CAT, the 3D board uses the native placement; installing twice wraps once', async () => {
  const crosshairUtils = {aimCrosshair: async () => ({from: 'cat'})};
  const d = deps();
  installCrosshair3d(crosshairUtils, d);
  installCrosshair3d(crosshairUtils, d);
  assert.deepEqual(await crosshairUtils.aimCrosshair({token: token()}), {cancelled: false, x: 1000, y: 800, elevation: 0});
  assert.equal(d.calls.filter(([type]) => type === 'pick').length, 1);
});

test('the live preview snaps like the token to be placed, and Shift moves it freely', () => {
  const moves = [];
  const shape = {move: (position, options) => moves.push([position, options])};
  const onMove = snapPreview(1, grid);
  assert.equal(onMove({shape, position: {x: 1060, y: 840}, snap: true}), false);
  assert.equal(onMove({shape, position: {x: 1060, y: 840}, snap: false}), false);
  assert.deepEqual(moves, [[{x: 1050, y: 850}, {snap: false}], [{x: 1060, y: 840}, {snap: false}]]);
});

test('a caller asking for the centre (anchorTopLeft false) gets the centre', async () => {
  const result = await aimCrosshair3d({token: token(), crosshairsConfig: {anchorTopLeft: false}}, deps());
  assert.deepEqual(result, {cancelled: false, x: 1050, y: 850, elevation: 0});
});
