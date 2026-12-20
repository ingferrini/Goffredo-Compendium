# Goffredo's Automation Compendium

Foundry VTT automations for D&D 5e 2014 games: clean-room, rules-text-free implementations of Echo Knight (Manifest Echo, Unleash Incarnation), Order of Scribes Manifest Mind, Ravenite Vengeful Assault, companion-bound Pack Tactics, and two Wildemount campaign items.

## Supported stack

- Foundry VTT `14.367`
- D&D5e `5.3.3`
- Midi-QOL `14.0.12` or newer compatible 14.x release
- Dynamic Active Effects `14.0.14` or newer compatible 14.x release
- Coven's Automation Toolkit (CAT) `0.0.8` or newer compatible release
- Levels `7.0.3` supported for elevation-aware movement
- Sequencer recommended for the Environmental Effect Studio

The module intentionally refuses to register partial automation when a required dependency is missing or older than the declared minimum.

## Installation

In Foundry, open **Add-on Modules > Install Module**, paste the manifest URL, and install:

```text
https://github.com/ingferrini/Goffredo-Compendium/releases/latest/download/module.json
```

Enable the module and its required dependencies in the world. Four compendia appear under **Goffredo's Automation Compendium / 2014**:

- `GAC Class Features (2014)`
- `GAC Summons (2014)`
- `GAC Equipment (2014)`
- `GAC Spells (2014)`

Import the features and items from the compendia onto the character, replacing any unautomated copy. Do not edit the compendium originals. CAT reads the embedded identifiers automatically when the imported Items are used.

## Echo Knight automation

Manifest Echo provides controls to summon or replace the echo, attack from its position, exchange positions, change elevation, and dismiss it. The runtime enforces the 15-foot summon placement, one active echo, 1 HP, calculated AC, a cumulative 30-foot three-dimensional movement allowance during the owner's turn, 15 feet of movement for the exchange, and end-of-turn removal beyond 30 feet.

Normal echo attacks may use any equipped weapon attack, including ranged weapons. Opportunity attacks and Unleash Incarnation are restricted to equipped melee weapon attacks. Attacks roll the original Item so its bonuses, ammunition, effects, and Midi-QOL configuration remain authoritative.

The opportunity trigger ignores forced movement, teleport-style movement, swaps, internal corrections, non-hostile creatures, unseen targets, and actors that have already spent their reaction. The reaction is consumed only after an attack is actually started.

Unleash Incarnation checks for an active echo and target, offers a melee weapon, and spends one use only after the synthetic attack starts. Foundry and Midi-QOL model individual attack workflows rather than the whole Attack action; the player must therefore invoke Unleash once for the specific Attack action that grants it. This preserves valid Action Surge use without guessing at table intent.

## Manifest Mind

Manifest conjures a Tiny, hovering spectral mind within 60 feet (once per long rest, or with the second activity by spending a spell slot). Its token has 60-foot darkvision and sheds 10-foot dim light; it cannot be targeted. *Cast from Mind* (proficiency bonus uses per long rest) arms the next wizard spell cast on your turn: targets out of range from the mind cancel the cast before any slot is spent, and the spell originates from the mind. *Move* repositions it up to 30 feet; it vanishes if the owner ends a turn more than 300 feet away.

## Vengeful Assault

When a creature damages the owner and stands within reach (or range) of an equipped weapon, the owner is asked whether to spend the reaction and the once-per-rest use to attack it back.

## Great Weapon Fighting

One feature on the actor covers every weapon: melee attacks with a two-handed weapon, or a versatile weapon used two-handed, reroll damage dice showing 1 or 2 once and keep the new result (2014 rules).

## Crusher

After a hit that deals bludgeoning damage you are asked whether to move the target 5 feet (once per turn in combat, target at most one size larger); aim the crosshair. A bludgeoning critical hit puts an effect on the target: attacks against it have advantage until the start of your next turn.

## Circle of Mortality

Healing dice from your spells are maximized on a creature at 0 hit points; with several targets only the downed ones get the difference.

## Channel Divinity: Inspiring Smite

