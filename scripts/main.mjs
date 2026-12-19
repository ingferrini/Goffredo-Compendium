import {MODULE_ID} from './constants.mjs';
import {destroyEchoAtZeroHp, manifestEcho} from './echo-knight/manifest-echo.mjs';
import {registerMovementHooks} from './echo-knight/movement.mjs';
import {unleashIncarnation} from './echo-knight/unleash-incarnation.mjs';
import {greatWeaponFightingAutomation} from './features/great-weapon-fighting.mjs';
import {packTacticsAutomation} from './features/pack-tactics.mjs';
import {frammentoRunico, unattuneBacklash} from './items/frammento-runico.mjs';
import {piumaReginaCorvo} from './items/piuma-regina-corvo.mjs';
import {circleOfMortality} from './classes/circle-of-mortality.mjs';
import {inspiringSmiteAutomation} from './classes/inspiring-smite.mjs';
import {crusherAutomation} from './features/crusher.mjs';
import {dragonsBreath} from './spells/dragons-breath.mjs';
import {elementalBane} from './spells/elemental-bane.mjs';
import {enlargeReduce, registerEnlargeReduceCleanup} from './spells/enlarge-reduce.mjs';
import {vampiricTouch} from './spells/vampiric-touch.mjs';
import {melfsMinuteMeteors} from './spells/melfs-minute-meteors.mjs';
import {vengefulAssaultAutomation} from './species/vengeful-assault.mjs';
import {manifestMind} from './wizard/manifest-mind.mjs';
import {registerLegendaryResistance, registerLegendaryTurns} from './legendary/legendary.mjs';
import {registerProtocollo} from './campaign/protocollo-intangibilita.mjs';
import {api} from './proxy.mjs';
import {registerAttackReactions} from './reactions/attack-reactions.mjs';
import {registerReactionSettings} from './reactions/config.mjs';
import {createReactionsMenuClass} from './reactions/menu.mjs';
import {registerMovementReactions} from './reactions/movement-engine.mjs';
import {registerReactionQueries} from './reactions/prompt.mjs';
import {registerReactionUsage} from './reactions/usage.mjs';
import {registerTransientSweep} from './shared/transient.mjs';
import {compatibilityIssues, registerAll} from './registry.mjs';
import {installCrosshair3d} from './platform/crosshair-3d.mjs';
import {registerPresentationControl, registerPresentations, registerPresentationSettings} from './presentations/controller.mjs';
import {registerEnvironmentalControl, registerEnvironmentalModuleApi, sequencerAvailable} from './environmental-effects/index.mjs';
import {createEnvironmentalRuntime} from './environmental-effects/runtime.mjs';

let environmentalRuntime = null;

const automations = [
  ['manifest-echo', manifestEcho],
  ['unleash-incarnation', unleashIncarnation],
  ['manifest-mind', manifestMind],
  ['vengeful-assault', vengefulAssaultAutomation],
  ['pack-tactics-companion', packTacticsAutomation],
  ['great-weapon-fighting', greatWeaponFightingAutomation],
  ['frammento-runico-instabile', frammentoRunico],
  ['piuma-regina-corvo', piumaReginaCorvo],
  ['dragons-breath', dragonsBreath],
  ['melfs-minute-meteors', melfsMinuteMeteors],
  ['crusher', crusherAutomation],
  ['circle-of-mortality', circleOfMortality],
  ['channel-divinity-inspiring-smite', inspiringSmiteAutomation],
  ['vampiric-touch', vampiricTouch],
  ['elemental-bane', elementalBane],
  ['enlarge-reduce', enlargeReduce]
];

Hooks.once('init', () => {
  console.info(`${MODULE_ID} | Initializing`);
  registerReactionSettings(game.settings, createReactionsMenuClass());
  registerReactionQueries(globalThis.CONFIG.queries);
  registerLegendaryTurns(Hooks, globalThis.CONFIG.queries);
  registerProtocollo(Hooks, globalThis.CONFIG.queries);
  registerPresentationSettings(game.settings, game.world.id);
  registerPresentationControl(Hooks);
  registerEnvironmentalControl(Hooks, {
    open: () => environmentalRuntime?.open(),
    isGM: () => game.user?.isGM === true && sequencerAvailable()
  });
});

Hooks.once('catReady', () => {
  const issues = compatibilityIssues(game.modules);
  if (issues.length) {
    const details = issues.map(issue => {
      if (issue.reason === 'version') return `${issue.id} ${issue.actual} (< ${issue.minimum})`;
      return `${issue.id} (${issue.reason})`;
    }).join(', ');
    ui.notifications.error(`${MODULE_ID}: incompatible automation stack: ${details}`, {permanent: true});
    return;
  }
  registerAll(api, automations);
  installCrosshair3d(globalThis.cat?.utils?.crosshairUtils);
  console.info(`${MODULE_ID} | CAT automations registered`);
});

Hooks.once('ready', () => {
  registerMovementHooks();
  registerMovementReactions();
  registerReactionUsage();
  registerAttackReactions();
  registerLegendaryResistance();
  registerTransientSweep();
  registerEnlargeReduceCleanup();
  registerPresentations();
  if (game.user?.isGM && sequencerAvailable()) {
    environmentalRuntime = createEnvironmentalRuntime();
    const module = game.modules.get(MODULE_ID);
    if (module) registerEnvironmentalModuleApi(module, environmentalRuntime.controller);
  }
  Hooks.on('updateActor', (actor, changes) => {
    if (game.user.isActiveGM) void destroyEchoAtZeroHp(actor, changes);
  });
  Hooks.on('updateItem', (item, changes) => {
    if (game.user.isActiveGM) void unattuneBacklash(item, changes);
  });
});
