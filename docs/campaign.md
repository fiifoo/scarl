# Campaign

> **Spoilers.** This is the story of the unfinished campaign, written down for development. If you intend to play
> the game, you are better off not reading it.

The existing scenario (assault on the Iridan AI core) is separate, finished and stays as it is.

- [Story](#story): decided by the author.
- [What the game already says](#what-the-game-already-says): found in `data/data.json`, written years ago. Not
  automatically canon.
- [Conflicts](#conflicts) and [Open questions](#open-questions): to be resolved. Move answers to Story.

## Story

### Setting

There is no faster than light travel. Multiple races have near-light speed technology and there is a galactic
community of sorts, but a very distanced one in both time and space. An individual can travel to distant places in a
somewhat acceptable time from their own perspective, thanks to time dilation and stasis technologies.

**Nomads** are a spacefaring people, ever traveling in their flotillas. Their technology is of the highest grade and
they are well respected.

**Scippe** is the main planet of a binary star system which hosts a local diplomatic neutral zone. The diplomatic
facility on the planet is called **DiCe**.

The **player** is a Nomad envoy, sent to the system in a personal ship. DiCe is their destination.

### 1. Awakening

The ship computer wakes the player early, in the Kuiper belt of the system. There is a gravitational anomaly among the
comets and other minor bodies.

Player and ship collect data and the source is revealed to be a freakish accident: a stellar sized black hole is
heading right through the system at near relativistic speed, and will almost collide with one of the system's two
stars. All orbits will be destabilized and radiation from the star will blaze through the system.

### 2. Choice

The player either informs the authorities or remains silent. Either way they continue to Scippe.

### 3. Arrival

The player reaches the orbit of Scippe after the black hole has passed. The system is in absolute turmoil. From orbit
there are three leads:

| Lead | Role | State |
|---|---|---|
| Signal from a crash site directly below | Sort of a tutorial and initial source of resources, if the player chooses to go | Not implemented |
| Urgent mayday from DiCe | The original destination | Partly implemented |
| Scans of a nearby mining site | Materials | Implemented |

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
- Security is waiting for help from **BTG**, which is never explained.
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
  **Ayres Convention**" and says that extraordinary times require non-standard actions.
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

## Conflicts

1. **A near relativistic black hole barely disturbs orbits.** It is gone too quickly. At half the speed of light, 10
   solar masses passing Scippe at 1 AU change its speed by about 0.1 km/s, while it orbits at 30 km/s. The engine
   calculates real gravity, so this would show in the game. At 1 % of light speed the change is about 6 km/s, which is a
   catastrophe. Options: a slower black hole, a much heavier one, or let the damaged star be the disaster and leave the
   orbits mostly alone.
2. **Speed also decides whether a warning matters.** Over 40 AU a warning takes 5.5 hours. The black hole takes 11
   hours at half the speed of light, but 23 days at 1 %. The slower one gives people time to act on the player's
   choice. The player arrives late in both cases: the ship needs about 80 days for that distance at its current
   acceleration (0.05 g).
3. **The campaign has no start of its own.** It shares a world with the existing scenario and starts from the Iridan
   assault. A new game always uses the first world in the data. The campaign needs its own world and a way to choose it.
4. **The existing scenario does not fit the campaign timeline as such.** In it Scippe is at open war with the Iridans
   and Nomads are helping. Its ending text calls it a simulation, so it could be exactly that: something the envoy runs
   aboard the ship. Or it is just unrelated.

## Open questions

- Does the player's choice become known, and who holds it against them? What does silence gain?
- What changes at DiCe, the mine and the crash site depending on the choice?
- Which star does the black hole pass? Scippe orbits the smaller one, B.
- Why was the envoy sent to DiCe in the first place?
- What crashed below, and is anyone alive?
- What does DiCe stand for? What is BTG?
- Are the Scipoi native to Scippe? Why do they attack now?
- What is the player working towards after the first three sites?