Use it after a Divine Smite: it rolls 2d8 + paladin level and lets you split the temporary hit points among you and allies within 30 feet.

## Pack Tactics (Companion)

Advantage on attack rolls when the companion named in the feature's **Requirements** field (for example `Jira`) is within 5 feet of every target and isn't incapacitated. Edit the field to bind another companion.

## Spells

- **Dragon's Breath**: target one willing creature and choose the damage type. While your concentration lasts, that creature has a *Dragon's Breath: Exhale* action (15-foot cone, Dexterity save against your spell save DC, 3d6 plus 1d6 per slot level above 2nd, half on a success). The action is removed when the spell ends.
- **Melf's Minute Meteors**: casting creates the meteors (six, plus two per slot level above 3rd), counted in the effect's name, and reveals *Hurl Meteor* (5-foot-radius sphere within 120 feet, Dexterity save, 2d6 fire, half on a success). Right after casting, *Hurl Meteor* costs nothing; at the end of that turn it is replaced by *Hurl Meteor (Bonus Action)*, which Midi counts as your bonus action. In combat a third meteor in the same turn is blocked; the last meteor ends the spell and its concentration.

- **Vampiric Touch**: the casting is the first attack; *Touch* repeats it while you concentrate, with the damage of the slot used. You regain half the necrotic damage dealt.
- **Elemental Bane**: on a failed Constitution save you choose the type; the target loses resistance to it and takes an extra 2d6 of that type the first time each turn it takes that damage.
- **Enlarge/Reduce**: size category, Strength advantage or disadvantage, ±1d4 weapon damage, and the token is resized (restored when the spell ends). Allies are always affected and never roll the save. Use the compendium copy: its activities turn off Midi's automatic Convenient Effects, which would otherwise add a second "Enlarge" effect.

## Reactions

**Game Settings > Goffredo's Automation Compendium > Reactions** lists every reaction with: enabled, prompt timeout in seconds, what happens when time runs out (decline, use automatically, ask the GM), NPC handling (ask the GM, automatic, off) and who receives PC prompts. Prompts use Foundry's own user queries with a visible countdown; the active GM detects the triggers.

- **Opportunity attack** for every combatant when a hostile creature it can see leaves its melee reach (3D, height included); forced movement, teleports and Disengage are excluded. An Echo Knight's echo reacts for its owner with the same single reaction.
- **Sentinel**: Disengage doesn't protect from the reactor, and a hit stops the mover at the last point inside reach with speed 0 until the end of its turn.
- **Sentinel (attack on another creature)**: when a hostile creature within 5 feet of the Sentinel holder attacks someone else who lacks Sentinel, the holder may make a melee weapon attack against it. Any attack counts, including one made as a reaction. Distance is measured from the holder's own token, never from an echo.
- **War Caster**: the prompt also offers single-target action spells.
- **Polearm Master**: a creature entering the reach of a glaive, halberd, pike, quarterstaff or spear.
- **Vengeful Assault** uses the same timed prompt.

This system depends only on Foundry and Midi-QOL, not on CAT.

## Legendary actions, lair actions and Legendary Resistance

A separate section of the same panel (GM decisions, never reactions) with enable, timeout (0 = no limit), pause and fallback:

