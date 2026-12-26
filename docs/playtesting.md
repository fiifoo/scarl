# Playtesting with AI

> **Spoilers.** This tells how the Iridan scenario works and how it was won. If you intend to play the game, you are
> better off not reading it.

AI agents play the game as text with `tools/play.js` (see README). This collects what was learned from the first rounds
in December 2026: how to do it, what it says about the game and what to do next.

- [Goal](#goal), [Difficulty levels](#difficulty-levels) and [Rules of a playtest](#rules-of-a-playtest): decided.
- [Runs](#runs) and [How the game works](#how-the-game-works): measured or read from the code.
- [Balance](#balance): opinions, marked with whose they are.
- [Ideas for the game](#ideas-for-the-game-not-decided): not decided.
- [Tool](#tool) and [Token usage](#token-usage): what to improve.
- [Making new areas](#making-new-areas): how to use all this.

> **Players: do not read this, for your own good.** It has things a player does not know and spoils the playtest. Read
> only your briefing, `playtests/briefing.md`.

Raw data of the runs is not in git: logs are in `user/play/runs` and saves for practising in `user/play/practice`.

## Goal

1. Agents can finish the Iridan scenario. Before that they can't tell a hard area from an impossible one. Reached once,
   needs to happen on several different seeds.
2. Calibrate how well agents play against how people play.
3. Use them to make new areas and a longer game, with difficulty scaled to its length.

Targeted balancing of single things is separate from this. The scenario is meant to be difficult: dying is the expected
result, not a balance problem.

## Difficulty levels

What the author expects of people in the Iridan scenario:

| Player | Expected |
|---|---|
| No general grasp of games | Demolished or unable to play. Not the target audience |
| Good at games, knows nothing about roguelikes | Demolished |
| Good at games, familiar with roguelikes | Wins after a lot of attempts and learning. Also observed |
| Really familiar with roguelikes, or gifted | Wins after a few attempts, may call it easy enough |

The first win by an agent came on the sixth attempt, with each player building on what the earlier ones had learned.
That is somewhere between the third and the fourth level. It is one win and had some luck.

A human player has reported killing themselves with missiles again and again, same as the agents. It is the first sign
that agents run into the same problems as people.

## Rules of a playtest

- **No looking things up.** A player sees only the output of the tool and its briefing, never game data, source code,
  documents or logs of others. This simulates a new player and is what gives the results a meaning.
- **One life.** No copying or restoring saves, no new game after dying.
- **New seed for each round**, so that knowledge is general and not a map. The same seed only when comparing players or
  versions of something.
- **The tool shows only what a person would see.** Making up for poor eyesight is fair, giving advice is not. Then the
  tool would be tested instead of the player.
- **Change one thing at a time:** the game, the tool, the briefing or the model. Otherwise it is not known what made the
  difference.
- **Few runs are only a hint.** At least three for each setup before trusting a comparison.
- **Check reports against the log.** They have been honest but not exact. One said hacking works "well over half" of the
  time when it was 27 of 53.
- **No playing in blind loops.** Both late runs used small scripts which explored and fought without looking at each
  result. It makes a run less comparable with a person.

### Knowledge

Knowledge accumulates by playing: every player reports what they learned, a good model checks it and adds it to the
briefing of the next round. Things known only from the code or data are not added.

Practice is separate from testing. Late areas are reached rarely, so learning them from full runs is slow. Copies of
saves from such moments are in `user/play/practice` and players may practise from them. Only full runs from
the start count as finishing.

## Runs

| Seed | Player | Landing | Actions | Got to | Result | Own blasts |
|---|---|---|---|---|---|---|
| 1 | Claude, no knowledge | Labs | 26 | Surface | Died, tortoise after own missile | 1 |
| 2 | Claude, no knowledge | Labs | 998 | Labs | Died, wolf, out of materials | 3 |
| 3 | Agent, round 1 | Relay | 1037 | Relay underground | Died, own missile | 2 |
| 4 | Agent, round 1 | Relay | 147 | Surface | Died, own missile | 1 |
| 8 | Agent, round 2 | Labs | 3177 | AI core area | Stopped alive, 39 HP and 6 materials | 1 |
| 9 | Agent, round 2 | Relay | 4742 | AI core | **Won**, 114 HP and 1 material | 2 |

All were played by Opus 5.6. Between rounds 1 and 2 three things changed at once: a better briefing, the tool refusing
missiles which would hit the player, and shooting out of range no longer wasting energy. It is not known how much each
of them helped.

### Two different ways to get far

| | Seed 8 | Seed 9 |
|---|---|---|
| Main idea | Hacking: 26 machines captured to fight and to block doorways | Drones, heavy laser and missiles. Nothing captured |
| Stance | Evasive nearly always | |
| Factories | Endured | Shut down 10 with the access codes |
| Resources | 15 heals, 6 missiles, 4 pickups | 21 heals, 24 missiles, 18 pickups |
| Arrived in core with | 86 materials | 303 materials |

There being more than one way is a good sign. Hacking is not needed for winning.

Seed 9 had a Nomad heavy laser, Skyfarer plasma whip, merged Iridan deflector, Nomad assault visor, arms and legs,
merged Skyfarer heavy armor and a merged Skyfarer smart gun as a spare. Total: health 120, defence 60, armor 44
(at start 100, 50 and 30).

### What decided the runs

- **Materials.** Health does not regenerate, so materials are health. Both running out of them and dying with hundreds
  unspent happened.
- **Own explosions.** The most consistent danger of all. With seeds 2-4, 6 of the 10 times when somebody lost 25 HP or
  more during one command it was their own missile or mine.
- **Position.** Corridors and doorways, where only one enemy reaches the player.
- **Early upgrades.** The first good weapon or armor starts a snowball.

## How the game works

From the code and data. **Not for players**, unless they have found it out by playing.

- **Missiles** are creatures, not projectiles. An unguided one heads to its destination again from every tile, so it
  does not fly along a straight line. It explodes on the tile before what it hits, with a radius of 2. An enemy 3 tiles
  away means being hit. Anyone stepping in the way sets it off early.
- **Hacking** compares two random numbers, below the skill and below the security. 30 against 30 is about 50 %, 50
  against 30 (infiltration gloves) about 70 %. Only bad and critical failures raise the security, by half. An ordinary
  failure changes nothing. Capturing takes one more turn.
- **Captured machines** do not follow to other areas. Drones can be shut down, picked up, carried and started again.
- **Iridan portals** build an enemy about every 40 turns without a limit. Some others have charges which run out. Access
  codes from a terminal in the relay area shut factory exits down, also in later areas.
- **Areas freeze** when the player leaves. Nothing follows through stairs: the engine skips everyone but the player.
- **Recycling** gives components, never materials.
- **Creatures' path search** gives up on long detours. This is on purpose, to keep it cheap. Auto-move of the player has
  no such limit any more.

### Damage

- Damage varies by 50 % both ways and armor is subtracted from it. A bypass ignores 30-100 % of the armor.
- All four single hits of a creature or turret which took more than 33 were bypasses: scout 34 and 39, turret 39, bear 56.
  Many other big losses were several hits during one command.
- **The better the armor, the bigger the difference.** Against armor 44 an ordinary hit of a scout does at most 1, one
  with bypass up to 45. That is why "weak" enemies surprise late in the game.
- A bypass is rare for a weak attacker: about 5 % of the hits of a scout against defence 60.
- If this needs tweaking, a bypass of at most 70 % would lower the worst hit of a scout from 45 to 32 and of a bear from
  75 to 62, against armor 44. A smaller variance helps less with a scout (39) and about the same with a bear (65).

## Balance

Opinions. Few runs are behind them.

| Topic | Opinion | Whose |
|---|---|---|
| End of the scenario | Soft. With full equipment and enough materials it is mop up work | Author, seed 9 |
| | It depends on how rich the player arrives: seed 8 got stuck where seed 9 mopped up | Claude |
| Mine | Meant for replenishing, not required. The idea of a checkpoint for those who explore is good, but from near 0 to 300 is probably too much | Author |
| | 8 pickups (400) with about 120 spent there. 4 would leave too little to be worth the danger, 5 or 6 would leave 130-180 | Claude |
| Mines (the weapon) | Situational and need planning, which is rewarding. Not too strong | Author |
| | Agreed. Worth watching if "retreat, mine, step back" solves every fight | Claude |
| Hacking | Maybe overpowered, maybe not. Takes turns and gets harder. Captured ones can't be moved | Author |
| | Strong but not overpowered so far. The combination of infiltration gloves, evasive stance and doorways is untested | Claude |
| Stairs | Too good as a free rest. Both late runs used them so | Players, Claude |
| Drones | Strong ally. Moving them being a chore is a hidden cost, fixing it may cause balance issues | Author, players |
| Heavy laser | Strong for its price of 3 components | Seed 9 |
| Armor | At 44 most enemies can't hurt: ten turns under fire without damage | Seed 9 |
| Factories | Tedious if the player does not find the access codes | Players |
| Long empty corridors of the labs, walking back through cleared areas | Tedious | Players |
| | Auto-move is for cleared corridors, and clicking the stairs walks through a cleared area. Whether players know it is another matter. Shortcuts are fine, but the game should not announce that a dungeon is now finished and to exit here | Author |
| | The guide does not mention clicking. Clicking also did nothing before when the way was long, see [Changes](#changes-made-from-the-results) | Claude |
| Doorway fights, missiles into a corridor, choosing between loot and going deeper | Fun | Players |
| Big single hits (56 by a bear, about 39 by a turret and a scout) | Swingy, feels unfair | Players |
| | There are no critical hits, exactly to avoid big hits. Only armor bypass. If there is still too much swing, it is about tweaking numbers | Author |
| | They were bypasses, see [Damage](#damage). Rare enough to leave for now | Claude |

The intended tools of a level can be found by playing: seed 9 found the access codes at action 1183 without hints.

## Ideas for the game, not decided

### Ending

By Claude, the first two to be tried first:

1. The core fights back. Hurting it opens hidden walls or starts its factories, with the mechanisms which exist already.
   The last fight becomes a race.
2. Access codes do not work in the core. They stay a great reward everywhere else.
3. A few enemies which high armor does not stop.

If the first two make the end exciting for a rich player too, armor may be fine as it is.

### Allies and enemies through stairs

By the author, after ADOM: adjacent creatures move with the player. By Claude: make it a property of a creature.

| Creature | Follows | Why |
|---|---|---|
| Drones | Yes | Can be carried already, this removes the chore |
| Hacked machines | No | Leaving them behind keeps hacking in check |
| Scippe shooters | No | The liaison says they can't follow deeper |
| Enemies | Sometimes | Leaving in the middle of a fight becomes a gamble |

Drones make the game easier and enemies harder, so both should be added at the same time.

### Adjacent areas keep going

By the author, an old idea never implemented: areas next to the player keep on ticking, or are sped up on return, so
factories keep building while the player rests next door. Only adjacent ones, so that areas visited long ago do not
fill with enemies. The weird binary edge between adjacent and not is one of the reasons why it was never made, and it
stays as an idea.

By Claude:

- Catching up on return is easier than really running two areas, which share one counter for ids of new entities.
- A softer version without the edge: any area catches up, but only by a limited number of turns.
- Factories should then have a cap on how many of their machines are alive.
- Followers punish leaving in the middle of a fight, catching up punishes resting for long. This fits time being a
  resource in the campaign.

### Smaller things

- Hint somewhere that drones can be carried. Every player before seed 9 lost theirs. Or is it a secret to discover?
- The description of `skyfarer/materials-equipment` says it can be recycled for materials, but it gives a component.
- Factory exits offer hacking with security 0, which never works.
- The game does not end after victory and enemies keep attacking during the final talk.

## Changes made from the results

- Aiming a missile shows its real route and the area of the blast.
- Auto-move, also by clicking, finds paths with long detours. Auto-explore gave up in 1 of 8 test games before, now in none.
- Getting started guide: materials do not regenerate, recycling gives components.
- New games can be started with a seed.

## Tool

`tools/play.js` turns the JSON of the engine to a small text view. The JSON itself is far too heavy, arriving to an area
was about 42 000 characters. This is possible because the engine is separate from the UI. The JSON does not need to
change.

To do, in this order:

1. **Describe the situation, not only the map.** AI reads positions badly from ASCII, one died after walking into a
   wall. For example who can reach the player next turn, to whom there is a clear shot, where the nearest corridor is.
2. **Commands which carry a plan.** For example: retreat to that corridor, shoot whenever the gap is 3 or more, heal
   below 60, stop if anything new appears. This also removes the need for blind loops.
3. **Show only what changed** during fights.
4. **Count the calls** and tell when the limit is full. Both late runs went over 450 and had only a
   rough idea of it.

Problems found:

- `m 5` and `stance off` crash. There is no way to leave a stance other than changing to another.
- `fight` waits under fire when the line is blocked, and hits adjacent enemies when shooting would be better.
- `aim` and `missile` disagree in some cases of who is in the way.
- `missile` could warn of friends near the path, not only of those in the blast.
- `go` sometimes tries diagonal steps which are not possible, and does not always tell why it stopped.
- Numbers of `do` change between calls. It should accept a name, such as `do hack tiger`.
- `explore` steps into secure rooms, interrupts constantly with captured allies and leaves visible materials behind.

## Token usage

| Seed | Tool calls | Tokens | Time |
|---|---|---|---|
| 3 | 214 | 245 000 | 18 min |
| 4 | 19 | 71 000 | 2 min |
| 8 | 455 | 365 000 | 50 min |
| 9 | 505 | 415 000 | 63 min |

- The engine costs nothing in practice, a turn takes some milliseconds. Thinking costs.
- The view is small already, about 700 characters. **The number of decisions is what costs.** Over half of the commands
  of seed 3 were single shots, steps, waits and hits. That is why commands with a plan come before a smaller output.
- Two agents at the same time used a large part of a 5-hour limit on a Pro plan, but only a few percent of the weekly
  one. Games are saved after every call, so nothing is lost if the limit comes in the middle.

Cheaper models:

- **Not for reading the view.** Plain code does it exactly and for free.
- **Cheap players, good teacher.** Several cheap ones play, a good one reads the logs and improves the briefing. Simple
  and resembles how people learn. To be tried first.
- **Models as skill levels.** A small, a mid-size and the best model with the same briefing and seed might correspond to
  the [difficulty levels](#difficulty-levels). An area which demolishes all is probably brutal, one which only the best
  survives is hard but fair. Not known yet, but easy to test, about three runs each.
- **Cheap one plays, good one plans.** The tool would hand over by fixed rules when it gets dangerous. Only if good
  players turn out too expensive.

Scripted players without any AI are nearly free and right for questions like "how does this change affect the labs over
500 runs". The simulations which existed before could not answer such, they are one-on-one duels in an empty arena.

## Making new areas

1. Decide what the area is for, how hard it should be, and what its intended tools are, such as the access codes.
2. Make it and save a game from its entrance, with equipment and materials of both a poor and a rich player.
3. Let players try it from there. Look at how many get through, what it costs them in health and materials, whether they
   find the intended tools and what they call tedious or unfair.
4. Compare with an area whose difficulty is known. The results are good for comparing, not for telling how large a part
   of people would win.
5. Play full runs from the start before deciding that it is ready. How rich the player arrives changes everything.
6. The author plays it. Agents do not tell if it is fun, only where to look.

## Next

1. Improve the tool as above.
2. Update the briefing with what seeds 8 and 9 learned by playing.
3. Play the same seed and briefing with a small, a mid-size and the best model.
4. More wins on different seeds, with the current rules, before changing the game. They are what changes are compared
   with.
