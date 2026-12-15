# Changelog

## 1.5.0

- Added Pathfinder Printables: Creep Season Adventure Pack 2, with its Flip-Mat and creatures.
- Any other PDF with Pathfinder 2e stat blocks now imports through a general fallback: Season 1 scenarios, adventure packs and other one-offs, titled from the cover. A PDF without stat blocks is still refused.
- Map detection skips masked portraits, finds faint grids on pages captioned as maps, and names a map when another image drawn on it is left out of the scene.
- Fixed text and stat blocks cut from the top of pages in PFS 4-04, 5-19 and 5-20 and in Paizo Printables. 5-19 now builds 36 creatures, up from 28, and each stat block becomes its own actor.
- Fixed a stat block losing its creature's name when a sidebar title shared the stat-block font.

## 1.4.0

- PDFs without a paizo.com purchase stamp now import. Page numbering no longer depends on the stamp, and stamped PDFs number their pages exactly as before.
- The automatic fallback finds maps that share their page with text, as in Season 7. PFS 7-11 now imports both its maps, and PFS 7-13, 7-15 and 7-17 import through the fallback.
- Map names are no longer mistaken for running headers when the same name appears elsewhere in the scenario, and names that wrap onto a second line are read in full.
- Added the half-page maps to PFS 4-16 (the theater, on a grid fitted by hand), 5-02, 5-20, 6-15 and 7-05.
- Fixed a leading space in two PFS 2-13 scene names.
- Verified on Foundry 14.371.

## 1.3.0

- PFS 2-01, 2-02 and 2-13 read their text with the automatic layout, which captured more text, while keeping their own maps, walls and notes.
- Fixed the title of PFS 1-23, The Star-Crossed Court.
- Each release's manifest now downloads that release's own zip.
- Map grids: every plausible spacing is scored, and the one giving a typical map size (22-42 squares on the long side) wins. All 29 comparable test maps now measure correctly, up from 25 of 27.
- The import names only the maps whose grid is faint or ambiguous, instead of a general warning.
- The automatic fallback now also covers Season 2 and 3 scenarios without a definition.
- Added `npm run pdf:regress`, which compares definitions and the fallback across every PDF in `docs/`. Scenes record their source PDF page.

## 1.2.0

- PFS scenarios from Season 4 on without a definition now import automatically: layout, maps with measured grids, game aids and creatures. The import warns that grids should be checked.
- Added a Ko-fi link to the README.

## 1.1.0

- Added PFS 4-04, 4-07, 4-16, 5-02, 5-14, 5-19, 5-20, 6-15, 7-03 and 7-05, with journals, maps on measured grids, game aids and creatures. No walls or lights.
- Stat blocks the adventure definition does not list now import their PF2e compendium creature, matched by name and level, so Seasons 1 and 2 get actors.
- Fixed lost text: lines in unrecognized fonts, wrapped stat-block sentences and citations are kept, and a bullet in a map label no longer stops the parser mid-section.
- Added the PFS 3-17 handouts.
- Changed the license to AGPL-3.0-only. MIT-licensed code keeps its required notice in `LICENSES/`.
- Elite and weak creatures and tokens now use PF2e's adjustment rules.
- Printed stat blocks for creatures in no PF2e compendium are built as world actors, with attacks, actions, skills, defenses and compendium spells.

## 1.0.0

First release for Foundry v14.

- Scenes use v14 Levels, and darkness moved to the scene environment. Without this, maps were silently lost.
- Replaced the settings hooks, import dialog, file picker and chat message code with v14 APIs.
- Remapped 648 compendium links to current PF2e packs. 52 creatures have no equivalent and are reported at import.
- Converted 1,196 pre-v9 walls in four maps, which v14 rejected.
- Fixed three PFS season 1 scenes pointing at missing map data, and the `offSetY` typo.
- Added PFS 3-17 Dreams of a Dustbound Isle.
- Added a progress bar, reporting of skipped creatures and failed scenes, and support for non-root Foundry URLs.
