# Changelog

All notable changes to this project are documented here.

## 1.3.0 - 2026-12-20

- Environmental Effect Studio on the 3D Canvas board: the activation animation now shows in 3D. It plays at the centre of the placed area, on the picked surface, sized to the area and its coverage, with a short glow, light flash and camera shake from 3D Canvas.
- Every client sees the effect when it is executed. The canvas preview shows only on the GM's screen.
- Cones and lines play from the centre of the area. Lingering animations and the area outline stay 2D only. Whole-scene effects are not shown in 3D.
- The 2D board is unchanged.

## 1.2.0 - 2026-12-20

- Manifest Echo on the 2D board: the echo now wears a light lingering smoke. One plume sits on each corner of the token and is turned toward its centre. The smoke starts when the echo appears, follows it when it moves or swaps places, and ends when the echo is dismissed. The token's own look is unchanged.
- The smoke uses JB2A files that ship with both the free and the Patreon module.
- The 3D board keeps the particle smoke added in 1.0.0.

## 1.1.0 - 2026-12-19

- 3D Canvas board: every CAT crosshair now works in 3D. While the 3D view is active, the crosshair is replaced by Foundry's native placement circle. This covers summons such as Manifest Echo, displacement such as Crusher's push, and teleports.
- The 3D placement snaps like the token that will be placed: odd-sized tokens snap to the cell centre and even-sized tokens to the vertex. Hold Shift to place freely.
- The 3D placement keeps CAT's checks: maximum range, occupied spaces and each feature's own validity rules. A refused point shows a warning and cancels the action.
- The 2D board is unchanged and still uses CAT's crosshair.

## 1.0.0 - 2026-12-19

Breaking: this release targets D&D5e 6.1 and no longer runs on D&D5e 5.3.

- Compatibility: Foundry 14.371, D&D5e 6.1.0 to 6.1.x, Midi-QOL 14.7.2+, DAE 14.6.11+, CAT 0.1.14+.
- Manifest Echo: the echo never counts as a flanker, so it no longer grants advantage through Midi-QOL's optional flanking rule.
- Manifest Echo on the 3D Canvas board: the echo wears its owner's current 3D miniature wrapped in light grey smoke. The 2D board is unchanged.
- Manifest Echo: the echo appears on scorched ground in a burst of smoke and leaves in a puff of ash. Swapping places plays the ash effect on both tokens before they teleport.
- Manifest Echo: the echo's AC is now an override, so D&D5e 6 cannot recalculate it. Its senses are copied from the owner's base data.
- Manifest Echo: swapping places now moves the echo with a displacement movement action.

## 0.11.4 - 2026-11-06

- Added independent activation and lingering coverage controls to compensate for transparent padding in Sequencer media.
- Added an optional exact, player-visible outline for persistent environmental areas; the outline is removed together with its Sequencer effect.
- Preserved exact template geometry for circles, rectangles, cones, lines, and whole-scene effects without leaving persistent Foundry Region documents.

## 0.11.3 - 2026-11-01

- Replaced the removed measured-template workflow with Foundry v14's native temporary Region placement.
- Environmental Effect Studio targeting now tests token centres and elevation against the placed Region without creating persistent scene Regions.

## 0.11.2 - 2026-11-01

- Fixed Environmental Effect Studio templates, damage, and saving throws failing because the generated D&D5e activity used an invalid 17-character document ID.
- Template placement now starts only after the placement dialog has fully closed, preventing the canvas preview from being trapped behind the modal dialog.

## 0.11.1 - 2026-11-01

- Fixed D&D5e 5.3.3 measured-template placement by handling the template arrays returned by both creation and canvas placement.
- Fixed per-use token selection from Foundry's nested form data, so Midi-QOL now receives the selected targets and resolves damage and saving throws.
- Clarified template dimensions: size is radius for circles, length for cones and lines, and side length for squares; line width is shown only for line templates.
- Existing presets using the old `ray` or `rect` values migrate automatically to `line` and `square`.
- The inline media preview now updates immediately when a valid Sequencer animation is selected, without saving the preset first.
- Added separate activation and optional lingering animations with compact side-by-side previews; activation plays once, while lingering is the persistent phase. Empty lingering paths preserve the previous persistent-activation behavior.

## 0.11.0 - 2026-10-31

