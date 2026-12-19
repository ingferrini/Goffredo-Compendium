import {MODULE_ID} from '../constants.mjs';

// CAT summon animation for the echo: it appears on scorched ground in a quick burst of smoke and leaves in a puff of ash.
export const ECHO_ANIMATION = Object.freeze({source: MODULE_ID, identifier: 'echoAshes'});

const FILES = {
  scorch: 'Library/Generic/Fire/ScorchedEarth_01_Black_800x800.webm',
  burst: 'Library/Generic/Smoke/SmokePuff01_01_Regular_Grey_400x400.webm',
  puff: 'Library/Generic/Smoke/SmokePuff01_02_Regular_Grey_400x400.webm',
  smoke: 'Library/Generic/Smoke/SmokePlumesLoop01_01_Regular_Grey_400x400.webm'
};
// Lingering smoke on the 2D board: one plume on each corner of the echo, turned toward its centre.
// The cloud sits in the top-left of the JB2A frame, so a plume centred on the bottom-right corner covers the token; mirroring serves the other corners.
const SMOKE_NAME = `${MODULE_ID}.echoSmoke`;
const SMOKE_CORNERS = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
const SMOKE_SCALE = 2.2;
const SMOKE_OPACITY = 0.3;
const APPEAR_DELAY_MS = 200;
const FADE_IN_MS = 300;
const FADE_OUT_MS = 600;

const defaultDeps = {
  get Sequence() { return globalThis.Sequence; },
  get modules() { return globalThis.game?.modules; },
  wait: ms => new Promise(resolve => globalThis.setTimeout(resolve, ms)),
  endEffects: filter => globalThis.Sequencer?.EffectManager?.endEffects(filter)
};

function jb2aPath(file, modules) {
  const folder = modules?.get('jb2a_patreon')?.active ? 'jb2a_patreon' : 'JB2A_DnD5e';
  return `modules/${folder}/${file}`;
}

async function playLingeringSmoke(token, path, deps) {
  const sequence = new deps.Sequence();
  for (const [x, y] of SMOKE_CORNERS) {
    const plume = sequence.effect().file(path(FILES.smoke)).attachTo(token, {bindAlpha: true, bindVisibility: true})
      .scaleToObject(SMOKE_SCALE).opacity(SMOKE_OPACITY)
      .spriteOffset({x: 0.5 * x * (token.width ?? 1), y: 0.5 * y * (token.height ?? 1)}, {gridUnits: true})
      .persist().fadeIn(500).name(SMOKE_NAME);
    if (x < 0) plume.mirrorX();
    if (y < 0) plume.mirrorY();
  }
  await sequence.play();
}

export function echoAnimationData(deps = defaultDeps) {
  const path = file => jb2aPath(file, deps.modules);
  return {
    ...ECHO_ANIMATION,
    name: 'Echo: ashes',
    inputs: ['summon', 'location', 'token'],
    requirements: ['JB2A_DnD5e'],
    macros: {
      // The token is created invisible so it can appear inside the smoke.
      prePlace(_summon, _location, preToken) {
        preToken.updateSource({alpha: 0});
      },
      async postPlace(_summon, _location, token) {
        if (deps.Sequence) {
          await new deps.Sequence()
            .effect().file(path(FILES.scorch)).atLocation(token).scaleToObject(1.8).belowTokens()
            .fadeIn(300).fadeOut(1500).duration(3500)
            .effect().file(path(FILES.burst)).atLocation(token).scaleToObject(2)
            .play();
          await deps.wait(APPEAR_DELAY_MS);
        }
        await token.update({alpha: 1}, {animation: {duration: FADE_IN_MS}});
        if (deps.Sequence) await playLingeringSmoke(token, path, deps);
      },
      async preRemove(_summon, token) {
        deps.endEffects?.({name: SMOKE_NAME, object: token});
        if (deps.Sequence) {
          await new deps.Sequence().effect().file(path(FILES.puff)).atLocation(token).scaleToObject(1.8).play();
        }
        await token.update({alpha: 0}, {animation: {duration: FADE_OUT_MS}});
        await deps.wait(FADE_OUT_MS);
      }
    }
  };
}

// Swap: a burst of ash on each token, played where they stand just before they trade places.
export async function playSwapEffect(tokens, deps = defaultDeps) {
  if (!deps.Sequence) return;
  const sequence = new deps.Sequence();
  for (const token of tokens) {
    sequence.effect().file(jb2aPath(FILES.puff, deps.modules)).atLocation(token).scaleToObject(1.8);
  }
  await sequence.play();
}

export function registerEchoAnimation(catApi, deps = defaultDeps) {
  catApi.registerAnimation?.(echoAnimationData(deps));
}
