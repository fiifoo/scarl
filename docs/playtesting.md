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

Raw data of the runs is not in git: logs and reports are in `user/play/runs` and saves for practising in `user/play/practice`.
Games of people on the dev server are logged to `user/play/browser` in nearly the same format, which helps with goal 2.

## Goal

1. Agents can finish the Iridan scenario. Before that they can't tell a hard area from an impossible one. Reached
   eight times, on seeds 9, 10, 12, 15 and twice on both 13 and 14.
2. Calibrate how well agents play against how people play.
3. Use them to make new areas and a longer game, with difficulty scaled to its length.

Targeted balancing of single things is separate from this. The scenario is meant to be difficult: dying is the expected
result, not a balance problem.

**Now, decided by the author:** find out if agents get more successful from what they learn in the game, without the author
telling them how to play. They play one after another and the briefing is updated after each. Compared with earlier runs
only by results, as the tool and the briefing have changed.

## Difficulty levels

What the author expects of people in the Iridan scenario:

| Player | Expected |
|---|---|
| No general grasp of games | Demolished or unable to play. Not the target audience |
| Good at games, knows nothing about roguelikes | Demolished |
| Good at games, familiar with roguelikes | Wins after a lot of attempts and learning. Also observed |
| Really familiar with roguelikes, or gifted | Wins after a few attempts, may call it easy enough |

The first win by an agent came on the sixth attempt, with each player building on what the earlier ones had learned.
That is somewhere between the third and the fourth level. A second one came in round 3, with the same briefing. Both had
some luck.

A human player has reported killing themselves with missiles again and again, same as the agents. It is the first sign
that agents run into the same problems as people.

## Rules of a playtest

- **No looking things up.** A player sees only the output of the tool and its briefing, never game data, source code,
  documents or logs of others. This simulates a new player and is what gives the results a meaning.
- **One life.** No copying or restoring saves, no new game after dying.
- **New seed for each round**, so that knowledge is general and not a map. The same seed only when comparing players or
  versions of something. After round 5 the same seed gives the same areas and landings, whatever the player does before
  entering them. Fights and hacking still vary with what the player does. In rounds 1-5 only the start was the same: both
  runs of seed 10 landed in different places and had different rooms below.
- **The tool shows only what a person would see.** Making up for poor eyesight is fair, giving advice is not. Then the
  tool would be tested instead of the player.
- **Change one thing at a time** when comparing: the game, the tool, the briefing or the model. Otherwise it is not known
  what made the difference. While playing in sequence the briefing changes every time, so keep the others the same.
- **Few runs are only a hint.** At least three for each setup before trusting a comparison.
- **Check reports against the log.** They have been honest but not exact. One said hacking works "well over half" of the
  time when it was 27 of 53.
- **Own folder for each player's scripts.** In round 3 two players wrote a script with the same name and three commands
  went to the wrong game. They were refused and did no harm, which was luck.
- **Say nothing about the game while players are playing.** What is written in the main session may be copied to agents as
  background.
- **No playing in blind loops.** Both late runs used small scripts which explored and fought without looking at each
  result. It makes a run less comparable with a person.

### Knowledge

Knowledge accumulates by playing and is passed on in `playtests/briefing.md`. A round is one run when playing in
sequence. The briefing is updated between rounds, never during one:

1. **Before a round:** commit the briefing. Make a folder for each run, `user/play/<run>/`, for its save, log, scripts and
   report. Mention the commit of the briefing with the results, as a better briefing makes a better player.
2. **Each player writes its report** to its folder, as the briefing says. Those of rounds 1-3 are next to their logs in
   `user/play/runs`.
3. **After all runs of the round,** a good model reads every report and checks the claims against the logs.
   - Seen by several players or clearly in a log: goes in as a fact.
   - Seen once: goes in, marked so.
   - Guesses, and claims which the logs do not support: left out.
   - Players disagree: count from the logs.
