import {MODULE_ID} from '../constants.mjs';

// CAT summon animation for the echo: it appears on scorched ground in a quick burst of smoke and leaves in a puff of ash.
export const ECHO_ANIMATION = Object.freeze({source: MODULE_ID, identifier: 'echoAshes'});

const FILES = {
  scorch: 'Library/Generic/Fire/ScorchedEarth_01_Black_800x800.webm',
  burst: 'Library/Generic/Smoke/SmokePuff01_01_Regular_Grey_400x400.webm',
  puff: 'Library/Generic/Smoke/SmokePuff01_02_Regular_Grey_400x400.webm'
};
const APPEAR_DELAY_MS = 200;
const FADE_IN_MS = 300;
const FADE_OUT_MS = 600;

const defaultDeps = {
  get Sequence() { return globalThis.Sequence; },
  get modules() { return globalThis.game?.modules; },
  wait: ms => new Promise(resolve => globalThis.setTimeout(resolve, ms))
};

function jb2aPath(file, modules) {
  const folder = modules?.get('jb2a_patreon')?.active ? 'jb2a_patreon' : 'JB2A_DnD5e';
  return `modules/${folder}/${file}`;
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
      },
      async preRemove(_summon, token) {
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