- **Legendary actions**: when the turn is advanced, if another creature's turn is ending and an NPC still has legendary actions it can afford, the advance is held, the game pauses, players see "The GM is considering a legendary action…", and the GM picks an action (target first) or skips. The turn then advances normally. Any user can press "next turn": the decision always goes to the GM.
- **Lair actions**: offered when initiative count 20 (or the actor's lair initiative) is crossed, losing ties, for NPCs whose sheet has a lair; the same lair action can't be picked two rounds in a row.
- **Legendary Resistance**: after Midi collects saving throws, a failed save of an NPC with Legendary Resistance left can be turned into a success; one use is spent.

## Campaign items

- **Frammento Runico Instabile**: while equipped and attuned, spells dealing radiant damage deal an extra 1d6 radiant; every third owner turn in combat, and when attunement ends, the owner takes 2d6 psychic damage.
- **Protocollo di intangibilità** (Maelis Rhor's legendary action, identifier `protocollo-intangibilita`): until the start of her next turn the first damage she would take through Midi becomes 0, and she has resistance to all damage, advantage on saving throws and immunity to grappled and prone.
- **Piuma Metallica della Regina Corvo**: bonus action, once per day; until the end of the turn, advantage on attack rolls against evil creatures.

## Language

The module interface is in English. The compendia contain no full protected rules text: names identify the features, and rules text comes from the table's own material. Campaign items keep their original Italian names and descriptions.

## Image presentations

The GM can open **Image presentations** from the scene controls and search a dedicated image library by filename or subfolder. The default root is `assets/<world-id>/presentations/`; Forge users can select their Asset Library source and folder once from the browser. Only the GM indexes that folder. Players receive only the selected image URL. Subfolders are derived from each file's path below the root (including Forge's absolute, percent-encoded URLs) and shown as an expandable tree; the grid keeps its scroll position when you select an image.

**Show standard** opens a normal movable Foundry image window. **Show fullscreen** opens a synchronized black-backed overlay; a player may hide it locally only after confirmation, while the GM can close it for everyone. The GM may address all connected players or select individual connected non-GM users. Fullscreen presentations survive an addressed player's reload; standard windows do not.

## Environmental Effect Studio

The GM-only **Environmental Effect Studio** is available from the token scene controls when Sequencer is active. It creates reusable environmental presets as ordinary world macros, so presets can be organised in folders, exported, edited later, duplicated, or placed on the hotbar. The generated macro remains intentionally small and delegates execution to the module. Template areas use Foundry v14's native temporary Regions, so placement and targeting do not leave Region documents behind in the scene.

Each preset stores its name, icon, Sequencer animation, optional sound, persistence, default audience, and placement mode. Placement can cover the whole scene or use a circle, cone, line, or square template. **Template size** means radius for circles, length for cones and lines, and side length for squares; **line width** appears only for lines. These dimensions are saved with the preset and can be adjusted before every use. The audience can be player characters, hostile tokens, friendly or neutral non-PC tokens, or everyone. Before resolution the GM can exclude individual tokens.

At execution time the Studio asks for the damage formula and type, an optional standard Foundry condition and duration, and an optional saving throw ability and DC. With no saving throw, selected targets take the damage and condition. **Save halves** deals half damage and negates the condition on a success; **Save negates** negates both. Leaving the condition duration blank makes it permanent. **Visual only** skips all mechanics. The last-used mechanics are remembered in that preset.

Damage and saving throws run through a hidden technical actor and a normal Midi-QOL workflow, preserving the table's Midi configuration. Conditions use Foundry's standard statuses. Visuals use Sequencer's public database. Activation and optional lingering animations have separate compact previews that update immediately without saving. Their independent **coverage** percentages enlarge only the visible media, compensating for transparent padding without changing the mechanical area. When persistence is enabled, **Show exact area outline** adds a player-visible, unfilled outline to the same Sequencer effect. The activation plays once and the lingering animation remains; if no lingering path is set, the activation remains for backward compatibility. Canvas previews reproduce coverage and outline without persisting them, while removing the executed effect from Sequencer's Effect Manager removes both its animation and outline. The module does not copy or bundle Sequencer/JB2A artwork.

On the 3D Canvas board, Sequencer effects are not drawn, so the activation animation also plays through 3D Canvas's particle system, at the centre and surface of the placed area and sized to it. Cones and lines play from the centre of the area. Lingering animations, the area outline and whole-scene effects stay 2D only.

## Development

```bash
npm ci
npm run check
```

`npm run check` runs linting, tests, compendium compilation, and release construction. The installable files are written to `dist/`; source JSON in `packData/` never enters the release archive.

## Public-content policy

This repository contains original automation code, short original feature summaries, configuration metadata, and original AI-generated icons created for this project (`assets/icons`). It contains no third-party or copyrighted artwork. It is not affiliated with or endorsed by Wizards of the Coast, Foundry Gaming LLC, or the maintainers of the compatible automation modules.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for technical attributions.