4. **Only general knowledge.** No coordinates or anything else true for one seed only.
5. **Nothing known only from the code or data,** and no advice from the author. The one who updates may know better than
   the players. Even then a wrong claim is only left out, not corrected, until some player finds out.
6. **Replace, do not append.** What was proven wrong goes away, and similar things are merged. The briefing is read again on
   every call, so it should stay around its current length.
7. **Results go to this document,** knowledge for players to the briefing. The author reviews both in the diff.

With one agent per level, the notes from an agent to the next one belong to that run only. They are used for updating the
briefing after the round like the reports.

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
| 10 | Opus alone, round 3 | Relay | 3527 | AI core | **Won**, 71 HP and 83 materials | 0 |
| 11 | Opus alone, round 3 | Relay | 142 | Surface | Died, wolf, 165 materials left | 0 |
| 10 | Opus & Sonnet, round 3 | Relay | 492 | Relay underground | Died, wolves, 390 materials left | 0 |
| 11 | Opus & Sonnet, round 3 | Relay | 954 | Relay underground | Died, scout, out of materials | 0 |
| 12 | Two agents in turn, round 4 | Relay | 3660 | AI core | **Won**, 100 HP and 110 materials | 2 |
| 13 | Opus, 5 agents in turn, round 5 | Relay | 3423 | AI core | **Won**, 85 HP and 181 materials | 0 |
| 13 | Sonnet, 2 agents in turn, round 5 | Relay | 517 | Relay underground | Died, raven, 230 materials left | 0 |
| 13 | Haiku, 9 agents in turn, round 5 | Relay | 4966 | AI core | **Won**, 100 HP and 172 materials | 0 |
| 14 | Opus, 8 agents in turn, round 6 | Relay | 4214 | AI core | **Won**, 100 HP and 188 materials | 1 |
| 14 | Sonnet, 8 agents in turn, round 6 | Relay | 4609 | AI core | **Won**, 79 HP and 134 materials | 0 |
| 14 | Haiku, 2 agents in turn, round 6 | Relay | 522 | Relay underground | Died, sparrow, 20 materials left | 0 |
| 15 | Opus, 8 agents in turn, round 7 | Relay | 4529 | AI core | **Won**, 119 HP and 324 materials | 0 |
| 15 | Sonnet, 3 agents in turn, round 7 | Relay | 2171 | Nexus | Died, raven, 8 materials left | 0 |
| 15 | Haiku, 2 agents in turn, round 7 | Relay | 522 | Relay underground | Died, turret, 200 materials left | 0 |

Rounds 1 and 2 were played by Opus 5.6. Round 3 had the same game, tool and briefing as round 2. Between rounds 1 and 2
three things changed at once: a better briefing, the tool refusing missiles which would hit the player, and shooting out
of range no longer wasting energy. It is not known how much each of them helped.