- Added the GM-only Environmental Effect Studio, with searchable Sequencer animations, canvas previews, optional sound and persistent visual effects.
- Environmental presets are exportable world macros with editable template or whole-scene placement, audience filters, per-use target selection, and remembered mechanics.
- Damage and saving throws resolve through Midi-QOL; presets support full or half damage, standard Foundry conditions with optional duration, and visual-only execution.
- Added direct access to Sequencer's Effect Manager for persistent effects.

## 0.10.3 - 2026-10-31

- Fixed the presentation browser losing subfolders and showing `%20` in names on Forge, including encoded roots and absolute directory URLs returned by the file picker.
- Fixed the browser jumping when selecting an image far down the grid: scroll positions are now preserved across re-renders, thumbnail radios are anchored to their card, and the workspace fills the window height.
- Fixed the filename search field losing focus after every typed character.

## 0.10.2 - 2026-10-30

- Made the presentation browser resizable and added a large GM preview for the selected image.
- Added expandable image folders and automatic creation of a missing presentation root on the configured Foundry/Forge source.
- Moved the player's local-close confirmation inside the fullscreen overlay so it always remains visible above the presented image.

## 0.10.1 - 2026-10-30

- Fixed the Image Presentations scene-control button on Foundry 14 by registering its hook during initialization and using the v14 `onChange` control callback.

## 0.10.0 - 2026-10-30

- Added a GM-only, Forge-compatible presentation library that searches a dedicated image folder by filename and subfolder without sending its index to players.
- Images can be shown to all connected players or selected individual players in a standard Foundry window or a synchronized fullscreen overlay.
- Fullscreen presentations survive reloads for addressed players; players may hide them locally after confirmation, while the GM can close them for everyone.

## 0.9.5 - 2026-09-30

- Enlarge/Reduce: Strength advantage and disadvantage now use the Midi 14 flags (advantage.check.str, advantage.save.str); the old keys were ignored.
- Protocollo di intangibilità: advantage on saving throws now uses the Midi 14 flag advantage.save.all.

## 0.9.4 - 2026-09-30

- Every compendium activity turns off Midi's automatic Convenient Effects: Midi no longer adds the Convenient Effects "Enlarge" (or any other same-named effect) next to the module's own.
- Enlarge/Reduce: removed the workarounds for sheet copies of the spell; use the compendium version.

## 0.9.3 - 2026-09-30

- Enlarge/Reduce: the new size starts from the creature's own size, so an effect that already enlarged it no longer makes the token 3x3.
- Enlarge/Reduce: an effect a sheet copy of the spell hangs on its concentration is replaced too.

## 0.9.2 - 2026-09-30

- Enlarge/Reduce: a sheet copy of the spell no longer applies its own effect next to the module one (it was not recognised because its origin is another effect).

## 0.9.1 - 2026-09-30

- Enlarge/Reduce: the token is resized directly and restored when the spell ends (Active Token Effects did not apply the change).
- Enlarge/Reduce: the effect a sheet copy of the spell applies on its own is replaced, so the +1d4 no longer stacks.
- Enlarge/Reduce: allies never roll the saving throw, even on a sheet copy without Midi's friendly auto-fail.

## 0.9.0 - 2026-09-30

- Added Crusher: optional 5-foot push once per turn after a bludgeoning hit, and advantage against the target after a bludgeoning critical hit until the start of the attacker's next turn.
- Added Circle of Mortality: spell healing dice are maximized for creatures at 0 hit points.
- Added Channel Divinity: Inspiring Smite: 2d8 + paladin level temporary hit points split among allies within 30 feet.
- Added Vampiric Touch, Elemental Bane and Enlarge/Reduce to the spell compendium.

## 0.8.1 - 2026-09-30

- Melf's Minute Meteors: the free *Hurl Meteor* is available only in the casting turn; afterwards it is replaced by *Hurl Meteor (Bonus Action)*, which costs a bonus action.

## 0.8.0 - 2026-09-30

- Added the `GAC Spells (2014)` compendium with Dragon's Breath and Melf's Minute Meteors.
- Dragon's Breath grants the touched creature an Exhale action of the chosen damage type, scaled by the slot level and removed with the caster's concentration.
- Melf's Minute Meteors tracks the remaining meteors, allows at most two per turn in combat and ends the spell when the last one is hurled.

