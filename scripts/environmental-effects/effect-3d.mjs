// 3D Canvas board: Sequencer effects are not drawn there. 3D Canvas has its own particle system, and its
// "jb2aexplosion" type shows any Sequencer database file as a camera-facing animation, with a short glow,
// a light flash and a small camera shake. The 2D board keeps the Sequencer effect only.
import {is3dBoard} from '../platform/crosshair-3d.mjs';

const PARTICLE_TYPE = 'jb2aexplosion';

const defaultDeps = {
  is3dBoard,
  get Particle3D() { return globalThis.Particle3D; },
  get gridSize() { return globalThis.canvas.grid.size; }
};

// 3D Canvas sizes this particle type at two grid cells per scale unit.
export function particleScale(location, gridSize, coverage = 100) {
  const cells = Math.max(location.width ?? 0, location.height ?? 0) / gridSize;
  return (cells / 2) * (coverage / 100);
}

// Plays the activation animation on the 3D board. Scene-wide effects are left to Sequencer: a single
// camera-facing animation the size of the whole scene cannot read as an effect.
// broadcast: false keeps a preview on the GM's screen.
export function play3dEffect(preset, location, {broadcast = true} = {}, deps = defaultDeps) {
  if (!deps.is3dBoard() || !deps.Particle3D || !location) return null;
  if (preset.placement?.mode === 'scene') return null;
  const scale = particleScale(location, deps.gridSize, preset.activationCoverage ?? 100);
  if (!(scale > 0)) return null;
  return new deps.Particle3D(PARTICLE_TYPE)
    .to({x: location.x, y: location.y, z: location.elevation ?? 0})
    .sprite(preset.animation)
    .scale(scale)
    .start(broadcast);
}
