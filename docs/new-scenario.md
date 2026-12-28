# New scenario

> **Spoilers.** This is the full plan of a new scenario, made by Claude. The author of the game plays it blind and has promised
> not to read this. It tells everything: areas, creatures, items, the ending and the numbers behind them.

> **Players: do not read this.** Read only your briefing.

- [Findings checked](#findings-checked): what playtesting of the Iridan scenario said, against code, data and logs.
- [Design](#design), [Areas](#areas), [Creatures](#creatures), [Equipment](#equipment): what will be made.
- [Budget](#budget): how hard it should be, in numbers.
- [Building](#building) and [Playtesting](#playtesting): how to get there.
- [Results](#results): what was measured when it was played.
- [Risks](#risks): what may turn out wrong.

Status: built, first playtests going on. Numbers are starting values for them. What was settled while building is in
[As built](#as-built).

How the claims were checked: *code* is read from the engine, *exact* is calculated from its rules, *logs* are the 19 logs
of seeds 2-15, *model* is a Monte Carlo of melee exchanges with the same rules, and *prototype* was run in the real engine
from a copy outside the repository.

## Findings checked

### Wrong or misleading

| Belief | What is true | Source |
|---|---|---|
| Evasive stance is too strong (**true after all** with good equipment, see [Evasive stance](#evasive-stance)) | The base defence does the work. In the logs 81 % of attacks were evaded with the stance and 75 % without. It also makes fights longer: with starting equipment, one to one, it costs about 20 % **more** HP for each kill, and late in the game makes no difference. It is only good when not attacking: moving, healing, waiting, letting friends fight. Changing it takes no time, so it can be used for exactly those turns | Exact, logs, model |
| Enemies queue at one open door of the core because they are passive | They can't open the others. Creatures have no keys, and pathfinding treats a locked door as a wall. Iridans also use the roaming strategy, which reacts only to what is in the next sector or two | Code |
| Hacking is too strong because it always succeeds with the gloves | 50 % with skill 30 and 70 % with 50, as measured. What makes it strong is the flat security of 30 whatever the machine is worth. Only the hunters of the core approach have 60 | Exact, data |
| Components run out | Winners gained 13-30 of them, and up to 9 were left unused. Merging costs 1 and recycling the replaced item gives 1, so the best upgrades are free | Logs, data |
| Fast enemies are dangerous because they attack often | Speed affects only moving. Every attack takes the same time. For the same reason the speed penalty of aim stance costs nothing when standing still | Code |
| Drones are the problem | Being able to carry them is. Several strong allies in each new area remove the danger of landing | Reports, code |

### True

| Finding | Numbers | Source |
|---|---|---|
| The start is the hardest part and the end is soft | HP lost for each kill: 8.8 on the communications surface, 5.4 in the relay, 1.7 in the core. In the last quarter of the run 0.3-0.7 for the three latest wins of Opus | Logs |
| Good equipment snowballs | A wolf costs 7 HP at the start and 0.3 at the end, a tiger 14 and 1.2, a bear 82 and 5.6. The player gets 12-24 times stronger against the same enemy | Model |
| The mine decides wealth | 396 materials on average, when most other areas give 20-130 | Logs |
| Big hits are bypasses | An attacker weaker than the defence bypasses in about 5 % of hits, whatever the defence. When the attack is **above** the defence the chance grows fast | Exact |
| Missiles cost as much as healing | In eight won runs about 140 missiles and 145 heals, 30 materials each | Logs |
| Landings are a lottery | The rooms where stairs are placed are filled with creatures like any other | Data |
| Stairs are a free rest | Areas freeze and nobody follows | Code |

### Not noticed by anyone

- **Conditions are unused.** Burning, disorientation and immobilization exist and work, but no Iridan uses them. A hit
  "without any damage" still rolls them, so they are the ready answer to high armor.
- **They are also far stronger than they look.** Burning does its strength as damage every turn. Strength 20 against
  the starting resistance does about 47 HP in all. Strength 10 does about 20 and takes hold in 35 % of hits.
- **A hit can trigger things**, not only a death. A creature can react to being shot.
- **An enemy keeps its target** as long as it sees it. In the prototype a decoy put next to an attacked player was ignored.
  It should work only if it is there before the player is seen.
- **Something standing on a factory exit blocks it.** From the code, not tried.
- **Regeneration on equipment would break the game:** resting is free, so any health regeneration means full health
  after every fight. The same for materials.

### Limits of this

- Six wins of Opus and two of others are survivors. Averages of late areas are of players who were doing well.
- The model's conditions follow the engine: a new one acts a full extra turn before it starts to fade.
- The model has no approach, shooting from afar, corners or friends. It lands near the logs on the surface and in the core,
  but it is for comparing things, not for predicting a run.
- Logs before round 3 were played with a tool which did not show traps.

## Design

### Story

*The Drowned Archive.* The Nomad archive vessel *Patient Lantern* went through the ice of a small moon nine hundred
years ago, and lies in the sea below. It still answers when called. Lately the answers are about things which have not been
archived yet. The player is a diver sent down to find out who is answering.

The ship's own machines still keep it in order. Life of the sea has moved in. Both see the diver as one more thing which does
not belong. In the innermost room is the **Keeper**, which has kept the archive by adding to it whatever came by, crews of
earlier rescues included. It is not evil. It was told to lose nothing.

As with the Iridan scenario, this is separate from the campaign and decides nothing about it.

### Decisions

1. **Flatter growth.** From start to end the player gets 3-4 times stronger against the same enemy, not 12-24. The end can
   then be hard without enemies which kill a beginner in one hit.
2. **Wealth is capped.** Materials are at most 300 and start there. Pickups are 25 instead of 50, more of them, and their number
   in an area is guaranteed. Nobody arrives at the end with 500, and nobody is ruined by bad luck.
3. **No free upgrades.** Starting equipment can't be recycled and nothing is merged. Everything crafted costs 3 components.
   There are enough for about four upgrades out of twelve.
4. **Equipment is a trade.** Every piece gives up something the starting one has. See [Equipment](#equipment).
5. **Armor and defence are not enough alone.** Ushers disorient, polyps immobilize, spitters burn, and bailiffs attack above
   the defence of the player, so they bypass armor often. Those which do damage are weak, strength 10, for the reason above.
6. **Doorways are good, not perfect.** Water runs through the rooms. Swimmers cross it, walkers do not, and it can be shot
   over. A doorway by the water has two fronts.
7. **Hacking costs what the machine is worth.** Security from 25 to 70. Sea life can't be hacked at all.
8. **No allies in the pocket.** Captured machines stay in their area. The only carried helper is a decoy, used once.
9. **One way down.** All ways between main areas are one way, so there is no stair to rest behind. Only the optional area can be
   left and entered again.
10. **Fair landings.** Every arrival is an airlock: a small closed room without creatures. What happens after opening its
    door is up to the player.
11. **Smaller own blasts.** Explosions have a radius of 1 instead of 2. Dying to one's own missile was the most common
    mistake of both agents and people, and it stopped being a lesson.
12. **The end fights back.** The Keeper reacts to the first hit, changes when it dies, and its guards are behind doors they can
    open. When it is over, the fighting ends too.
13. **Shorter.** Five areas for a run, six with the optional one, against seven to nine. Aim is 2000-2800 actions. Two of the
    areas are alternatives, so two runs differ.
14. **No turret farming.** Destroyed sentries leave 25 materials in 35 % of cases, against 50 in 75 %.

### What stays

Rules of combat, medkit (30 materials for 30 HP), scanner, stances, speed and size of the player's starting numbers. A
player who knows the Iridan scenario should be at home in the first minute and wrong in the tenth.

## Areas

```
Ice station ──> Shaft ──┬──> Pump halls ──┬──> Stacks ──> Cradle
                        └──> Gardens ─────┘      ⇅
                                              Cold store
```

One branch is chosen, and the other is out of reach after that.

| Area | Size | Main content | Guaranteed |
|---|---|---|---|
| Ice station | Fixed, small | Station keeper who tells the task. Way down | |
| Shaft | 60x35, cave | Few of everything, small groups. Teaches water and the first burn | 3 canisters, 2 components, 1 equipment |
| Pump halls | 70x40, rooms | Machines. Hacking, sentries, components | 4 canisters, 4 components, 2 equipment |
| Gardens | 70x40, cave with water | Sea life. Swimmers, polyps, two matrons | 3 canisters, 3 ampoules, 2 components, 2 equipment |
| Stacks | 80x50, rooms | Both sides, fighting each other | 5 canisters, 3 components, 2 equipment |
| Cold store | 40x30, rooms | Optional. Well guarded storage | 5 canisters, 1 ampoule, 3 components, 2 equipment |
| Cradle | 60x35, fixed core | Guards and the Keeper | 2 canisters |

**The choice.** The signs at the bottom of the shaft tell which is which: "Pumps" and "Gardens".

- *Pump halls* have a pump control. Using it drains the Stacks (goal `archive/drained`): less water and sea life, but more of the
  machines are awake. It can be left unused.
- *Gardens* leave the Stacks flooded, always.

The Stacks are two areas chosen by a region variant, the same mechanism as at DiCe gate. The goal is set before the Stacks are
entered for the first time. A variant is locked when **any** area of its region is entered, so the Stacks need a region of their own.

**Clock.** The Stacks and the Cradle have one vent each, which brings a swimmer about every 60 turns without a limit. It can
be welded shut for 15 materials. Resting is still possible, but not free where it matters the most.

**Traps.** The plate which closes an area behind the player is used once, in the pump halls, and the walls which open once, in
the Stacks. Item traps of the Iridan scenario are not used: they punished picking things up, which is the fun part.

### The Cradle

1. Arrival in an airlock. The Keeper's voice greets the player by a number, not by name.
2. A ring of rooms around the core, with ordinary doors. The guards attack from the start (`AttackStrategy`), and as
   nothing is locked they come from more than one side.
3. **The Keeper, first form.** Can't move and does not attack, 120 HP. The first hit opens four closets around it: two
   bailiffs, a porter and an usher. It can be hit from a distance, but that opens them too.
4. **Second form.** When the first dies it gets up: 80 HP, attack 55, disorients, moves. Alone it costs about 17 HP on average for a
   player with upgrades, and 100 on a very bad day.
5. **The end.** When it dies the fighting stops, and what is left of the voice can be talked to. Two answers: *take the archive up*
   or *let it lie*. Both win. They differ only in the ending text.

## Creatures

Two new factions, `archive/machines` and `archive/sea`, hostile to each other and to the diver. The diver has a faction of its own,
`archive/diver`, as adding enemies to `nomad` would change existing content.

HP cost is the average for one kill one to one at the start and with four upgrades, from the model.

| Creature | Attack | Damage | Defence | Armor | HP | Special | Cost, start | Cost, late |
|---|---|---|---|---|---|---|---|---|
| Shoal | 30 | 30 | 40 | 5 | 14 | Swims. Groups of 3-5 | 0.9 | 0.2 |
| Eel | 35 | 38 | 45 | 18 | 28 | Swims, disorients 12, speed 140 | 8 | 2 |
| Spitter | 32, ranged | 24 | 35 | 18 | 28 | Burns 10, range 5 | 3 | 1 |
| Polyp | 40, ranged | 20 | 10 | 28 | 40 | Does not move, immobilizes 20, range 4 | 0.5 | 0.2 |
| Matron | 45 | 40 | 30 | 25 | 55 | Leader, burns 10. Its death disorients the group | 24 | 7 |
| Lamplighter | 28, ranged | 32 | 48 | 28 | 28 | Scout, speed 130, security 25 | 5 | 1 |
| Porter | 28 | 44 | 25 | 42 | 38 | Speed 80, security 40 | 11 | 3 |
| Sentry | 50, ranged | 32 | 25 | 35 | 40 | Turret, range 7, security 35 | 7 | 2 |
| Usher | 45, ranged | 30 | 40 | 30 | 32 | Disorients 22, range 5, security 50 | 22 | 3 |
| Bailiff | 55 | 34 | 36 | 30 | 32 | Attack above defence, security 70 | 12 | 2 |

- **Together they are worse than alone.** A polyp costs nothing by itself, but holds the player still, with half of the defence, for
  everybody else. An usher does the same with a bailiff. The order of killing is the skill which is asked for.
- **Who appears first.** No ushers or bailiffs in the shaft.
- **Resistance:** sea life 45-60 against burning and immobilization, but shoals 10. Machines 25-45.
- **Hacking works** with skill 30 / 50 on a lamplighter 58 / 75 %, sentry 43 / 65 %, porter 38 / 60 %, usher 30 / 50 %, bailiff 21 / 36 %.

### Expected cost of areas

Average of meeting everybody one at a time and two at a time.

| Area | Enemies | HP | For each kill |
|---|---|---|---|
| Shaft | 14 | 79 | 5.7 |
| Pump halls | 23 | 147 | 6.4 |
| Gardens | 29 | 124 | 4.3 |
| Stacks, drained | 26 | 151 | 5.8 |
| Stacks, flooded | 32 | 147 | 4.6 |
| Cold store | 10 | 73 | 7.3 |
| Cradle | 25 | 108 | 4.3 |

The cost for each kill stays about the same through the game. In the Iridan scenario it falls to a fifth.

## Equipment

The diver starts with the numbers of the envoy (defence 50, armor 30, resistance 30, attack 60, damage 40) but with
own items: diving suit, helmet, gloves, boots, deflector, bolt cutter, arc pistol and a charge thrower. In the pack: medkit,
scanner, 1 ampoule and 1 decoy.

| Item | Slot | Gives | Compared with the starting one |
|---|---|---|---|
| Pressure hull | Body | Defence 5, armor 20, resistance 10, speed -10 | +10 armor, -5 defence |
| Insulated suit | Body | Defence 10, armor 8, resistance 30 | +20 resistance, -2 armor |
| Cell harness | Body | Defence 5, armor 5, resistance 5, energy +40, regeneration +4 | Energy for protection |
| Blast hood | Head | Defence 5, armor 15, resistance 15 | +5 armor, -5 defence |
| Sounding helm | Head | Defence 8, armor 8, resistance 10, sensors +30, ranged attack +8 | Resists disorientation |
| Ram gauntlets | Hands | Defence 3, armor 8, resistance 5, melee attack +12, damage +10 | No help for shooting |
| Splice gloves | Hands | Defence 5, armor 3, resistance 5, hacking +20 | -10 to both attacks |
| Fins | Feet | Defence 10, armor 3, resistance 3, speed +50 | +5 defence, -2 armor |
| Magnet boots | Feet | Armor 10, resistance 15 | +5 armor, -5 defence, no speed |
| Bulkhead plate | Shield | Defence 10, armor 12, speed -10 | +12 armor, -10 defence |
| Mirror deflector | Shield | Defence 28, speed -5 | +8 defence |

| Weapon | Attack | Damage | Uses | Good for |
|---|---|---|---|---|
| Bolt cutter, start | 50 | 40 | | |
| Arc pistol, start | 50 | 40 | 20 energy | |
| Charge thrower, start | 100 | 60 | 25 materials, range 8, radius 1 | Groups, porters |
| Ice saw | 45 | 60 | 15 energy | Armor |
| Long pike | 65 | 42 | | Defence |
| Coil rifle | 70 | 45 | 28 energy | Everything, 3 shots with full energy |
| Harpoon gun | 55 | 38 | 1 material | Immobilizes 25: runs from bailiffs |

Found equipment can be recycled for 1 component. Recipes, 3 components each: all of the tables except starting ones, the
sounding helm, the mirror deflector and the coil rifle, which can only be found. Ampoules and decoys can't be crafted.

Used once:

- **Ampoule:** heals 40, without energy or materials. For the turn when the medkit is too slow or energy has run out.
- **Decoy buoy:** a target of 40 HP which enemies go for, when placed before they have seen the player.

**No set wins.** Cost of one of each dangerous enemy, two at a time, in the model:

| Set | HP |
|---|---|
| Starting equipment | 309 |
| All armor, starting weapon | 225 |
| All armor, ice saw | 146 |
| All defence, long pike | 195 |
| Insulated, long pike | 210 |
| Pressure hull and coil rifle | 134 |
| Mirror deflector and ice saw | 126 |
| Four mixed upgrades, weapon included | 88 |

Mixing is the best, one upgrade of a weapon matters more than one of armor, and all armor is not safe. That is on purpose.

## Budget

| | HP and materials |
|---|---|
| Cost of the route: shaft, a branch, stacks, cradle | 460-485 |
| Charges, about five | 120 |
| **Needed** | **580-605** |
| Start: 100 HP and 300 materials | 400 |
| Canisters, 13-14 of 25 | 325-350 |
| Ampoules, 1-4 of 40 | 40-160 |
| **Available** | **about 790-890** |

- Margin is about 1.5 through the gardens and 1.3 through the pump halls, which give more components instead. In the Iridan scenario the runs of Opus used 200-580 HP while having 600 at the start and 500-990 more.
- The cap wastes a part: canisters found with full materials are left behind, as in an area which can't be returned to.
- The cold store costs 73 and gives 165 and three components. It pays for those who are not already weak.
- **Expected results** with a briefing without knowledge of the scenario: Opus wins about one in three first tries, Sonnet and Haiku
  seldom. For people the same as the [difficulty levels](playtesting.md#difficulty-levels): a lot of attempts for someone familiar
  with roguelikes, a few for an expert.

What to change if it is off, in this order, one at a time:

1. Number of canisters (25 materials each).
2. Number of enemies in the area where players die.
3. Attack of bailiffs and strength of the conditions of ushers.
4. Only then equipment.

## Building

### Checked in the prototype

| Mechanism | Result |
|---|---|
| Own world, character with 300 materials, fixed areas | Works |
| One-way conduit | Works |
| Swimmer crosses water, attacks from it and disorients | Works. It does not travel over water when nobody is in sight |
| Item which heals once and is gone | Works |
| Decoy | Is placed on a free tile next to the player. Ignored by an enemy which had a target already |
| First hit opens walls | Works, also when that hit kills |
| Second form after death | Works |
| Guards with `AttackStrategy` | All come at once. Six wolves took 21-77 HP from a player with starting equipment in about five turns, so only four in the closets |
| Someone to talk to after the last form dies | Appears. **Could not be reached:** the guards kept attacking and stood in the way |

### Changes to code

1. **A power which sets the disposition between two named factions**, `FactionsDispositionPower`. The existing one uses the factions of the one using it and the
   target, which are the same when a creature dies. Needed for ending the fight when the Keeper dies. The effect behind it exists. A
   new class and its JSON format, nothing existing changes.
2. **`tools/play.js` draws impassable terrain with its own character.** Now everything is `.`, and players of the tool would not see
   water. The UI already shows it. New terrain `archive/water`, `~`.
3. **`scenarios.js`:** a new line. Id of the world `archive`, name *The Drowned Archive*.

### Data

- All ids start with `archive/`: world, region, sites, areas, templates, themes, catalogues, factions, creatures, items, walls,
  terrains, widgets, recipes, communications and goals. Nothing existing is edited. Shared as they are: medkit, scanner, ordinary
  doors, walls and floors.
- Texts are flagged `ai` with `node tools/texts.js ai`.
- Guaranteed content uses fixed counts in the features of the area, not chances of rooms. Those which matter the most
  are in required templates.
- A script for making the data is fine, but only the data is committed.

### As built

- **Composition is fixed, layout is not.** Each area has a fixed set of rooms and lakes with fixed contents, and the seed decides
  where they are, how they are turned and where in them things lie. The kinds of equipment are random.
- **Storage doors** in the pump halls, the stacks and the cold store are locked bulkheads with security 30, and nothing happens on a
  failed hack. There is no key for them.
- **The trap of the pump halls** is in the room of the pump control. A plate behind its door brings a bulkhead down, in a passage
  one tile wide. At first there was open floor on both sides of it, and the author walked around it. It is
  opened by a button in the same room, by using the control or by hacking, so nobody is stuck there.
- **Ambush of the stacks:** two porters, an usher and a bailiff when drained, and a lamplighter instead of one porter when flooded.
- **Cradle:** a chamber with a ring of six rooms around it, inside the area. None of its doors is locked. Sea life attacks from the start too, so that what comes from the vent finds the player.
- **The second form** also attacks from 4 tiles away with the same numbers.
- **The greeting** in the last airlock comes from a hidden speaker in the floor in front of the door, as nobody can be there.
- **Decoys work** when placed before anyone has seen the player: a porter went for one first and destroyed it in a few turns.
- **Allies after the end:** everybody becomes neutral, also the two factions to each other. The tool calls them friendly.
- **One way** means that nothing at the arrival can be used to go back.

### Tests

`ArchiveSpec`, takes about 75 seconds. The last point is checked with a script against git, not in the spec.

- Every area is generated with 50 seeds without failing.
- Everything is reachable from the arrival, counting locked doors as open and water as blocked. Water may cut an area in two, which
  is the most likely mistake.
- Guaranteed numbers of canisters, components and equipment are met and can be reached.
- No creature is in an airlock, nor sees into it while its door is closed.
- Draining changes the Stacks.
- Saving and loading in every area.
- Existing data is the same as before, compared by id.

### Order

1. Code changes, world, ice station and shaft, with the tests. Played through once with the tool.
2. Pump halls, gardens and both versions of the stacks.
3. Cradle and ending, then the cold store.
4. Texts, checked in the browser.
5. First playtest.

## Playtesting

- **Own briefing**, `playtests/briefing-archive.md`: rules of a playtest, how to use the tool and the goal. Nothing learned from the
  Iridan scenario, as part of it is wrong here (see [Findings checked](#findings-checked)) and the rest would make the result mean something
  else. Players must not read this document.
- **First round:** Opus on three seeds, one after another, briefing not updated between them. The aim is to see if it can be won and
  where it hurts, not to compare models.
- **Then as before:** the briefing is updated after each run, and Sonnet and Haiku join when Opus has won at least once.
- **The author plays blind** at any point after the first round. What they say is worth more than any of the numbers.
- **Measure for each area:** HP lost, kills, materials picked up and used, components used and on what, actions, cause of death.
  Compare with the tables of this document.

Signs that something is wrong:

| Sign | Means |
|---|---|
| HP for each kill falls below 2 in the Cradle | Growth is still too fast |
| Most deaths in the shaft | Start is too hard, as in the Iridan scenario |
| Everybody wears the same | One item is too good |
| Nobody uses the pump control or goes to the cold store | The choice is not understood or not worth it |
| Players end with materials unused | Too much of them, or they do not know that they are about to die |
| Actions over 3500 | Too long, or resting is too useful |

## Results

Data for balancing, not for players: nothing here goes to a briefing.

### The author, blind

Seed 942965702, 2026-12-28, version `0fcacf0`, about 44 minutes after leaving the station. Route: shaft, pump halls (drained), stacks,
cradle. Died there at action 1724, killed by an usher, 15 materials left. Saw the Keeper but did not attack it. The log is in
`user/play/browser`.

| Area | Actions | HP lost | Planned | Kills seen | HP for each kill | Heals | Lowest HP | Materials on leaving |
|---|---|---|---|---|---|---|---|---|
| Shaft | 342 | 6 | 79 | 9 | 0.7 | 1 | 94 | 300 |
| Pump halls | 557 | 76 | 147 | 14 | 5.4 | 3 | 66 | 300 |
| Stacks, drained | 605 | 250 | 151 | 17 | 15 | 7 + ampoule | 7 | 214 |
| Cradle | 209 | 214+ | 108 | 17 | 13 | 5 | 4, then died | 15 |

HP lost is the net change of each turn, so a hit during a heal is hidden: in all about 576 instead of 546. Kills are from
messages.

**Where the HP went**

| Enemy | Hits, with damage | HP | Killed | HP for each kill | Planned, start and late |
|---|---|---|---|---|---|
| Usher | 31, 13 | about 200, 30 more during heals | 8 | 25+ | 22, 3 |
| Sentry | 20, 8 | 135 | 8 | 17 | 7, 2 |
| Bailiff | 3, 3 | 85 | 7 | 12 | 12, 2 |
| Eel | 4, 3 | about 41 | 4 | 10 | 8, 2 |
| Lamplighter | 17, 6 | 38 | 11 | 3 | 5, 1 |
| Porter | 3, 1 | 34 | 13 | 3 | 11, 3 |

**What it says**

- **The total fits, the shape does not.** 546 HP against the planned 485 for the route, but it goes 0.7, 5, 15, 13 for each kill when the plan
  was flat. In the Iridan scenario it falls. The shaft and the pump halls taught nothing about what kills later.
- **Ushers decide the end.** 40 % of all HP lost, and the killer. Upgrades did not make them cheaper as planned.
- **Disorientation is the multiplier, not damage.** It halves defence. With the equipment at the end, calculated from the rules:

  | Defence / armor | HP for each attack of an usher | Bailiff | Sentry |
  |---|---|---|---|
  | 50 / 30, start | 2.1 | 4.5 | 3.0 |
  | 40 / 45, blast hood, bulkhead plate, fins | 1.0 | 3.2 | 1.9 |
  | The same, disoriented | 7.6 | 11.6 | 9.5 |
  | The same, evasive stance | 0.3 | 1.5 | 0.7 |

  It takes hold also from a hit without damage, and in the cradle 16 messages of it came from 21 hits of ushers. The model fought
  one or two enemies at a time and undervalued this.
- **Armor bypass was 76 % of the damage**, 440 of 576. By design armor alone is not safe, but trading defence for armor also makes
  nearly all remaining damage bypasses: rare and big, not small and steady. Largest hits were 44, 37 and 34. A player sees
  many "without any damage" and then loses a third of the health.
- **The first bailiff was bad luck.** 85 HP in three hits. The chance for that much in three attacks is about 1 in 4000. Do not
  balance by it.
- **Materials went to healing:** 16 heals, 480 materials. Three charges, 75. 22 for the harpoon and 5 for the scanner. Of the 325
  in 13 canisters, 28 were wasted by the cap.
- **The cradle was entered with 214 materials and 100 HP**, near what the budget assumes, and the materials were down to 90 after 70 actions. The
  end was not lost by arriving poor. It was lost by what the ushers took there.
- **Both ran out** in the last fight: 15 materials and 7-27 energy, when a heal needs 30 of each. The last 61 actions were played without a
  possibility to heal. The arc pistol and the medkit share the energy.
- **Components:** 13 gained, 12 used, on pike, harpoon, plate and fins. Together with the found hood five upgrades, as planned.
- **Vents** brought one eel in each area. Neither was welded shut. The first one at the cradle came in the middle of the worst fight.
- **Cold store** was not visited.
- **The harpoon worked** when used: bailiffs in the cradle did no damage at all, four were killed.

**What the author said**

| Note | Reading |
|---|---|
| Choosing between equipment felt interesting | Trades work. Keep |
| Not sure what being disoriented does. First guess was random movement | The effect which matters the most is not explained where it is seen. The message could say it, as a fix of the UI and not of balance |
| Never found a right moment for the decoy | Its description tells that it must be placed before being seen, so the problem is recognizing the moment, or the fear of wasting the only one |
| Thought of closing the vent, then forgot | The pressure is too weak to be remembered, or welding is not suggested when something comes up |
| Forgot the harpoon against the first bailiff | Conditions are not yet a habit at that point |
| Lost a lot at the stacks | As measured |
| Wondered what not draining would have done | The choice is noticed, its result is not. Fine for a second game |
| Starting items can't be recycled, asked if on purpose | Not told anywhere |

**Ideas, not decided.** One game is a hint, and nothing is changed before there are more:

1. Explain disorientation and closing of vents in texts first. It costs no balance.
2. One usher alone earlier, in the open, so that it is learned before it comes with others. There are two in the pump halls and the author
   met them without losing HP.
3. If others die to ushers too: strength of the disorientation from 22 down, or a few turns of immunity after it ends. Not fewer canisters or
   enemies, which would not change what kills.
4. The shaft may be a little too easy for this player, but beginners have not been seen there. Leave it.

### Opus, the same seed

One agent, 566 calls, version `0fcacf0` with the bulkhead of the pump halls fixed. Route: shaft, gardens, stacks (flooded), cold store, cradle. Died at
action 2771 to a sentry while fleeing the second form, 20 materials left. Log and reports are in `user/play/archive-1-opus`.

**Not a clean run.** The agent got the author's notes of their game as background, and says that they affected its choice of the
gardens and how much it gathered before the cradle. It also sent two calls in one message three times. Next runs should be started from a
session where the game has not been discussed.

Counted from the log, net change of each command:

| Area | Actions | HP lost | Planned | Kills seen | HP for each kill | Heals | Ampoules | Lowest HP | Materials on leaving |
|---|---|---|---|---|---|---|---|---|---|
| Shaft | 428 | 59 | 79 | 8 | 7.4 | 2 | | 41 | 289 |
| Gardens | 476 | 117 | 124 | 29 | 4.0 | 4 | | 43 | 136 |
| Stacks, flooded | 727 | 84 | 147 | 33 | 2.5 | 2 | | 33 | 39 |
| Cold store | 356 | 10 | 73 | 8 | 1.3 | | 1 | 66 | 39 |
| Cradle | 731 | 253 | 108 | 27 | 9.4 | 1 | 4 | died | 20 |

- **Both died in the cradle, where both lost about twice what was planned.** That is the clearest finding so far. The areas before it
  differ: the stacks cost the author 250 and Opus 84, but on different routes, so it says nothing of the route yet.
- **Opus arrived poor, the author did not:** 39 materials against 214. Opus got further, to the second form with 59 HP. Ampoules
  replaced heals there.
- **Ushers were not its problem,** at least 60 HP for 9 killed against 230 for 8. It shot them from a distance and through doors, so
  how they are fought matters. This speaks against weakening them yet.
- **The first form is too passive.** After its guards were dead it was shot from 7 tiles in ten shots, with rests in between, without any answer.
  The plan accepted this. In play it is a pause before the real fight.
- **The second form hits hard:** 49 HP in one hit bypassing armor, then 7. From 59 HP that is nearly death from one mistake.
- **Coil rifle and resting:** energy comes back for free, so nothing limits the rifle when nobody is hunting. Its shortage of
  shots is not a real cost.
- **Harpoon gun** may be too good for 1 material. Opus says that it carried the run, and bailiffs did little to either player when it was used.
- **Splice gloves** were called a waste: all 7 hacks with them failed. That is partly luck.
- **Nobody has used** the decoy or closed a vent. Opus tried a vent with 1 material and was refused. Opus did not use stances
  either, nor try to talk to the Keeper, though the goal says to talk.
- **Length** was 2771 actions with the cold store, inside the planned 2000-2800.

### The author, second game, won

Seed 329590095, 2026-12-28, about 49 minutes. Route: shaft, gardens, stacks (flooded), cold store, cradle. Won at action 2999 with 100 HP,
260 materials and five ampoules unused. No longer blind, except for the gardens, the flooded stacks, the cold store and the ending.

| Area | Actions | HP lost | Planned | Kills seen | HP for each kill | Heals | Lowest HP | Materials on leaving |
|---|---|---|---|---|---|---|---|---|
| Shaft | 283 | 0 | 79 | 7 | 0 | 0 | 100 | 300 |
| Gardens | 609 | 15 | 124 | 29 | 0.5 | 1 | 85 | 300 |
| Stacks, flooded | 1003 | 128 | 147 | 44 | 2.9 | 4 | 34 | 285 |
| Cold store | 416 | 47 | 73 | 10 | 4.7 | 3 | 65 | 300 |
| Cradle | 636 | 54 | 108 | 26 | 2.1 | 2 | 46 | 260 |

Equipment at the end: cell harness, sounding helm, fins, bulkhead plate and coil rifle. Long pike and harpoon gun in the other set.

- **Coil rifle and cell harness are the likely winners.** The rifle was found in the gardens. The harness gives 140 energy and nearly twice the
  regeneration, about 9 for each action against 5, and a shot costs 28. The table of sets above never tried them together.
- **The harpoon gun covers the only weakness of the rifle.** When energy ran out, the author took a few steps back, changed the weapon set
  and went on with materials, while energy came back and enemies were held still. 20 shots, 16 hits, 9 of which immobilized, for 20 materials in
  the whole game. Changing the set takes a turn, which the steps back pay for. So the 28 energy of the rifle is not a limit, and the two should be balanced
  together: making the rifle cost more would only move shots to the harpoon.
- **Kiting:** 257 shots against 26 melee attacks, two thirds of the shots from 4 tiles or more. 81 % of shots hit, against 60 % in the first game.
  The author says that enemies are melee oriented, and that speed with some armor was very effective.
- **Same thing in all three games:** ranged attacks from afar with free energy have no counter. Opus also did best with the rifle.
  Only sentries and ushers answer from a distance, and those did 167 of the 244 HP lost.
- **The last fight cost nothing.** The Keeper was hit, the guards were shot from the doors one by one, the first form was shot from outside,
  and the second form died to three hits of four shots. It cost Opus 56 HP in two hits, so its danger depends on not getting its turn.
- **Supplies were never needed.** Five ampoules and 260 materials left are 460 HP of healing. The author notes that the gardens gave lots of
  ampoules. The sign "materials unused at the end" of the plan was met, but by a player who was winning.
- **HP for each kill in the cradle was 2.1,** against 13 and 9 in the lost games. The limit for "growth is too fast" was 2.
- **Vents** were welded shut in both areas. The author says it could have been checked earlier. The one of the stacks was open
  for most of the visit: 15 eels and 11 shoals were killed there.
- **The decoy worked** as planned once: a sentry shot it four times before it was destroyed.
- **The Keeper was talked to** before attacking, as the goal tells, and "does not respond". Both the goal and the story ask for
  talking, so an answer would be worth writing.
- **Hacking** was used only for doors. The author forgot to look which enemies are machines, and thinks that hacking gloves would have cost
  nothing, as there was no melee.
- **What draining does was not understood** after seeing both versions, only guessed right. The control should tell more.

### Opus, second game

Seed 16, version `0151e9b`, one agent in a session of its own, 318 calls. Route: shaft, pump halls (drained), stacks. Died there at action 1302 to an
usher, 18 materials left. Log and report are in `user/play/archive-2-opus`.

Nearly blind: titles of the latest commits were visible to it, one of them about the trap of the pump halls. It says that it thought of that when
choosing the branch. It did not see the author's notes.

| Area | Actions | HP lost | Planned | Kills seen | HP for each kill | Heals | Charges | Materials on leaving |
|---|---|---|---|---|---|---|---|---|
| Shaft | 420 | 21 | 79 | 12 | 1.8 | 1 | 4 | 244 |
| Pump halls | 664 | 138 | 147 | 23 | 6.0 | 4 | 6 | 99 |
| Stacks, drained | 211 | 133+ | 151 | 12 | 11 | 1 + ampoule | 2 | 18 |

- **Charges made it poor:** 12 of them, 300 materials, against 180 for heals. It cleared all of the pump halls and left with 99.
- **An usher killed again.** 117 HP or more of 292 were lost to ushers, all of it by bypassing armor: 8 hits did nothing, 7 did 9-30. It wore 52
  armor and 35 defence, pressure hull and bulkhead plate, which is what the design says is not safe alone.
- **No upgrade of a ranged weapon,** neither coil rifle nor harpoon gun. It had components for the harpoon but chose armor.
- **It had a way out:** the hatch was 3-4 tiles away with 43 HP and 48 materials.
- **Line of fire is not the same both ways.** Both agents reported it as a bug. It is a feature, see below.

**Line of fire is a feature,** decided by the author: the one nearest to a corner has the advantage, so it is possible to shoot from the safety of a
corner. Do not make it symmetric. The engine draws the line from the shooter, and lines each way differ for 56 of 216 positions within
7 tiles (26 %). An example with a target 4 tiles away and 2 to the side:

- Wall straight beside the shooter, towards the target: the shooter can shoot and the target can't answer. This is the corner to use.
- Wall diagonally beside, with the straight tile open: the other way around. This is where Opus stood when it complained.

No agent found this out. It could be told to players, as it looks like a bug.

### The author, third game, won

Seed 382168276, version `0151e9b`, about 40 minutes. Route: shaft, pump halls (drained), stacks, cold store, cradle. Won at action 2469 with 72 HP
and 205 materials. Knew the scenario from two games.

| Area | Actions | HP lost | Planned | Kills seen | HP for each kill | Heals | Lowest HP | Materials on leaving |
|---|---|---|---|---|---|---|---|---|
| Shaft | 303 | 0 | 79 | 11 | 0 | 0 | 100 | 300 |
| Pump halls | 620 | 24 | 147 | 12 | 2.0 | 1 | 76 | 300 |
| Stacks, drained | 657 | 48 | 151 | 19 | 2.5 | 1 | 55 | 280 |
| Cold store | 340 | 40 | 73 | 9 | 4.4 | 2 | 42 | 300 |
| Cradle | 468 | 98 | 108 | 26 | 3.8 | 1 + ampoule | 32 | 205 |

Kills include those of captured machines. HP lost is the net change of each turn.

Equipment at the end: pressure hull, blast hood, fins, mirror deflector, long pike, and ram gauntlets or splice gloves by need. The arc pistol was the
starting one: no coil rifle and no harpoon gun.

- **Defence and armor together work.** The author focused on both and kept evasive stance on from the stacks to the end. 70 % of attacks were evaded,
  against about 50 % in the first game and 57 % in the second. The first game and Opus 2 gave up defence for armor, and died to
  bypassing hits. The mirror deflector is what makes both possible.
- **Changing gloves** between ram gauntlets and splice gloves, eleven times. Both kinds are full strength when needed, for one turn. The trade
  between them is smaller than planned, and the author found it by themself. Fun, not a problem.
- **Hacking became a weapon:** 19 machines captured with 40 tries.

  | | Porter | Sentry | Lamplighter | Bailiff | Usher |
  |---|---|---|---|---|---|
  | Splice gloves | 7 of 9 | 3 of 3 | 2 of 2 | 3 of 10 | 1 of 9 |
  | Without | 2 of 5 | | 1 of 1 | | 0 of 1 |

  Turns with a hacking try cost 93 HP, nearly half of all. Trying on ushers and bailiffs next to other enemies is what hurt. Security by the worth of the
  machine works.
- **Hacking in a swarm nearly lost the game.** In the cradle the author went from 100 to 32 HP in about 20 actions while several enemies attacked. Three
  tries on an usher failed, then four in a row on a bailiff and a porter, and running away was the only choice left. A failed try costs a turn for everybody around, so its
  price grows with the number of enemies. A success takes a second turn to capture the machine, and three of those captured there were destroyed
  within a few turns. The author calls it risky with multiple enemies. This is a good limit for hacking and
  should stay: it is for lone machines, or for those met at a doorway.
- **Allies fought the last fight too.** They shot the Keeper, and the second form spent its attacks on them. Its four hits on the player did no damage.
- **Another way to win than kiting:** melee and allies instead of ranged attacks, and as safe. That is the best news of these games.
- **The first form** had its guards released by an ally before the player was ready, and it cost nothing.

### Opus, third game, won

Seed 17, version `e65f2b4`, one agent in a session of its own, 513 calls. Route: shaft, gardens, stacks (flooded), cold store, cradle. Won at action 2751
with 71 HP, 5 materials and three ampoules. Log and report are in `user/play/archive-3-opus`.

It did not see the author's notes. Titles of commits and of memory notes were visible, among them the one about the trap of the pump halls. It says
that they did not affect the choice of the branch. It sent two calls in one message twice, at the start.

| Area | Actions | HP lost | Planned | Kills seen | HP for each kill | Heals | Ampoules | Lowest HP | Materials on leaving |
|---|---|---|---|---|---|---|---|---|---|
| Shaft | 398 | 0 | 79 | 9 | 0 | 0 | | 100 | 299 |
| Gardens | 541 | 43 | 124 | 29 | 1.5 | 2 | | 59 | 178 |
| Stacks, flooded | 878 | 30 | 147 | 34 | 0.9 | 1 | | 70 | 94 |
| Cold store | 461 | 103 | 73 | 10 | 10 | 2 | 1 | 17 | 103 |
| Cradle | 435 | 66 | 108 | 21 | 3.1 | 0 | 1 | 31 | 5 |

Equipment at the end: pressure hull, blast hood, fins, mirror deflector, coil rifle with the harpoon gun as its backup.

- **The first win on a first try.** Opus has now won one of three, which is what the plan expected of it.
- **83 of the 242 HP lost were its own charge.** It was fired at a bailiff three tiles away, which moved next to it before the explosion: from 100 to
  17 HP. A radius of 1 did not remove this mistake, it only made it rarer. Charges at fast enemies nearby are the danger.
- **Harpoon gun first again,** crafted at action 511. It fired most of the shots after that and held enemies in corridors, for about 135 materials in all.
  Opus calls it too strong: nearly the damage of the pistol, better attack, no energy.
- **Poor and still won:** it came to the cradle with 103 materials and ended with 5. Doors, corridors and good armor and defence made up for it.
- **The second form was a real fight:** from 73 to 31 HP in three turns, then an ampoule. The first form was killed from outside
  its room without an answer, for the third time.
- **The cold store** gave 7 canisters and cost 103 HP, 83 of them by its own charge.

### The author, fourth game, an experiment

Seed -1416915019, version `415013d`, about 35 minutes. Route: shaft, gardens, stacks (flooded), cold store, cradle. Died at action 2284 to the second form of
the Keeper, 87 materials left, all five ampoules used. The question was if the scenario can be won without fins. The author says that it is possible but
much harder.

| Area | Actions | HP lost | Planned | Kills seen | HP for each kill | Heals | Ampoules | Lowest HP | Materials on leaving |
|---|---|---|---|---|---|---|---|---|---|
| Shaft | 259 | 9 | 79 | 8 | 1.1 | 1 | | 91 | 295 |
| Gardens | 483 | 66 | 124 | 29 | 2.3 | 2 | | 34 | 300 |
| Stacks, flooded | 780 | 164 | 147 | 42 | 3.9 | 5 | | 25 | 260 |
| Cold store | 329 | 58 | 73 | 10 | 5.8 | 3 | | 52 | 300 |
| Cradle | 369 | 479 | 108 | 24 | 20 | 7 | 5 | 1, then died | 87 |

HP lost includes here what was hidden behind heals and ampoules, 100 HP in the cradle. The tables of the other games do not.

Equipment at the end: pressure hull, blast hood, starting gloves, magnet boots, mirror deflector, ice saw and harpoon gun.

| | Defence | Armor | Speed |
|---|---|---|---|
| This game | 43 | 50 | 85 |
| The same with fins | 53 | 43 | 135 |
| Third game, won | 51 | 46 | 135 |

- **Fins are too good a trade.** They were meant to be speed for armor. But they also have the best defence of all boots, 10 more than magnet boots, for 7 less
  armor. The author wanted the most defence and armor, and lost defence with it. Being slow should pay more than it does.
- **The swarm of the cradle cost 379 HP in about 60 actions,** standing in the open with up to four enemies around: five ampoules and four heals, down
  to 1 HP. The harpoon and patience got out of it. The author calls it a strategic error, and the recovery a miracle.
- **Slow means that a bad place can't be left.** In the third game the author ran from the same situation with 32 HP. Here there was no such choice. Speed is
  the way to repair mistakes, more than a way to fight.
- **The Keeper: 100 HP in three turns,** four hits of four, all bypassing armor. It got up next to the player, whose evasive stance was
  off, and the first hit disoriented.

  | Calculated for one attack of the second form | HP |
  |---|---|
  | Defence 43 | 2.8 |
  | With evasive stance | 1.4 |
  | Disoriented | 12.4 |

  That much from four attacks, disoriented after the first, happens about once in 40. So it was bad luck, but of the kind which disorientation makes common.
  One step at this speed while disoriented let it attack twice. The author names moving as the mistake.
- **The same enemy did 0 HP in the third game** to nearly the same armor, with evasive stance on and allies around. It did 49 and 7 to Opus 1
  and 42 to Opus 3. The second form is the swingiest thing of the scenario.
- **The harpoon gun did not carry this game,** though it was the only ranged weapon: 63 shots in the cradle. It is strong with distance and speed.
- **The ice saw** was tried for the first time by anyone.

### The author, fifth game, won with two weapons

Seed -1106194464, version `724a8ad`, about 28 minutes, the shortest of all. Route: shaft, gardens, stacks (flooded), cold store, cradle. Won at action 2280
with 96 HP, 210 materials and five ampoules unused. The last game of the author for now.

| Area | Actions | HP lost | Planned | Kills seen | HP for each kill | Heals | Lowest HP | Materials on leaving |
|---|---|---|---|---|---|---|---|---|
| Shaft | 349 | 0 | 79 | 7 | 0 | 0 | 100 | 300 |
| Gardens | 465 | 60 | 124 | 29 | 2.1 | 2 | 62 | 295 |
| Stacks, flooded | 692 | 68 | 147 | 31 | 2.2 | 3 | 52 | 300 |
| Cold store | 273 | 75 | 73 | 10 | 7.5 | 2 | 47 | 295 |
| Cradle | 490 | 154 | 108 | 24 | 6.4 | 5 | 36 | 210 |

Equipment at the end: diving suit, blast hood, ram gauntlets, fins, long pike with the ice saw in the other hand. For sentries another set with the bulkhead plate, and
splice gloves.

- **One hit, one kill.** 65 hits with the saw in the other hand killed 58 times, 89 %. The other hand adds half of its attack and damage: pike, saw and gauntlets make
  82 damage, against 52 with the pike and a shield. The price is defence 28 and armor 36, the weakest protection of all wins, and 7 energy for an attack.
- **It takes patience.** The author waited for enemies to come next to them, 116 turns of waiting. This is what the design asks for: a strong attack with a
  condition. HP lost was 357, the most of the wins.
- **Sentries can't be lured,** so they were walked up to with the shield on and hacked: 5 tries, 5 captured. Sentries did 128 of the 357 HP lost, about a third. A captured sentry then
  shot the first form of the Keeper to death, and took the first attack of the second, which died to two hits.
- **The first game was an attempt at the same build** and was lost with 546 HP. Knowledge of the scenario made the difference, as the author also says.
- **Evasive stance was turned on at action 73 and never off.** With such an attack the 20 % less is hardly a price. A minimum of turns would have changed
  nothing in this game.

### After eight games

| | Author 1 | Opus 1 | Author 2 | Opus 2 | Author 3 | Opus 3 | Author 4 | Author 5 |
|---|---|---|---|---|---|---|---|---|
| Result | Died, cradle | Died, cradle | Won | Died, stacks | Won | Won | Died, cradle | Won |
| Branch | Pump halls | Gardens | Gardens | Pump halls | Pump halls | Gardens | Gardens | Gardens |
| Main way to fight | Mixed | Shooting | Shooting | Shooting, charges | Hacking, melee | Shooting | Slow and armored | Two weapons |
| HP lost | 546 | 523 | 244 | 292+ | 210 | 242 | 776 | 357 |
| Kills seen | 57 | 105 | 116 | 47 | 77 | 103 | 113 | 101 |
| Arrived in stacks with | 300 materials | 136 | 300 | 99 | 300 | 178 | 300 | 295 |
| Arrived in cradle with | 214 materials | 39, 4 ampoules | 300, 5 ampoules | | 300, 1 ampoule | 103, 4 ampoules | 300, 5 ampoules | 300, 5 ampoules |
| Heals, charges | 16, 3 | 9, 11 | 10, 2 | 7, 12 | 5, 4 | 5, 17 | 18, 0 | 12, 0 |
| Coil rifle | No | Yes | Yes | No | No | Yes | No | No |
| Harpoon gun | Yes | Yes | Yes | No | No | Yes | Yes | No |
| Mirror deflector | No | No | No | No | Yes | Yes | Yes | No |
| Fins | Yes | Yes | Yes | No | Yes | Yes | No | Yes |

- **Difficulty is right:** four wins of eight. The author lost the first try and won three of the four after it. Do not change it in general.
- **Three clearly different builds have won:** shooting from afar, hacking with defence, and two weapons. The goal "no set wins" is met.
- **All four wins had fins,** and both games without them were lost. Two of the games with them were lost too, so fins are not enough alone. This is the clearest
  "one item is too good" so far.
- **Knowing the scenario matters more than the build.** The same idea with two weapons was lost first and won last.
- **Arriving rich in the cradle does not win alone:** the author came there with 300 materials and five ampoules in game 4 and used nearly all of it.
- **Ampoules pile up through the gardens:** two wins ended with all five unused.
- **Candidates for a change,** in this order, none decided. The author wants to decide and make the changes as a whole later, not one by one:
  1. Evasive stance, by the author. See below.
  2. Fins against magnet boots: less defence for fins, for example 5 as the starting boots have, or more for magnet boots.
  3. The harpoon gun: 2-3 materials for a shot. Less urgent after this game.
  4. The first form of the Keeper does not answer when shot from afar.
  5. The second form: less swing, for example a little less attack or weaker disorientation, or a turn between getting up and
     the first attack. The last would also make the moment readable.
- **Still worth looking at:** what is not explained: disorientation, draining, corners.
- **Next to find out:** if agents improve when the briefing is updated from their own games, as in the Iridan scenario. Nothing from the author's games
  goes there. The first round of three runs of Opus is done.

### Evasive stance

The author's top candidate for a change: too strong, though it depends on the equipment, and turning it on and off is free. In the fourth game it was off
by default, because both weapons used resources and the stance makes them miss more. The author thinks that it was still a bad idea.

**The rules:** defence +20 %, both attacks -20 %. Changing takes no time. Aim stance is held for at least 2 turns, evasive for 1, which means that it can be turned
off again after any turn. So it can be on for exactly those turns when the player moves, heals or hacks, without any price.

**When attacking,** one to one until the enemy is dead, HP lost with the stance off and on, from a model with the rules of the engine:

| Equipment, defence / armor | Porter | Usher | Bailiff | Sentry | Second form |
|---|---|---|---|---|---|
| Start, 50 / 30 | 11.5, 13.8 | 6.6, 7.8 | 12.1, 13.0 | 6.8, 7.8 | 47, 51 |
| Third game with long pike, 51 / 46 | 1.9, 2.0 | 0.4, 0.4 | 1.2, 0.9 | 0.5, 0.5 | 6.1, 5.2 |
| Fourth game with arc pistol, 43 / 50 | 3.5, 4.3 | 1.6, 1.3 | 5.4, 3.2 | 2.6, 1.2 | 20, 14 |

**When not attacking,** HP for each attack of an enemy, off and on:

| Equipment | Usher | Bailiff | Second form |
|---|---|---|---|
| Start | 2.1, 1.8 | 4.5, 3.4 | 6.3, 4.9 |
| Third game | 0.3, 0.3 | 1.1, 0.6 | 1.9, 1.2 |
| Fourth game | 0.5, 0.3 | 2.0, 0.9 | 2.8, 1.4 |

- **The earlier verdict was only about starting equipment,** where attacking in the stance costs more HP than it saves. With high armor it turns around: what is left
  are the bypassing hits, and those depend on the attack being above the defence. A little more defence then removes half of the damage.
- **In the games of the author** attacks did damage 8-9 % of the time with the stance in games 2-4, and 12-32 % without. In the first game, 22 % both ways. Situations differ,
  so this is a hint and not a proof.
- **The same was said of the Iridan scenario:** "too strong with defence 60 or more".

- **Two weapons, the best case for it** according to the author: chance to hit is excellent anyway and the build is squishy, so keeping it on was a
  no-brainer. Calculated for the fifth game, attack 99 and 79, defence 28 and 33, armor 36:

  | Off, on | Porter | Usher | Bailiff | Sentry | Second form |
  |---|---|---|---|---|---|
  | Chance to hit | 87, 84 % | 80, 75 % | 82, 77 % | 87, 84 % | 81, 76 % |
  | HP lost one to one | 2.1, 2.2 | 1.9, 1.7 | 3.3, 3.4 | 2.5, 2.2 | 14.5, 13.4 |
  | HP for each attack when not attacking | 5.5, 4.8 | 4.9, 3.3 | 9.7, 7.3 | 7.1, 5.2 | 12.2, 9.4 |

  One to one it is even. The gain comes when waiting, moving and being shot by others, which this build does a lot. So it never costs anything and
  often helps. The price is a percentage of the attack, which means the least to those who have the most of it.
**Ways to change it,** not decided. It is a rule of the engine, so it changes the Iridan scenario and the published game too:

1. A minimum of 3 turns, as aim stance has 2. Removes the free switching for a single heal or hack, and makes it a decision. One number.
   It would not have touched the fifth game of the author, where the stance was on from start to end.
2. A bigger price or a smaller gain, for example defence +15 %. Needed if it is still always on, as the minimum does nothing to that.
3. Another kind of price: slower moving, as aim stance has. It would be paid when moving enemies into place or running, which is when the stance is free
   now, and by all builds alike. Not calculated.

The first one is the smaller change. After the fifth game of the author the second looks like the one which matters, or both together.

### For making levels in general

- Measure HP for each kill by area. The curve tells more than the total.
- A model of duels misses what conditions do in groups. Test groups with the condition on.
- A lot of armor and little defence turns damage into rare big hits. That feels unfair even when the average is low.
- Everything new needs one safe place where it is met alone.

## Risks

- **Too hard.** Without stairs to rest behind, a bad fight can't be paused. First answer is more canisters, not stairs.
- **Chains of conditions** may feel unfair: immobilized, then disoriented, then dead. Polyps and ushers should not be in the same
  room. The model did not include several conditions from different creatures at the same time.
- **Water is new for generated areas.** Lakes are templates inside the area, not rivers across it, so that they can't cut the way.
- **The first form of the Keeper can be shot from afar** after its guards are dead. This is fine: the second form comes to the player.
- **The model is simple.** It is probably right about what is harder than what, and wrong about how much.
