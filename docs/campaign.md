# Campaign

> **Spoilers.** This is the story of the unfinished campaign, written down for development. If you intend to play
> the game, you are better off not reading it.

The existing scenario (assault on the Iridan AI core) is separate, finished and stays as it is.

- [Design](#design) and [Story](#story): decided by the author.
- [Ideas](#ideas-not-decided): collected for consideration, not spec.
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
- **Time is a resource.** What the player does takes time, and time spent on one thing is away from others. How this
  works is open, see [Ideas](#time) for examples.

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

## Ideas, not decided

Old ideas of the author, collected as they are remembered. Not spec and not necessarily good. Move to Story what gets
decided, delete what gets rejected. Suggestions by AI are listed separately.

### Scipoi and the underground

- Scipoi are a native underground species of Scippe. They have some form of intelligence, unspecified what kind. They
  are not spacefaring and never will be, so this planet is all they have.
- Before the catastrophe they were quarantined from the rest of the population. The collapse of infrastructure broke the
  quarantine, which is why they come up from the chasm at DiCe.
- Scippe is the most populated planet of the system.
- After the catastrophe the surface is absolutely uninhabitable: first too much from the sun, later too little.
  Underground is the only place to live.
- There is significant geothermal energy. With some technology the underground could support even a larger population of
  survivors. The Scipoi would rather not have others there.
- If the Iridans start to consume Scippe, the enemy of my enemy is my friend, if only a way to communicate with the
  Scipoi is found.
- Three possible endgame paths: against the Scipoi, against the Iridans allied with the Scipoi, or free for all.

Suggestions by AI:

- The surface is becoming uninhabitable when the player arrives, not yet so: people still stand outside at DiCe. This
  gives a deadline. The orbit then swings between hot and cold again and again. A pass at 0.1 AU is usually too mild for
  this, so the black hole should pass at about 0.05 AU or the resulting orbit be picked by hand.
- Communication is not an item but behaviour which the player learns to read, since knowledge is all that carries over
  between runs. For example, a group holds its ground and does not attack unless some line is crossed.
- Endings follow from two questions, which adds a fourth path:

  | | Iridans consume | Iridans hold back |
  |---|---|---|
  | **Understanding with Scipoi** | Alliance against Iridans | Shared underground |
  | **No understanding** | Free for all | War for the underground |

- If the Iridans hold back, they could be the ones who dig the shelters.
- Who quarantined the Scipoi, and did they know about the intelligence? If DiCe was hiding it, that could be why the
  envoy was sent there.

### Interstellar relay

- There is an interstellar communications relay which ties to both BTG and the Iridans. To the Iridans it is only a
  threat. It goes offline during the catastrophe.
- If it is restored before the Iridans have started, they silently decide against it.
- If it is restored after they have started, it is a tool for the player, who can force the Iridans to subjugate in
  exchange for not reporting them.
- First the player has to either storm the place or establish an accord with BTG. Then the relay has to be brought
  online.
- The problem is not broken equipment or missing power but that the relay has been deorbited. It is a space station, not
  a satellite of a planet, perhaps in a Lagrange point. It has lost its location and with it somehow the ability to
  communicate: whoever is listening no longer receives anything. This should make some sense physically.

- To only send a message out, a report of the crime, towing the relay back in place is enough.
- As a permanent leverage the relay needs propulsion of its own to stay on its calculated previous orbit. The ship can't
  stay there to hold it, as the player has other things to do.
- All this takes time from the player.

Suggestions by AI:

- The change of location is tiny compared to the distance between stars but not compared to the beam. With a dish of
  one kilometre and laser light, a beam is only about 100 000 km wide after ten light years. A listener with a similar
  dish sees an equally small spot, so everyone aims exactly where the relay is supposed to be.
- The black hole kicks the star, and everything orbiting it, off course by about 12 km/s (pass at 0.05 AU). When the
  player arrives, the relay is about 80 million km from where it should be, and a million more every day.
- So the relay works perfectly but nobody hears it, and messages from others miss it. The crew hears only silence. Others
  can't be told where to aim, and will take years to even see that something happened.
- The fix is to take the relay back to where the listeners are looking and send from there. For the ship alone the trip
  is about ten days, with a relay ten times its mass about a month. The longer the player waits, the longer the trip.
- Staying on the old orbit means circling a star which is no longer there. That takes constant thrust of about 0.0006 g,
  for a relay ten times the mass of the ship about an eighth of the power of the ship's engine. It is a real engine
  running without a break, not some small thrusters.
- The engine could come from the wreck at the crash site, which has no role yet beyond the start. Or from the player's
  own ship, which would strand the player on Scippe. Or the Iridans are forced to build it, their own leash.
- It is not needed forever. The relay can tell others its new course, with the black hole as an honest reason and not a
  word about the Iridans. Once that has reached them, after years, it can be let go.
- A leading or trailing Lagrange point (L4 or L5) suits this best: stable and quiet, but so far from Scippe that the
  black hole throws the relay onto an orbit of its own.
- BTG is needed for access to the relay and for the exact positions where the others are aiming.
- The ship can't send the message itself: its antenna is far too small.
- The message travels at the speed of light and help takes years. The threat is that evidence which has left can't be
  covered up any more. The lever is strongest before anything has been sent, as after that there is little to lose.
- The relay decides what the Iridans do, the same way as understanding the Scipoi decides the other question of the
  endings. Subjugated Iridans would be a third column in that table: the player commands them, against the Scipoi or to
  dig shelters for everyone, and is an accomplice in hiding a breach of Ayres Convention.
- Reporting them instead is the honest choice, but leaves the Iridans nothing to lose.
- The Iridans would rather kill the player than obey. What stops them is that the ship sends the report if the player
  dies.
- The silent decision needs some small sign, or the player never learns what was avoided. For example, the Iridans
  leave sites they had claimed.

### Time

That time is a resource is decided (see [Design](#design)), these are only examples of how. Suggestions by AI:

- A few stages instead of a running clock: the Iridans start, DiCe falls, the surface dies. Long trips push the story to
  the next stage, and areas are replaced accordingly.
- The ship tells beforehand how long a trip takes, so that time is spent knowingly.
- Towing the relay takes about a month, during which DiCe gets no help and the Iridans may start.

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
- What is the later event where the player really affects the Iridans? Can the player notice what is at stake? See
  [Ideas](#ideas-not-decided) for a possible answer.
- Would the Iridans have to silence the player too, as a witness and a Nomad?
- Skyfarers also build swarms on site from improvised materials. Are they suspects as well?
- Who enforces the convention when help is years away? Is that why everyone is so careful with Nomads?
- Are the Scipoi native to Scippe? Why do they attack now? See [Ideas](#ideas-not-decided) for a possible answer.
- What is the player working towards after the first three sites?
- What are the endings?
- How long should a winning run take?
