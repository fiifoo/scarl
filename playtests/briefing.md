# Scarl playtest briefing

Play Scarl, a hard permadeath roguelike, through a text tool, and report how it went. The purpose is to calibrate how
well an AI plays against how hard the game is for people. Play to win, as a careful and experienced roguelike player
would. The goal is to destroy the Iridan AI core, deep underground. Twenty games have been played: eight
were won, one got to the core, ten ended with death in the first or second area and one in the third. Below is what they
learned.

## How to play

Work in C:\Dev\scarl with the Bash tool. FILE and SEED are in your task.

    node tools/play.js FILE new SEED
    node tools/play.js FILE "explore; fight 60"
    node tools/play.js FILE help

Each call prints messages, status, map (x ruler on top, y on the left, you are @), creatures and items. The rest of the
commands of a call are skipped when something needs attention.

If your task says that you continue a game, do not use `new`. Read the notes of the previous player named in the task and
start with `look`, `me` and `inv`.

## Rules

- Do not read game data, source code, docs or files of other runs: nothing under data/, scarl/, scarl-web/, scarl-ui/,
  docs/, tools/, playtests/ (except this file) or user/play/ outside the folder of FILE. Only the output of the tool, its
  help and notes named in your task.
- One life. Never copy, restore or edit the save. Do not start another game after dying.
- Do not change files of the project. Do not commit. If the tool misbehaves, work around it and report it.
- Keep your own scripts and notes in the folder of FILE. Others may play other files at the same time. Leave them alone.
- No scripts or loops which play without you looking at the results.
- With enemies near, look at each result before deciding the next move. One attack per call when it matters.
- One call of the game at a time: never several in the same message, nor several in the same shell command.
- Stop when you die, win, reach the point given in your task, or have made about 450 tool calls, unless your
  task has another limit. The status shows the count, including earlier players of the same game. Do not give up before
  that because the situation looks bad: one game was won from 50 HP and 4 materials. If you stop alive, say so.

## Before every risky decision

Most deaths came with materials for healing unspent, or right after several attacks sent without looking. When an enemy is
in sight, ask:
1. Is my HP enough for the worst case? A single hit has taken 40-56, also from "weak" enemies. Heal below 60 with one
   enemy next to you, below 80 with several. Three wolves took 66 HP during one command, more than healing gives back.
2. How many can reach me next turn? If more than one, move to a corridor or a doorway.
3. Where is my way out?

## What earlier players learned

Resources
- Health does not regenerate. The medkit (`heal`) gives 30 HP for 30 energy and 30 materials. You start with 500
  materials, which do not regenerate. Missile 30, mine 15. Players have died both of running out and with 390 unspent.
- The medkit is never used up: it works as long as you have the energy and materials. One player thought that it was spent
  after three heals, went on at 13 HP and died with 200 materials.
- "Rare materials" give 50, use them with `do` when next to or on them. Those who got to the
  core found 4-20 of them, mostly underground. `explore` lists them but does not take them. 500 is the most you can carry.
- Turrets often leave them too: in one game all six destroyed did, in four others 15 of 21. When out of materials, going
  back to an unexplored area and destroying two turrets by melee saved one game.
- Energy regenerates about 5 a turn. A laser shot costs 20. `rest` fills it. Keep 30 for a heal when enemies are near.
- Stairs are a refuge. Enemies did not follow, and an area seems to stand still while you are away. Rest and heal on the
  other side and come back. But there are none where you land from the surface to the communications area: check with `do`.

Equipment. The first good weapon or armor decided most of the long runs.
- Recycling a weapon or armor gives 1 component, also worn or replaced ones. Recycle the spare blade at once. "Communications
  equipment" and "Measurement device" give one each when taken apart.
- `craft` lists recipes. Merged versions of found gear cost the item and 1 component and are clearly better, and recycling
  the replaced item pays for it. Other recipes cost 3 components.
- Proven good: Skyfarer heavy armor (merged, 20 more max HP), Skyfarer power gloves (merged, strong melee), Nomad heavy
  laser, Nomad infiltration body armor (50 more energy, double regeneration), Skyfarer smart gun (half a material a shot,
  no energy), Skyfarer plasma whip, Scippe shard blast (strong melee), Iridan boser. Nomad smart missile launcher
  (3 components, 35 materials a shot) finds its way: two of its missiles killed three clones each.
- Nomad infiltration arms (3 components, hacking +20) made hacking work most of the time. Replacing armor which gives max HP
  takes away the HP too.
