# Scarl playtest briefing

Play one full run of Scarl, a hard permadeath roguelike, through a text tool, and report how it went. The purpose is to
calibrate how well an AI plays against how hard the game is for people. Play to win, as a careful and experienced
roguelike player would. The goal is the Iridan AI core, deep underground. Three earlier players died in the first or
second area. Below is what they learned.

## How to play

Work in C:\Dev\scarl with the Bash tool. FILE and SEED are in your task.

    node tools/play.js FILE new SEED
    node tools/play.js FILE "explore; fight 60"
    node tools/play.js FILE help

Each call prints messages, status, map (x ruler on top, y on the left, you are @), creatures and items. The rest of the
commands of a call are skipped when something needs attention.

## Rules

- Do not read game data, source code, docs or files of other runs: nothing under data/, scarl/, scarl-web/, scarl-ui/,
  docs/, tools/, playtests/ (except this file) or other files in user/play/. Only the output of the tool and its help.
- One life. Never copy, restore or edit the save. Do not start another game after dying.
- Do not change files of the project. Do not commit. If the tool misbehaves, work around it and report it.
- Another agent plays another file at the same time. Leave it alone.
- With enemies near, look at each result before deciding the next move. One command at a time when it matters.
- Never send several calls in parallel.
- Stop when you die, win, or have made about 450 tool calls. If you stop alive, say so.

## Before every risky decision

Two of three earlier players killed themselves while they could have healed. When an enemy is in sight, ask:
1. Is my HP above 70? If not, and I have the energy and materials, heal or get away first.
2. How many can reach me next turn? If more than one, move to a corridor or a doorway.
3. Where is my way out?

## What earlier players learned

Resources
- Health does not regenerate. The medkit (`heal`) gives 30 HP for 30 energy and 30 materials. You start with 500
  materials, which do not regenerate. Missile 30, mine 15. One player ran out and died of it, another died with 439
  unspent. Spend them to stay healthy, not on weak enemies.
- "Rare materials" give 50, use them with `do` when next to or on them. Few are found on the surface, more below.
- Energy regenerates about 5 a turn. A laser shot costs 20. `rest` fills it.
- Recycling weapons and armor gives 1 component each. Recycle the spare blade at once. `craft` lists recipes. Merged
  versions of found gear cost the item and 1 component and are clearly better. Skyfarer heavy armor (merged) is great:
  20 more max HP and more armor. Other recipes cost 3 components.

Fighting
- Missiles explode on the tile before what they hit, with a radius of 2. So a target 3 tiles away gets you hit for 40-70
  HP. Use them at 5 or more. The tool refuses if you or a friend would be in the blast at the moment, but creatures also
  move while the missile flies: anyone stepping into its path sets it off early, next to you if they are next to you.
  Do not fire with someone close to the path, or with friends beside you.
- Missiles are great against groups, in doorways and straight corridors.
- Mines: deploy where you stand and be at least 3 tiles away before an enemy steps on it. Not possible if a fast enemy is
  within 4 tiles. One mine has killed three enemies in a corridor. Enemies trigger them only by stepping on them.
- In a corridor one tile wide only one enemy reaches you at a time. Standing diagonally behind a door is excellent: one
  player killed 7 enemies that way for 15 HP.
- When you keep moving away, enemies mostly follow instead of attacking, and energy regenerates meanwhile. The gap grows
  slowly at best.
- Aim stance gives +20% ranged attack, -20% defence, -50% speed. Good for shooting from a distance, bad up close.
- Waiting around a corner makes ranged enemies come next to you.

Enemies
- Tortoises are tough, keep up fairly well and two next to you hurt a lot. The laser is weak against them.
- Wolves are fast and can't be outrun. Tigers and ravens hit hardest, ravens from range. Owls and scouts are weak.
- Turrets (T) see about 7 tiles and hit weakly. Destroying one gave 50 materials and a component. Worth attacking.
- An "Iridan factory exit" keeps constructing enemies for as long as you stay in the area. It can't be hacked. Do not
  linger near it or clear its output forever.

Areas
- Start: step on one of the assault pods (>) and use it with `do`.
- Surface: six friendly Scippe shooters come with you, more may join. Fighting beside them works well. They do not follow
  underground. `explore` stops when you lose sight of them.
- A "Skyfarer drone" on the surface can be used to get a strong ally which repairs itself. It does not follow you
  underground.
- The way down is a "Deep fissure" (>). The surface has few rewards, so do not spend a thousand turns there. Leave with
  high HP and as many materials as possible.
- Laboratories below: "Click. Walls open around you!" is an ambush of about six enemies on both sides, in corridors with
  solid blocks beside them. It happened twice. Be at full HP and energy when exploring there, and retreat into the
  corridor at once.
- Communications area below: items may lie on traps which build an enemy.
- Locked doors can be hacked with `do`, it may take several tries. Expect a guard behind them.
- Nobody has been deeper than the second area.

## Report

Your final message. Concise, only facts from the output of the tool, guesses marked as guesses.
1. Outcome: areas in order with action count, HP and materials on arrival. Cause of death or state at the end. Total
   actions.
2. Decisions and moments that decided the run.
3. Materials: number of heals, missiles, mines and pickups.
4. Equipment found and crafted, what mattered.
5. Balance: what felt too strong, too weak, unfair, tedious or fun.
6. New things you learned about the game which are not in this briefing, and things in it that were wrong.
7. Your mistakes, problems with the tool and possible bugs with the exact output.
8. What you would do differently with another try.