## 0.7.3 - 2026-09-25

- Removed the one-off cleanup of leftovers from older versions; only flagged transient effects are swept.

## 0.7.2 - 2026-09-25

- Fixed helper effects that could stay on an actor forever when a roll never completed ("Reaction reach" range grace, the echo's attack-origin override, the spectral mind's cast arming), giving unlimited range. They are now flagged as transient, removed after the roll or a 60-second timeout, and swept by the GM at every turn change and when the world loads.

## 0.7.1 - 2026-09-25

- Legendary actions and resistances spent by the module never go past the maximum, so a manual recharge from the NPC sheet takes effect at once.

## 0.7.0 - 2026-09-25

- Added the campaign legendary action "Protocollo di intangibilità" (Maelis Rhor): items with identifier `protocollo-intangibilita` grant, until the start of the user's next turn, resistance to all damage, advantage on saving throws, immunity to grappled and prone, and turn the first damage taken through Midi into 0.

## 0.6.0 - 2026-09-25

- Added legendary actions between turns: the turn advance is held, the game pauses, players get a notice and the GM chooses an affordable legendary action or skips; then the turn advances.
- Added lair actions at initiative count 20 (losing ties), without repeating the same one two rounds in a row.
- Added Legendary Resistance after failed saving throws in Midi workflows.
- The panel has a separate "Legendary actions, lair actions and Legendary Resistance" section (enable, timeout with 0 = no limit, pause, fallback).

## 0.5.0 - 2026-09-25

- Added Sentinel's third part: after a hostile creature within 5 feet of a Sentinel holder attacks another target without Sentinel, the holder is offered a melee weapon attack against it (new row in the Reactions panel). Attacks made as reactions count too; the echo never counts as "within 5 feet of you".
- Reaction rolls for creatures without an active player owner run as the GM.

## 0.4.6 - 2026-09-25

- The module is English only: the Italian localization is removed, activity names and feature descriptions are English, and the repository documentation is translated. Campaign items keep their original Italian names and descriptions.

## 0.4.5 - 2026-09-25

- Reaction rolls (opportunity attacks, echo, Polearm Master, War Caster, Vengeful Assault) tell Midi not to treat them as reactions, so Midi no longer asks for an "additional reaction". The module marks the reaction once, after the attack starts.

## 0.4.4 - 2026-09-24

- A reaction already marked (Midi recognises out-of-turn attacks on its own) is not marked a second time, so Midi's reaction counter no longer reaches 2.

## 0.4.3 - 2026-09-24

- The visible marker is now the reaction state. Using a reaction asks Midi to place its "Reaction used" effect; when Midi does not (reaction enforcement off), the module places its own marker with Midi's reaction icon. Deleting any marker gives the reaction back; the module's marker is removed at the start of the actor's turn.

## 0.4.2 - 2026-09-24

- A reaction also counts as used when the actor shows a reaction marker: Midi's "Reaction used" effect, a `reaction` status, or an enabled effect named "Reaction".

## 0.4.1 - 2026-09-24

- Opportunity attacks (also from the echo) no longer fail Midi's range check: the attack resolves after the mover has left reach, so the reacting actor gets a temporary range grace for that single roll.
- Reactions are tracked by the module and come back at the start of the actor's own turn, independently of Midi's "enforce reactions" setting.
- Prompts and chat lines name only player characters and tokens whose name is shown to everyone; other creatures appear as "a creature".
- The echo attack no longer deletes its temporary effect twice.
- A failing reaction roll is logged and no longer stops other creatures from reacting.

## 0.4.0 - 2026-09-24

