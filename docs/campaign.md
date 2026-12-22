# Campaign

> **Spoilers.** This is the story of the unfinished campaign, written down for development. If you intend to play
> the game, you are better off not reading it.

The existing scenario (assault on the Iridan AI core) is separate, finished and stays as it is.

- [Design](#design) and [Story](#story): decided by the author.
- [What the game already says](#what-the-game-already-says): found in `data/data.json`, written years ago. Not
  automatically canon.
- [Conflicts](#conflicts) and [Open questions](#open-questions): to be resolved. Move answers to Story.

## Design

- **Traditional roguelike.** Dead is dead. Nothing carries over to the next run except what is in the player's head.
- **No in-story explanation for repeated runs.** The setting does not fit one and it is not forced.
- **Short and wide, not long and narrow.** The game is very punishing, so a run is on the shorter side and the content
  goes into variety: multiple endings and dynamic events.
- **Runs differ.** The same situation sometimes goes differently, which makes replaying worthwhile after both a win and
  a loss. What the Iridans end up doing is the first example.
- **Places change by being replaced.** When something significant changes, the old version of an area is gone and a newly
  generated one takes its place, with its own people and conversations. If the player has not been there yet, they only
  ever see the new version. Same idea as doors, where a closed door is replaced by an open one. Only small differences
  in conversations need to be based on goals.

### Way of working

Endings are left open for now. Lore and factions are fleshed out first to see where they lead. In parallel, some content
is made for the beginning of the campaign to learn how content creation works in practice.

New texts are written by AI and flagged as such in `data/texts.json` (see README). A human writer may replace them later.

## Story

### Setting

There is no faster than light travel. Multiple races have near-light speed technology and there is a galactic
community of sorts, but a very distanced one in both time and space. An individual can travel to distant places in a
somewhat acceptable time from their own perspective, thanks to time dilation and stasis technologies.

**Nomads** are a spacefaring people, ever traveling in their flotillas. Their technology is of the highest grade and
they are well respected.

**Scippe** is the main planet of a binary star system which hosts a local diplomatic neutral zone. The diplomatic
facility on the planet is called **DiCe**.

**BTG** is the defence force of the system. Where the initials come from is forgotten.

**Ayres Convention** is a galactic agreement which says that going full replicator is a bad idea, and that anyone doing
so will be collectively exterminated.

**Iridans** are a machine collective and by their nature always suspected of breaking the convention. They know it, and
are defensive about it.

The **player** is a Nomad envoy, sent to the system in a personal ship. DiCe is their destination.

### 1. Awakening

*Implemented, together with the choice and the arrival: world `campaign`, ids starting with `campaign/`.*

The ship computer wakes the player early, in the Kuiper belt of the system. There is a gravitational anomaly among the
comets and other minor bodies.

Player and ship collect data and the source is revealed to be a freakish accident: a stellar sized black hole is
heading right through the system at roughly 10 % of light speed (may still be adjusted), and will almost collide with
one of the system's two stars. All orbits will be destabilized and radiation from the star will blaze through the system.

### 2. Choice

The player either informs the authorities or remains silent. Either way they continue to Scippe.

A warning sets the goal `campaign/warned`. Silence sets nothing. Going back to stasis without talking to the computer
counts as silence.

### 3. Arrival

The player reaches the orbit of Scippe after the black hole has passed. The system is in absolute turmoil. From orbit
there are three leads:

| Lead | Role | State |
|---|---|---|
| Signal from a crash site directly below | Sort of a tutorial and initial source of resources, if the player chooses to go | Not implemented |
| Urgent mayday from DiCe | The original destination | Partly implemented |
| Scans of a nearby mining site | Materials | Implemented |

### Iridan temptation

With the system in turmoil, the Iridans might seize the situation: consume the whole system and cover all traces of it.
That would break Ayres Convention. When the game starts they are thinking about it but nothing is decided, and it is not
a fixed outcome.

The player's actions affect which way they go. The conversation with the prospector at the mine may have a minor impact.
The real impact comes later, in a way not yet decided.

## What the game already says

### System

- The stars are **Beta Thales A** (3 solar masses) and **Beta Thales B** (1 solar mass), 10 AU apart. Scippe is the
  planet, orbiting B at 1 AU. The other two planets are test data.
- The engine already supports the black hole: there is a black hole body category, and a solar system can have
  `visitors`, bodies launched along the line through two other bodies at a given fraction of light speed. No black hole
  is defined and the visitor list is empty.

### DiCe

- The gate officer describes the aftermath: orbital and surface solar collectors are gone, and the main power network
  with them. Everything runs on emergency power. Orbital debris hit the gate to DiCe Negotiations.
- DiCe is under attack by the Scipoi. Not all of the visiting diplomats are "very diplomatic" and some might have
  seized the opportunity.
- Security is waiting for help from BTG and has heard nothing from them.
- The player can give materials and machines from the ship to repair the gate. Negotiations behind it is a placeholder.
- Down the lift, level 1 can contain Skyfarers, Exodus, Scipoi builders or a Siux diplomat. Level 2 is either a
  Skyfarer swarm or a Scipoi chasm. Level 3 is a placeholder.
- The Siux diplomat fired at everyone in panic and apologizes on realizing the player is a Nomad. Player accepts (goal
  `siux/truce`, which nothing uses yet) or kills them.
- **Order matters already.** If the player secures the materials of the mine first, DiCe gate is found overrun: the
  officer has barricaded inside and everyone outside is dead. Otherwise the gate still holds.

### Mine

- A mine construction site, overrun by Scipoi. At the bottom an Iridan prospector is claiming the site.
- The prospector apologizes for attacking a Nomad and gives up the claim. If accused, it admits a "minor violation of
  Ayres Convention" and says that extraordinary times require non-standard actions. It is defensive because Iridans are
  suspects by default. The player's reply does not affect anything yet.
- Reward is a large source of materials for the ship (goal `generic/gain-ship-materials`).

### Factions

| Faction | What is known |
|---|---|
| Nomads | Others regret attacking them, even Iridans. Matches the story. |
| Scippe | Humans, by the look of the gate officer ("bearded man"). Low tech level: civilians, security with non-lethal weapons. |
| Scippe Irregulars | Civilians thrown into fighting, with improvised weapons. Appear only in the existing scenario. |
| Iridan Collective | Machines led by an AI core. Use huge amounts of resources. Talk politely, take what they need. |
| Scipoi | Weird animals with unstable body chemistry. Come from burrows and chasms. Hostile to everyone. |
| Skyfarers | Drones, clones, neurally slaved "biojacks" and their controllers. Hostile to nearly everyone. |
| Siux | Diplomat with combat drones. Grow walls of exotic material. |
| Exodus | Integrate the technology of defeated enemies into themselves. Hostile to everyone. |

### Black hole numbers

Simulated with 10 solar masses at 10 % of light speed, passing Beta Thales B:

| Closest distance to B | Scippe afterwards |
|---|---|
| 0.02 AU | Torn loose from its star in half of the cases |
| 0.05 AU | Usually still bound, on a very stretched orbit |
| 0.1 AU | Bound, between about 0.5 and 3 AU from the star |

- The disaster comes from B being kicked aside, not from the pull on Scippe itself. The black hole has to nearly hit B,
  the star Scippe orbits. Passing only A would leave Scippe's orbit around B mostly intact.
- A slower black hole does more damage: at 1 % Scippe is lost in nearly all cases at 0.1 AU or closer.
- From 40 AU a warning takes 5.5 hours and the black hole 55 hours. That leaves about two days: enough to take shelter,
  not enough to evacuate a planet.
- The ship needs about 80 days for the same distance at its current acceleration (0.05 g), so the player arrives well
  after the event.
- The game calculates orbits in steps of one hour, in which the black hole moves 0.7 AU. That is too coarse for a close
  pass. Either use smaller steps near it or start the playable part with the orbits already broken.

### Engine support for runs that differ

Exists:

- A site can pick its area from weighted choices (DiCe level 2 does).
- Areas are filled randomly from themed rooms, creatures and items.
- Actions and conversations can set goals. A region can have variants which require goals and swap its areas (DiCe gate
  does).
- Conversations can set a goal with a given probability. This is enough to roll something for the whole run, such as the
  mood of the Iridans, in the first conversation of the game.
- Conversations remember what has been said and move on, but only within the same area.

Missing:

- **Replacing visited areas.** A region locks its variant on the first visit. It should be checked again when the player
  enters the region from outside, and if the variant has changed, the stored areas and maps of the region dropped so
  that they are generated again. Anything left there is lost.
- Conversations and their choices can't require goals.
- Goals are only on or off. Several small nudges can't add up to a tipping point.
- Nothing happens on its own as time passes, although travel does take time.
- There are no endings. A run ends only in death.

Once visited areas can be replaced, DiCe gate would become overrun after the mine even if the player has already helped
there. The first matching variant wins, so a "helped" variant listed before "overrun" solves this.

## Conflicts

1. **The existing scenario does not fit the campaign timeline as such.** In it Scippe is at open war with the Iridans
   and Nomads are helping. Its ending text calls it a simulation, so it could be exactly that: something the envoy runs
   aboard the ship. Or it is just unrelated.
2. **Orbits are not broken yet.** The ship computer says so, but the campaign uses the same undisturbed solar system as
   the existing scenario. It also still has two test planets.
3. **People don't know about the warning.** Only the arrival on the ship depends on it so far.
4. **The existing scenario still gives access to DiCe and the mine**, from the time when it was the only start.

## Open questions

- Does the player's choice become known, and who holds it against them? What does silence gain?
- What changes at DiCe, the mine and the crash site depending on the choice?
- Is it B that the black hole nearly hits? The numbers above suggest so.
- Why was the envoy sent to DiCe in the first place?
- What crashed below, and is anyone alive?
- What does DiCe stand for?
- Where is BTG during all this, and what is left of it?
- What is the later event where the player really affects the Iridans? Can the player notice what is at stake?
- Would the Iridans have to silence the player too, as a witness and a Nomad?
- Skyfarers also build swarms on site from improvised materials. Are they suspects as well?
- Who enforces the convention when help is years away? Is that why everyone is so careful with Nomads?
- Are the Scipoi native to Scippe? Why do they attack now?
- What is the player working towards after the first three sites?
- What are the endings?
- How long should a winning run take?