From round 4 on players play one after another, each with a briefing updated from the previous one. Rounds 5, 6 and 7
are exceptions: three sequences with the same seed and briefing, to compare models. What they say together is in
[Three rounds together](#three-rounds-together).

Seed 12 was played by two agents, one life. The first (briefing of commit `255a7ec`) used its 448 calls to get to the
stairs of the core with 82 HP and 118 materials, 280 of them in the relay underground. The second (`32f6c0d`) continued
from the save and the notes and won with 327 calls:

- It went to the mine before the core, by a hint in the notes: 10 pickups, from 113 to 500 materials, which is the most one
  can have. It used about 400 of them in the core.
- Closest call: from 61 to 8 HP by one hit of a clone, bypassing armor. It healed with its last energy.
- It turned evasive stance on only after that, though the briefing recommends it.
- It says that the hint of the mine decided the game. Missing from the notes were its stats and the names of some commands.

### Three rounds together

Rounds 5-7, seeds 13-15, one run of each model on each seed.

| | Opus | Sonnet | Haiku |
|---|---|---|---|
| Won | 3 of 3 | 1 of 3 | 1 of 3 |
| Died in | | Relay underground, nexus | Relay underground twice |
| Lowest HP in the runs won | 43, 60, 43 | 24 | 27 |
| Heals in the runs won | 13, 8, 11 | 25 | 32 |
| Cost of a run at API prices | $28-33 | $2-15 | $1-10 |
| Cost of all runs for each win | $31 | $27 | $11 |

- **Opus wins reliably, the others sometimes.** Three runs each show a direction, not a rate: 3 of 3 against 1 of 3 may still
  be luck. How they won tells more: Opus was never close to dying, Sonnet and Haiku were in every run.
- **Sonnet and Haiku can't be put in order** from this. Their short runs were cheap because they died.
- **The first two areas decide.** All four deaths were in the relay underground or came from being poor after it. Everyone who
  got to the core won in the end.
- **Same information, different use.** All read the same briefing. Opus uses hacking, missiles and drones by it, Sonnet and
  Haiku mostly shoot, hit and heal. In all, Opus captured 124 machines, Sonnet 10 and Haiku none.
- **For testing areas:** Opus tells if an area can be won and what it costs a good player. Sonnet and Haiku tell where a weaker
  one falls. An area where all three do well is easy.

### The third set with the same three models

Round 7, seed 15, briefing of commit `fc8ebf6`. Same tool, game and tasks as in round 6, played at the same time.

| | Opus | Sonnet | Haiku |
|---|---|---|---|
| Result | Won | Died in the nexus | Died in 2nd area |
| Agents | 8 | 3 | 2 |
| Actions | 4529 | 2171 | 522 |
| Calls of the tool | 918 | 592 | 189 |
| Lowest HP | 43 | 10, then died | 13, then died |
| Heals, missiles | 11, 19 | 23, 0 | 7, 3 |
| Rare materials | 17 | 4 | 0 |
| Machines captured | 20 | 1 | 0 |
| HP lost on the surface | 3 | 352 | 114 |
| Arrived in relay underground with | 97 HP, 260 materials | 80 HP, 49 materials | 100 HP, 350 materials |
| HP lost in relay underground | 31 | 235 | 151, died |
| First arrival in core with | 500 materials | | |
| Cost at API prices | $28.0 | $10.5 | $0.7 |

- **Haiku thought that the medkit was used up.** Its first agent noted "one or more may be left", the second reported "none left".
  It had 200 materials and energy for more heals. After its last heal it played 38 actions, 19 of them at 13 HP next to or near a
  turret which killed it. The tool says only "You use Nomad medkit", so a new player might think the same. Now in the briefing.
- **Sonnet lost its game on the surface.** It fought a tiger in the open, from 100 to 10 HP, and used 15 heals and no missiles
  there. It went on poor for 1500 actions, winning the relay underground with 8 heals, until the landing among two tigers and a
  tortoise in the nexus. Opus captured all three in the same place, for 50 HP. Sonnet went back for materials, found none, and
  then explored at 10 HP. It never found the stairs to the laboratories, where Opus got four rare materials.
- **Opus carried drones, a new way to win.** It started with one lying shut down at the landing of the relay underground and had
  up to four, packed before stairs and started again on arrival. Together with a merged boser and later a merged smart gun
  they made most areas safe. Its report calls them too strong.
- **The core was the safest area of the run:** 1 HP lost in 579 actions. Opus shut down three exits, opened one secure door and
  stood diagonally behind a gap one tile wide, while about 38 enemies came one at a time. The core died to 3 missiles.
- **Same route as before:** relay, nexus, labs, core approach, mine, core. The mine gave 8 rare materials, from 252 to 500, and one
  was left, as no more can be carried. The core used 226.
- **Hacking** worked 8 times of 16 with skill 30 and 15 of 18 with 50 by Opus, 3 of 11 with 30 by Sonnet.
- **Rules:** Opus sent several calls in one message 41 times and Sonnet 34, fewer than in round 6. Haiku never did. Nobody read
  forbidden files.

### Opus, Sonnet and Haiku with one agent per level

Round 5. Opus 5.6, Sonnet 5.6 and Haiku 5.5 each played seed 13 with the briefing of commit `85a2f57`. An agent played until it
arrived to an area new in that run, or 450 calls, and left notes to the next one of the same model.

| | Opus | Sonnet | Haiku |
|---|---|---|---|
| Result | Won | Died in 2nd area | Won |
| Agents | 5 | 2 | 9 |
| Actions | 3423 | 517 | 4966 |
| Calls of the tool | 918 | 138 | 1347 |
| Lowest HP | 43 | 13, then died | 27 |
| Heals, missiles | 13, 13 | 9, 0 | 32, 6 |
| Rare materials | 10 | 0 | 17 |
| Machines captured | 52 | 0 | 0 |
| First arrival in core with | 455 materials | | 230 materials |
| Cost at API prices | $32.6 | $1.7 | $9.7 |

- **One run each is only a hint.** It does not show that Haiku is better than Sonnet. Sonnet landed in a closed room with
  a scout and a tortoise adjacent and two more tortoises near, with no stairs back. Opus had a wolf and a scout at
  distance 4. The same seed was not the same dungeon yet, see [Changes](#changes-made-from-the-results).
- **Still, Sonnet played worse where it can be compared.** On the surface Opus used 5 missiles on the big group and lost no HP.
  Sonnet used none, went to a dead end and got to 13 HP. Haiku stood in a gap and got to 43 HP. Below, Sonnet attacked at
  30 HP with four machines around it, tried no hacking and died.
- **Two different ways to win again.** Opus captured machines and let the garrison of the core come through one door:
  only 4 of 109 attacks there did damage. Haiku never hacked a machine. It had merged Skyfarer heavy armor, plasma whip and
  power gloves, and won by melee.
- **Haiku lost in the core at first.** It opened a secure door to about 20 enemies and went from 230 to 20 materials. It went
  between areas for about 1800 actions, looking for materials, before the last fight.
- **Giving up is a problem of its own.** The 8th agent of Haiku stopped twice before its limit, with 4 materials. It was told
  to go on after the first time. The 9th was told in its task not to stop because the situation looks bad. It went back to
  the laboratories, got 100 materials from two turrets and won 485 actions later. So its instructions differed a little
  from the others, and the 8th had already killed the avatar and shut down both exits of the core room.
- **Notes carry mistakes too.** The notes of both Opus and Sonnet guessed that the landing from the surface had stairs back up. It
  does not.
- The first agent of Opus stopped at the landing at first, as the task did not say that it belongs to its part. It
  continued from there. The task was corrected for the others.
- Rules were mostly followed. Most often the first agents of Opus and Sonnet and the 8th of Haiku sent several calls in one
  shell command. No sign of restoring saves or reading forbidden files.

### The same three models again, with the same areas

Round 6, seed 14, briefing of commit `cb03c1f`. As round 5, but the briefing had the lessons of seed 13, areas were the same
for all three, and the three games were played at the same time.

| | Opus | Sonnet | Haiku |
|---|---|---|---|
| Result | Won | Won | Died in 2nd area |
| Agents | 8 | 8 | 2 |
| Actions | 4214 | 4609 | 522 |
| Calls of the tool | 1072 | 1035 | 222 |
| Lowest HP | 60 | 24 | 1, then died |
| Heals, missiles | 8, 27 | 25, 12 | 11, 5 |
| Rare materials | 16 | 15 | 0 |
| Machines captured | 52 | 9 | 0 |
| Arrived in relay underground with | 86 HP, 290 materials | 100 HP, 289 materials | 100 HP, 170 materials |
| HP lost in relay underground | 42 | 265 | 220, died |
| First arrival in core with | 500 materials | 376 materials | |
| Cost at API prices | $32.6 | $14.9 | $1.0 |

- **Two seeds together:** Opus won 2 of 2, Sonnet and Haiku 1 of 2 each, on different seeds. Opus also lost the least HP. Still
  only a hint: one more seed for each is needed for the three wanted.
- **The relay underground decides.** Both deaths of rounds 5 and 6 were there. All three arrived to the same closed room with a
  sparrow, a raven and a tiger. Opus killed them with a laser and one missile at a tile found with `aim`, losing nothing. Sonnet
  went out and fought behind the door, losing nothing. Haiku gave `fight 1`, thinking that it means one attack, and
  went from 100 to 42 HP. Later it stayed in the open while more came, spent its last materials and was at 1 HP for the last
  46 actions.
- **Same route, chosen separately.** Opus and Sonnet both went relay, nexus, labs, core approach, mine, core. They arrived in the
  labs nearly equal, 92 HP and 47 materials against 90 and 49, and left with 167 and 26. Opus hacked its way through, losing 14
  HP there against 105.
- **The mine saved Sonnet.** It arrived there with 56 HP and 16 materials, got down to 28 HP, and left with 100 and 376. Opus went
  from 208 to 500. Both found 9 rare materials.
- **Two ways through the core.** Opus captured the three enemies at the landing, left two antimatter explosives at a breached
  secure door, and killed the core with missiles from out of reach of its turrets, losing 14 HP. Sonnet stood by a doorway
  in evasive stance and killed the core by melee, losing 141 HP.
- **Hacking** worked 14 times of 32 with skill 30 and 52 of 75 with 50, Opus and Sonnet together.
- **Rules:** the first agent of Haiku printed the first 50 lines of this document, up to the difficulty levels. Nothing of it went to
  its notes. Opus and Sonnet often sent several calls of the game in one message, in over 100 messages each. Haiku
  never did. The briefing now says it more clearly.
- One report was off again: the first agent of Haiku told of 6 heals, there were 7.

### One strong player or a strategist with a cheaper player

Round 3. Opus 5.6 played alone, or gave orders to Sonnet 5.6 which gave all the commands. Sonnet reported back at fixed
points: new area, HP below 60, three enemies, new equipment, or 25 calls.

| | Alone, 10 | Alone, 11 | Pair, 10 | Pair, 11 |
|---|---|---|---|---|
| Result | Won | Died on surface | Died in 2nd area | Died in 2nd area |
| Actions | 3527 | 142 | 492 | 954 |
| Calls of the tool | 475 | 95 | 69 | 283 |
| Orders | | | 9 | 18 |
| Heals, missiles | 15, 19 | 5, 5 | 5, 2 | 12, 4 |
| Materials picked up | 730 | 0 | 100 | 0 |
| Cost at API prices | $28.2 | $3.5 | $2.4 | $8.7 |

- **No winner can be named.** Two runs each is only a hint. Alone had both the best and the worst result.
- **The pair is not much cheaper for the same amount of play.** At 283 calls the pair of seed 11 had cost $8.7 and Opus
  alone $11.9. At 69 calls the pair was more expensive, $2.4 against $2.0.
- **Sonnet followed orders well** according to both strategists. The strategist of seed 11 blames mostly its own orders,
  such as hacking a door at 69 HP which cost 45. That of seed 10 blames both.
- **Rules made for calm times killed in a crisis.** The heal limit of 60 was too low against three wolves, which took 66 HP
  during one command. The limit should depend on how many enemies are adjacent.
- **A strategist sees only what is reported.** That of seed 11 noticed late that the west was unexplored and that materials
  drained away. Send the whole map when changing areas and give a budget of materials for each.
- **Starting points differed.** The winner arrived underground next to power gloves, the pair of seed 10 in a closed room
  with three wolves.
- The strategist of seed 11 was shown a remark of the author about dying by too many commands at once, at about action
  730 of 954. It had ordered single commands against ravens already before.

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
- **Early upgrades.** The first good weapon or armor starts a snowball. So also with seed 10: power gloves at action 552.
- **Several attacks without looking.** Two of the three deaths in round 3. Seed 11 alone sent four hits at once: a wolf took
  40 and then the remaining 31. The pair of seed 10 shot twice in one command at 66 HP. Same as people do.

Nobody was hit by their own missile in round 3, in 30 missiles. The tool refusing them seems to work.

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
| | Seed 12: 10 pickups, from 113 to 500. Supports the author's view that it is too much, but also that the core uses most of it | Claude |
| | Seed 14: 9 pickups for both, from 16 to 376 and from 208 to 500. It turned a nearly lost game into a win, and the core used 242 and 312 | Claude |
| Mines (the weapon) | Situational and need planning, which is rewarding. Not too strong | Author |
| | Agreed. Worth watching if "retreat, mine, step back" solves every fight | Claude |
| Hacking | Maybe overpowered, maybe not. Takes turns and gets harder. Captured ones can't be moved | Author |
| | Strong but not overpowered so far. The combination of infiltration gloves, evasive stance and doorways is untested | Claude |
| | Tested by Opus with seed 13: 45 of 57 hacks worked after infiltration arms, and 52 machines were captured in all. The players call it too strong. Security is the same 30 for a scout and a bear | Players |
| | Again with seed 14: 52 captured, 14 HP lost in the whole core. Sonnet won with 9 captured, but lost far more HP | Claude |
| | Seed 15: 20 captured. Hacking saved the landings, but drones and guns did most of the rest | Claude |
| Evasive stance | Too strong with defence 60 or more, in nearly every report of Opus and Sonnet. It has little cost, so it stays on for the whole game | Players |
| The AI core itself | Does nothing and can be shot from out of reach of its turrets. The fight before it is the real end | Players |
| | With seed 15 that fight was easy too: enemies queue at one open door and do not go around through the two others | Players |
| | Third rich arrival in a row where the core is mop up work. Supports the author's view of the end being soft | Claude |
| Nexus and core approach | Poor: many enemies, one or two items, no materials (seed 14). With seed 13 both had some | Players |
| Stairs | Too good as a free rest. Both late runs used them so | Players, Claude |
| Drones | Strong ally. Moving them being a chore is a hidden cost, fixing it may cause balance issues | Author, players |
| | Too strong when there are several, seed 15. Packing four takes 5-8 calls before each stairs | Players |
| | Supports the author's worry: if they followed through stairs, the only cost seen would be gone | Claude |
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
- Energy may stay over its maximum after changing armor, such as 140/120. Seen by two players, not looked into.
- An opened energy fence can be picked up and carried as an item. Seed 15 did so but never used it. It can't be recycled.
- The medkit could tell that it is not used up. Haiku died thinking that it was, see
  [round 7](#the-third-set-with-the-same-three-models).
- "bypassing some of it's armor" should be "its".

## Changes made from the results

- Aiming a missile shows its real route and the area of the blast.
- Auto-move, also by clicking, finds paths with long detours. Auto-explore gave up in 1 of 8 test games before, now in none.
- Getting started guide: materials do not regenerate, recycling gives components.
- New games can be started with a seed.
- After round 3: losing 20 HP or more during `shoot`, `hit` or `missile` skips the rest of the commands. Repeating the last
  commands of the two deaths by several attacks now stops at 28 and 31 HP. It does not help when they are sent as separate
  calls without looking, as seed 11 did.
- After round 5: areas depend only on the seed of the game and the area, not on what the player has done before. Only unique
  templates, of which there is one, and variants of regions still depend on earlier areas and goals. Seeds 1-13 give different
  areas than in the runs above. Games saved before this continue as they were.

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

Fixed after round 3, from the reports of players:

- **Detected traps were never shown.** The tool left out everything hidden, but the engine sends hidden things only when the
  player has found them and the UI shows them. The same with own mines and other hidden things found. So the players of
  rounds 1-3 were partly blind, and what they say about traps and mines may be too harsh.
- `explore` and `go` walk around detected traps. `explore` does not open secure doors, can go on without friends, and
  lists what was seen when the area is finished.
- `go` tells why it stopped. The impossible diagonal steps were orders to go to a wall.
- `fight` stops when attacked while it can't do anything, and can be told to only shoot or only hit.
- `aim` and `missile` agree on what is in the way. `missile` warns of friends close to the path.
- `do` accepts words, such as `do hack tiger`. A stance can be turned off. Wrong parameters do not crash.
- The number of calls is shown in the status.

Reported in round 4, not fixed, as the tool is kept the same while playing in sequence:

- `explore` and `go` stop for every enemy coming to sight, also for those walking away. This takes many calls.
- `fight` waits when the target can be seen but not shot, and others get closer meanwhile.

Reported in round 5, not fixed either:

- `equip` with a name of several words takes the second word as the slot and crashes, for example `equip Skyfarer visor`
  gives `MatchError: Equipment.visor`. The save is not harmed.
- `recycle` by name may take the worn item instead of a spare one.
- `hit` at someone 2 tiles away passes a turn without any message.
- "new area" is told at all stairs, also when the area has been visited.
- Messages do not tell friends from enemies of the same name, "Iridan wolf hits Iridan wolf."

Reported in round 6, not fixed either:

- `fight 1` was taken for one attack. A limit so low could be asked to be confirmed.
- `go` opens secure doors without asking when the player has the access codes. The help says only that `explore` does not.
- `shoot` and `missile` are refused because of corners, although the target is listed. In nearly every report. A mark for those
  which can be shot would save calls.
- `go` to a tile with a creature used 4 turns without moving or telling about it.
- `hit` at someone 2 tiles away and "new area" at all stairs were reported again, by several players.
- "new enemy" is told again of the same creature when it comes back to sight.

Reported in round 7, not fixed either:

- `shoot` refused because of corners at someone who can attack the player, again in most reports.
- `wait n` does not stop when an enemy already in sight attacks and misses, nor `go` when a trap misses. `go` went on to the next
  trap, for 44 HP.
- `do` lists several drones on one tile with the same name. Numbers change when friends move, so an old number may do something else.
- `explore` stops every few steps for friends left behind.

## Token usage

| Seed | Tool calls | Tokens | Time |
|---|---|---|---|
| 3 | 214 | 245 000 | 18 min |
| 4 | 19 | 71 000 | 2 min |
| 8 | 455 | 365 000 | 50 min |
| 9 | 505 | 415 000 | 63 min |
| 10, alone | 480 | 465 000 | 54 min |
| 11, alone | 97 | 159 000 | 12 min |
| 10, pair | 23 + 79 | 96 000 + 128 000 | 11 min |
| 11, pair | 42 + 302 | 130 000 + 310 000 | 31 min |
| 12, first agent | 436 | 360 000 | 27 min |
| 12, second agent | 332 | 265 000 | 26 min |
| 13, Opus, 5 agents | 913 | 96 000 - 330 000 | 66 min |
| 13, Sonnet, 2 agents | 133 | 78 000 - 116 000 | 9 min |
| 13, Haiku, 9 agents | 1410 | 100 000 - 359 000 | 1 h 57 min |
| 14, Opus, 8 agents | 1098 | 108 000 - 327 000 | 94 min |
| 14, Sonnet, 8 agents | 1059 | 93 000 - 280 000 | 87 min |
| 14, Haiku, 2 agents | 243 | 139 000 - 159 000 | 17 min |
| 15, Opus, 8 agents | 949 | 100 000 - 219 000 | 77 min |
| 15, Sonnet, 3 agents | 612 | 122 000 - 310 000 | 41 min |
| 15, Haiku, 2 agents | 200 | 130 000 - 134 000 | 14 min |

Pairs are strategist + player. Tokens are the size of the conversation at the end.

- The engine costs nothing in practice, a turn takes some milliseconds. The calls of the model cost.
- The view is small already, about 700 characters. **The number of decisions is what costs.** Over half of the commands
  of seed 3 were single shots, steps, waits and hits. That is why commands with a plan come before a smaller output.
- **Reading the old conversation again on every call is most of the cost:** $24 of the $28 of seed 10. It grows with the
  square of the length, so short runs are cheap and only long ones are a problem.
- **Long games: one agent per level.** Decided by the author, first full runs were with seed 13. Opus read 126 million tokens
  in all during 918 calls. It works: both long runs were won and the state was passed on with short notes. But levels are uneven,
  the core alone cost $14.6 of the $32.6 of Opus, so a lower limit of calls would save more. Seed 12 changed
  agents once: the second read 50 million tokens during its calls. Had the first one gone on, the same number of calls
  would have read roughly 160 million (estimate from how its conversation grew). Usually a shorter run is enough. When not,
  an agent plays one level, the game is saved and the next agent continues from there with a fresh context. The save has
  the state of the game but not what the player knows, so each agent also leaves a short note to the next one: what it
  learned, what is unexplored and what it was planning. It is still one life.
- Round 5 took the 5-hour limit from 1 % to 56 % and the weekly one from 25 % to 33 %, including the main session. It was at
  46 % after Opus, Sonnet and the first two agents of Haiku, so the last seven of Haiku took about 10 %.
- Round 6 took the 5-hour limit from 0 % to 69 % and the weekly one from 33 % to 42 %, including the main session. All three
  games were over in about 1 h 40 min, being played at the same time. The relay underground alone cost $13.4 of the $32.6 of
  Opus and $5.1 of the $14.9 of Sonnet.
- Round 7 took the 5-hour limit from 1 % to 55 % and the weekly one from 42 % to 50 %, including the main session. Nearly all of
  it was Opus and Sonnet.
- Haiku costs five times as much per token when its conversation is over 100 000 tokens. Most of its cost came from there, so
  with it short parts matter the most.
- Round 3 took the 5-hour limit from 1 % to 56 % and the weekly one from 12 % to 19 %, including the main session.
- Two agents at the same time used a large part of a 5-hour limit on a Pro plan, but only a few percent of the weekly
  one. Games are saved after every call, so nothing is lost if the limit comes in the middle.

Cheaper models:

- **Not for reading the view.** Plain code does it exactly and for free.
- **Cheap players, good teacher.** Several cheap ones play, a good one reads the logs and improves the briefing. Simple
  and resembles how people learn. To be tried first.
- **Models as skill levels.** A small, a mid-size and the best model with the same briefing and seed might correspond to
  the [difficulty levels](#difficulty-levels). An area which demolishes all is probably brutal, one which only the best
  survives is hard but fair. First try in [round 5](#opus-sonnet-and-haiku-with-one-agent-per-level): the smallest won and the
  mid-size died early. In [round 6](#the-same-three-models-again-with-the-same-areas) it was the other way round. With
  [three each](#three-rounds-together) only the best stands out. It is the one which wins reliably.
- **Cheap one plays, good one plans.** Tried in [round 3](#one-strong-player-or-a-strategist-with-a-cheaper-player), with
  the player handing over by fixed rules. Saves little so far.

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

1. Runs in sequence, each on a new seed, with the briefing updated after each. See if they get further. Next is seed 16.
   - One level per agent, as with seed 13: each agent plays until it arrives to an area which is new in that run, writes its
     report and notes, and stops. The landing belongs to the part of the first one. A copy of the save is kept in
     `user/play/practice`.
2. Improve the tool as above.
3. Play the same seed and briefing with a small, a mid-size and the best model. Done with seeds 13-15, which is enough for the
   author to get the idea. See [Three rounds together](#three-rounds-together).
4. More wins on different seeds, with the current rules, before changing the game. They are what changes are compared
   with. Full runs with [one agent per level](#token-usage).
