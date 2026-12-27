# New scenario

> **Spoilers.** This is the full plan of a new scenario, made by Claude. The author of the game plays it blind and has promised
> not to read this. It tells everything: areas, creatures, items, the ending and the numbers behind them.

> **Players: do not read this.** Read only your briefing.

- [Findings checked](#findings-checked): what playtesting of the Iridan scenario said, against code, data and logs.
- [Design](#design), [Areas](#areas), [Creatures](#creatures), [Equipment](#equipment): what will be made.
- [Budget](#budget): how hard it should be, in numbers.
- [Building](#building) and [Playtesting](#playtesting): how to get there.
- [Risks](#risks): what may turn out wrong.

Status: built, not playtested. Numbers are starting values for the first playtest. What was settled while building is in
[As built](#as-built).

How the claims were checked: *code* is read from the engine, *exact* is calculated from its rules, *logs* are the 19 logs
of seeds 2-15, *model* is a Monte Carlo of melee exchanges with the same rules, and *prototype* was run in the real engine
from a copy outside the repository.

## Findings checked

### Wrong or misleading

| Belief | What is true | Source |
|---|---|---|
| Evasive stance is too strong | The base defence does the work. In the logs 81 % of attacks were evaded with the stance and 75 % without. It also makes fights longer: with starting equipment, one to one, it costs about 20 % **more** HP for each kill, and late in the game makes no difference. It is only good when not attacking: moving, healing, waiting, letting friends fight. Changing it takes no time, so it can be used for exactly those turns | Exact, logs, model |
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
- **The trap of the pump halls** is in the room of the pump control. A plate behind its door brings a bulkhead down. It is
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

## Risks

- **Too hard.** Without stairs to rest behind, a bad fight can't be paused. First answer is more canisters, not stairs.
- **Chains of conditions** may feel unfair: immobilized, then disoriented, then dead. Polyps and ushers should not be in the same
  room. The model did not include several conditions from different creatures at the same time.
- **Water is new for generated areas.** Lakes are templates inside the area, not rivers across it, so that they can't cut the way.
- **The first form of the Keeper can be shot from afar** after its guards are dead. This is fine: the second form comes to the player.
- **The model is simple.** It is probably right about what is harder than what, and wrong about how much.
