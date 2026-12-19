// 3D Canvas board: CAT's crosshair cannot pick a point there, but Foundry's native Region placement can.
// CAT (and the premades built on it) reach every crosshair through crosshairUtils.aimCrosshair, so wrapping
// that one function fixes summons, displacement and teleports on the 3D board. The 2D board keeps CAT's crosshair.
import {localize} from '../shared/foundry.mjs';

const WRAPPED = Symbol('goffredo.crosshair3d');

export function is3dBoard() {
  return !!globalThis.game?.Levels3DPreview?._active;
}

// The placed Region's centre, at the height half-way between its bottom and top (the picked surface).
export function regionPoint(region) {
  const {x, y, width, height} = region.bounds;
  const {bottom = 0, top = 0} = region.elevation ?? {};
  return {x: x + width / 2, y: y + height / 2, elevation: Math.round(((bottom + top) / 2) * 100) / 100};
}

// Same rule as CAT's Crosshairs.getSnappedPosition.
export function snappedPosition({x, y}, resolution, grid) {
  const shift = resolution < 0 ? grid.size / 2 : 0;
  const snapped = grid.getSnappedPoint({x: x - shift, y: y - shift}, {mode: 1, resolution});
  return {x: snapped.x + shift, y: snapped.y + shift};
}

// Live preview: the circle snaps like the token that will be placed, so the cell shown is the cell used.
// Shift disables snapping, as everywhere in Foundry.
export function snapPreview(resolution, grid) {
  return ({shape, position, snap}) => {
    shape.move(snap ? snappedPosition(position, resolution, grid) : position, {snap: false});
    return false;
  };
}

async function pickPoint(radiusFeet, resolution) {
  const {canvas, game} = globalThis;
  const region = await canvas.regions.placeRegion({
    name: 'Destination',
    shapes: [{type: 'circle', x: 0, y: 0, radius: radiusFeet * canvas.dimensions.distancePixels}],
    color: game.user.color,
    restriction: {enabled: false},
    displayMeasurements: true,
    ownership: {[game.user.id]: 3}
  }, {create: false, onMove: snapPreview(resolution, canvas.grid)});
  return region ? regionPoint(region) : null;
}

function occupied(rect, elevation, ownToken) {
  const area = new globalThis.PIXI.Rectangle(rect.x, rect.y, rect.width, rect.height);
  return globalThis.canvas.tokens.placeables.some(placeable =>
    placeable.document !== ownToken && placeable.bounds.intersects(area) && Math.abs((placeable.document.elevation ?? 0) - elevation) < 2);
}

const defaultDeps = {
  is3dBoard,
  pickPoint,
  measure: (from, to) => globalThis.canvas.grid.measurePath([from, to]).distance,
  occupied,
  notify: key => globalThis.ui?.notifications?.warn(localize(key)),
  get grid() { return globalThis.canvas.grid; }
};

export async function aimCrosshair3d(options = {}, deps = defaultDeps) {
  const {token, maxRange, crosshairsConfig = {}, centerpoint, checkOverlap = true, fudgeDistance = 0, validityFunctions = []} = options;
  const grid = deps.grid;
  const cells = crosshairsConfig.size ? (2 * crosshairsConfig.size) / grid.distance : (token?.width ?? 1);
  const resolution = crosshairsConfig.resolution ?? (token ? (token.width % 2 ? 1 : -1) : 1);
  const picked = await deps.pickPoint((cells * grid.distance) / 2, resolution);
  if (!picked) return {cancelled: true};

  const point = {...snappedPosition(picked, resolution, grid), elevation: picked.elevation};
  const origin = {...(centerpoint ?? token?.getCenterPoint?.() ?? point), elevation: token?.elevation ?? point.elevation};
  if (maxRange && deps.measure(origin, point) - fudgeDistance > maxRange) {
    deps.notify('GAC.Crosshair3d.OutOfRange');
    return {cancelled: true};
  }

  const width = (crosshairsConfig.size ? cells : (token?.width ?? 1)) * grid.size;
  const height = (crosshairsConfig.size ? cells : (token?.height ?? 1)) * grid.size;
  const rect = {x: point.x - width / 2 + 1, y: point.y - height / 2 + 1, width: width - 2, height: height - 2};
  const blocked = (checkOverlap && deps.occupied(rect, point.elevation, token))
    || validityFunctions.some(valid => !valid(null, point));
  if (blocked) {
    deps.notify('GAC.Crosshair3d.Invalid');
    return {cancelled: true};
  }
  // CAT's crosshair defaults to anchorTopLeft: callers get the token's top-left corner, not the centre.
  if (crosshairsConfig.anchorTopLeft === false) return {cancelled: false, ...point};
  return {cancelled: false, x: point.x - width / 2, y: point.y - height / 2, elevation: point.elevation};
}

export function installCrosshair3d(crosshairUtils, deps = defaultDeps) {
  const original = crosshairUtils?.aimCrosshair;
  if (typeof original !== 'function' || original[WRAPPED]) return;
  const wrapped = async function aimCrosshair(options) {
    return deps.is3dBoard() ? aimCrosshair3d(options, deps) : original.call(this, options);
  };
  wrapped[WRAPPED] = true;
  crosshairUtils.aimCrosshair = wrapped;
}