- Added the Reactions panel: per-reaction enable, timeout, fallback when time runs out, NPC handling and prompt recipients.
- Added a timed reaction prompt built on Foundry user queries, with a countdown and first-answer-wins across player and GM.
- Added a CAT-independent movement reaction engine run by the active GM: opportunity attacks for every combatant (echo included, sharing its owner's reaction), Sentinel, War Caster and Polearm Master.
- NPC reach comes from every melee attack they have, including unequipped natural weapons and attack features; PCs use equipped melee weapons.
- A prompt that times out (with the Decline fallback) is as if the reaction was never taken: nothing is rolled and the reaction stays available.
- Vengeful Assault now uses the timed prompt and Midi-QOL directly.
- Removed the echo-only opportunity attack hooks, replaced by the shared engine.

## 0.3.3 - 2026-09-24

- Manifest Mind activities (spell-slot manifest, cast, move, dismiss) have their own painterly icons.

## 0.3.2 - 2026-09-24

- Manifest Echo activities (attack, swap, elevation, dismiss) have their own painterly icons.

## 0.3.1 - 2026-09-24

- Bundled original painterly icons (256 px WebP, about 5 KB each) for every compendium document, plus a transparent token for the spectral mind. The compendia reference them from the module folder, so nothing needs uploading.

## 0.3.0 - 2026-09-24

- Added Great Weapon Fighting (2014): one feature on the actor rerolls 1s and 2s once on the damage dice of every melee attack with a two-handed weapon, or a versatile weapon in the two-handed attack mode. Dice that already carry a reroll are left alone.

## 0.2.3 - 2026-09-24

- Midi-QOL 14 exposes the attack origin only through `workflow.token`; assigning `attackingToken` threw. Spells cast from the spectral mind and attacks from the echo now set the origin through the setter and recompute line of sight and cover from it.

## 0.2.2 - 2026-09-24

- Manifest Mind: the mind token is recorded on the owner at summon time, so Move and Cast from Mind find it even when CAT's summon registry returns a stale entry without a token. Move uses CAT's exported `displaceToken` with a 30-foot crosshair.

## 0.2.1 - 2026-09-24

- Frammento Runico Instabile: the item awakens on its first attunement; the attunement-loss backlash can only happen after that.

## 0.2.0 - 2026-09-24

- Added Manifest Mind (Order of Scribes): spectral mind summon with a Tiny hovering token, 60 ft darkvision and 10 ft dim light; cast wizard spells from the mind with range checked before any slot is spent; move, dismiss, re-manifest with a spell slot, and removal beyond 300 ft.
- Added Vengeful Assault: reaction attack prompt when damaged by a creature within weapon reach.
- Added Pack Tactics (Companion): advantage when the named companion is adjacent to the target.
- Added the GAC Equipment (2014) compendium with Frammento Runico Instabile and Piuma Metallica della Regina Corvo.
- Fixed echo end-of-turn removal: CAT prefixes combat passes with the owner scope, so the pass is `actorTurnEnd` again.

## 0.1.5 - 2026-09-24

- Attack from Echo and Unleash Incarnation now enforce weapon reach (melee) or long range (ranged) from the echo's space, always including height difference. The attack-origin override disables Midi-QOL's own range check, so nothing was checked before. Opportunity attacks from the echo skip the check, since the mover has already left reach.

## 0.1.4 - 2026-09-24

- Swap Positions, Change Elevation and echo movement rollback now move tokens through Foundry's `TokenDocument#move`; CAT 0.0.8 does not expose `tokenUtils.moveToken`, which made these actions fail.

## 0.1.3 - 2026-09-24

- The echo now actually receives its owner's stats (AC 14 + proficiency, 1 HP, size, senses, save bonuses, token art); CAT merges summon updates directly into the actor data and the previous nested shape was ignored.
- Console diagnostics for Manifest Echo activities, swap, elevation and echo movement rollback.

## 0.1.2 - 2026-09-24

- The echo is now dismissed at the end of its owner's turn when it is more than 30 feet away; the check was hooked to a combat pass CAT never fires. A notification explains the dismissal.

## 0.1.1 - 2026-09-24

- Swap Positions no longer blocks on the owner's recorded movement; it always exchanges places.
- Echo elevation control now actually moves the token and shows localized labels.
- Dialog prompts (attack choice, reaction, elevation) are localized instead of showing raw keys.
- Echo saving throws now use the owner's save totals instead of the echo's own proficiency bonus; the echo keeps its Echo creature type.
- An echo reduced to 0 hit points is dismissed automatically.

## 0.1.0 - 2026-09-24

- Added bilingual 2014 Manifest Echo and Unleash Incarnation compendium Items.
- Added CAT-based echo summoning, attacks, position exchange, elevation control, dismissal, and range cleanup.
- Added Foundry v14 movement-budget enforcement and opportunity-attack handling.
- Added deterministic release packaging, validation tests, and GitHub Actions workflows.