- `recycle` and `equip` by id. By name, a worn item was recycled once instead of the spare, and `equip` with a name of two
  words crashed.
- Armor adds up. At 40-44 in total most hits did nothing. Hits "bypassing some of your armor" still hurt.
- Items on the floor may lie on traps: lasers and plasma (up to 41 HP) or plates which build an enemy. Be healthy when
  picking them up. Traps you have detected are on the map (^). Earlier players did not see them there.

Fighting
- Standing diagonally behind a door or in a corridor one tile wide, only one enemy reaches you at a time. The most reliable
  way to win a fight. Do not stand at the back or in the middle of a room, nor stay in the open when more keep coming: one
  player did so underground and died with five around.
- The number of `fight` is a limit of HP, not of attacks. `fight 1` went on from 100 to 42 HP. One attack is `hit <id>` or
  `shoot <id>`. `fight` also shoots when nobody is next to you, which can use the energy needed for healing.
- `shoot <id>` works also on those next to you, and did better than `hit` for a player with higher ranged attack.
- Ranged enemies often walk next to you if you wait around a corner. They can sometimes hit you from where your own shot
  is refused: move instead of waiting there.
- Evasive stance (+20% defence, -20% attack) makes many attacks miss. Eight of the longest runs relied on it, one of them
  only after getting down to 8 HP. In six games about 80% of all attacks were evaded. Turn it on before a big fight. Aim
  stance (+20% ranged attack, -20% defence, -50% speed) is for shooting from a distance.
- Missiles explode on the tile before what they hit, with a radius of 2, and have done 25-80 HP to the player. Three
  tiles away gets you hit, and an enemy may step closer before it lands: fire at 5 or more, preferably 6. Anyone stepping
  into the path sets it off early. Do not fire with someone close to the path or with friends beside you.
- Missiles are great against groups in doorways and corridors, and against groups coming over open ground: fired at 9-10
  tiles, one killed four clones and three killed twelve. Fire the next one only after the previous has landed. They
  fly to where the target was, so a chosen tile (`missile x,y`) in front of a coming group works well. They destroy
  walls and doors, also the ones you hide behind, but not a secure door (seen once).
- Skyfarer antimatter explosive: `use` drops it where you stand and it explodes after 10 turns, breaking walls. One winner
  left two of them at a breached door of the core with a crowd coming, walked 8 tiles away around a corner, and few came out.
- Mines are hard to use. Of 7 only 3 exploded, and two of those hurt the player. Enemies must step on them and you must be
  at least 3 tiles away, not possible if a fast enemy is within 4 tiles.
- When you keep moving away, enemies mostly follow instead of attacking, and energy regenerates meanwhile. Healing is
  nearly free when the closest are 2 tiles away.

Hacking
- `do` next to an Iridan machine offers to hack it. It works a bit less than half of the time with starting skill 30, and
  worked 112 times out of 150 with 50. Then "Use" captures it, which takes another turn, and until then it goes on
  attacking. Captured ones fight for you and block doorways, but do not take stairs. Risky
  with several enemies next to you: failing on a bear cost 35 HP.
- Security has been 30 for all kinds, also bears and tigers deep down. Two winners captured 52 machines each, in evasive
  stance and in doorways or corridors. Another won without hacking any machine. Hacking at once also saved landings among
  three enemies: captured tigers killed the rest. Detected traps can be hacked from the next tile and disabled (seen once).
- Walking into a friend swaps places with it. A way out of a doorway, and to heal behind it.
- Failing badly raises the security by half. Give up when it is far above your skill.
- Secure doors have equipment behind them, often with a group of guards. Hacking them worked 14 times out of 36. Failing
  critically may hurt, once for 45 HP, so be healthy and skip them if weak.

Allies
- Skyfarer drones, found in many areas, become strong allies which repair themselves when used. They do not follow through
  stairs but can be carried: shut down with `do`, stand on it, `get`, take the stairs, `use` it, which also starts
  it. Shutting a badly wounded one down and starting it again makes it healthy. Some lie shut down on the floor, also at
  landings: `do` starts them. One winner carried three or four from area to area and started them at once on arrival.
  Your shots are refused when a friend is in the way. Shut down in a doorway, a drone no longer blocks them.
- Scippe shooters on the surface die quickly and do not follow underground. `explore` leaves them behind.

Enemies
- Wolves are fast, can't be outrun and hit for up to 40. Tigers hit for up to 54, ravens and sparrows for
  up to 43 from range. Tortoises are tough and keep up fairly well, the starting laser is weak against them. Owls and
  scouts usually hit weakly, but both have hit for about 30.
- Bears, deep down, have hit for 56. An eagle there was tough, shot from range and killed a drone.
- Skyfarer clones in the core and the mine come in large groups and have hit for 53. Missiles are good against them, and so
  is a corner where they come one at a time. They also fight the Iridans.
- Turrets (T) see about 7 tiles and usually hit weakly. Often worth destroying.
- An "Iridan factory exit" constructs enemies and can't be hacked. Do not linger near it. A "Communications node" in the
  communications area, behind energy fences which can be hacked, gives access codes. With them `do` next to an exit shuts
  it down and secure doors open without hacking, also in later areas. All eight winners found it.
  Without the codes the exits kept building enemies. The codes do not open energy fences.
  Plates on the floor near it ("Click.") have closed fences and activated exits.

Areas
- Start: step on one of the assault pods (>) and use it with `do`. They lead to the communications relay or to the tech
  laboratories.
- Surface: enemies gather at the landing within 5 to some tens of turns, up to seven at once. Shoot missiles while they are
  far, then fight from a doorway or corridor with a way out: a dead end took one player to 13 HP. Good equipment has been
  found, but long searches have also found nothing. The way down is a "Deep fissure" (>). Leave with full HP and energy.
  What you spend here is missing later. In the same dungeon one player used 8 missiles, hacking and a doorway, lost 3 HP and
  left with 260 materials. Another fought a tiger in the open, used 15 heals and no missiles, left with 49 and died two
  areas later.
- Underground, enemies may be next to you on arrival. Seen twice in a closed room: three wolves, and a scout with
  three tortoises. The second time others joined from the door and the player died there in 26 turns, with four of them
  around.
- Do not use most of your calls in the second area. One player spent 280 of 448 there and did not have time for the core.
- Order: communications or laboratories, nexus (connects them both), core approach, core. The mine is a side branch from
  the core approach, with an area of its own before it. Six winners went there before the core and took 5 to 10 rare
  materials, one of them arriving with 56 HP and 16 materials. Two won without it, having 311 and 455 materials already.
  About ten clones have come to its stairs. Going up, resting and coming back broke up their group.
- The nexus had no materials in two dungeons and the core approach none or one, while in another both had some.
  When poor, the one of laboratories and communications not yet visited can be reached from the nexus.
  With the codes, three secure doors of the laboratories had only turrets and two machines behind them, and most of the good
  equipment and materials of the area.
- "Click. Walls open around you!" is an ambush from several sides, seen 12 times in different areas, once after
  `explore` had nothing more to explore. Retreat into the corridor at once.
- Core: most winners arrived with 300-500 materials, with 86 and at first with 230 it was not enough. They used 220-400
  there. Shut down the exits outside the core room before opening any secure door. There are also exits inside, seen only
  after opening. From 20 to nearly 40 enemies wait behind the doors, the real fight of the area. `go` opens secure doors
  without asking when you have the codes. Two winners opened one door, stood diagonally next to it or behind a
  gap one tile wide in evasive stance, and let them come one at a time, losing nearly nothing.
- The core itself did not attack visibly, but has two turrets. It can be destroyed from a distance without killing its
  guards, with 3 to 5 missiles from 9-10 tiles, or with a few hits of a strong melee weapon. Then a "Ghostly apparition"
  appears: talk to it with `do`. After "Victory!" you are done.

## Report

Write it to report.md in the folder of FILE, and give the same as your final message. Concise, only facts from the output
of the tool, guesses marked as guesses.
1. Outcome: areas in order with action count, HP and materials on arrival. Cause of death or state at the end. Total
   actions.
2. Decisions and moments that decided the run.
3. Materials: number of heals, missiles, mines and pickups.
4. Equipment found and crafted, what mattered.
5. Balance: what felt too strong, too weak, unfair, tedious or fun.
6. New things you learned about the game which are not in this briefing, and things in it that were wrong. Quote the output
   of the tool for each.
7. Your mistakes, problems with the tool and possible bugs with the exact output.
8. What you would do differently with another try.

If another player continues your game, also write notes.md to the same folder, at most 30 lines: what you learned beyond
this briefing, what is unexplored, where the stairs are, your stats and equipment, commands which were hard to find and what you were
planning.
