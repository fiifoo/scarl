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
- Who quarantined the Scipoi, and did they know about the intelligence? See [Two reservations](#two-reservations) for a
  possible answer.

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

### Ship upgrades

- Upgrades for the ship could be manufactured, and the ship then employed in some situations.
- For example, attacking the interstellar relay with the ship switches the area to a different one which is easier to
  conquer, or even possible to conquer at all.
- The scope of the game is not to be moved heavily towards the ship. The orbital simulation already increased it and
  caused problems.

Suggestions by AI:

- The ship is never controlled or simulated. An upgrade is only a new choice somewhere, and using it replaces an area.
- Nearly everything needed exists. Recipes can require items, using an item can set a goal, and a goal can choose the
  variant of a region. If the player has already visited the place, replacing visited areas is needed as well.
- A large source of materials gives one item, and each upgrade costs one. There are fewer sources than upgrades, so the
  player has to choose. Now the source at the mine only sets a goal.
- Three upgrades would be enough, each with several uses:

  | Upgrade | Uses |
  |---|---|
  | Weapon | Attack the relay, collapse the chasm at DiCe, strike an Iridan site |
  | Towing gear | Take the relay back in place |
  | Engine | Shorter trips, or given to the relay to keep it in place |

- Force has a price. Attacking the relay ends any chance of an accord with BTG and may damage the relay, and collapsing
  the chasm ends any understanding with the Scipoi.
- Manufacturing takes time too.

### Stranger factions

- The setting is quite unique but the planned factions are a bit boring: Scipoi are like Aliens or Zerg, Iridans a
  standard artificial race, Scippe the good underdog humans, BTG the bad military humans, Nomads the superhumans. The
  factions in lower DiCe are more interesting.
- Go more bonkers. Iridans and Scippe stay as they are on the top level, but even they can be mixed up.
- Nomads stay humanoid, as the equipment demands it, but the player should be something else than just a powerful human.
  This is the place for transhumanism. The player lives very long, even if not always awake, and everyone they knew is
  dead since they left for this trip.
- Scippe and BTG could simply be changed. Protecting innocent humans has some value but is boring.

Suggestions by AI:

- **One theme for all.** There is no faster than light travel, so everyone who travels has to give something up to
  outlast time and distance. Each faction is a different answer to that. One strange thing for each is enough, and it
  should be met in play and not only in texts.

  | Faction | Answer |
  |---|---|
  | Nomads | Skip time and leave everyone behind |
  | BTG | Wait frozen until needed |
  | Iridans | Never die, so they can wait for the right moment |
  | Skyfarers | One will in many bodies |
  | Exodus | Become whatever they meet |
  | Siux | Stay in place and grow |
  | Scippe | None, they live and die as humans always have |
  | Scipoi | None, they never left. The place itself remembers |

- **Nomads.** The equipment is not worn, it is the body. Envoy arms and legs are arms and legs, and changing to assault
  legs is just that. The envoy took a human shape out of courtesy to the hosts. There is only ever one of each Nomad,
  copying is not done, so dead is dead. Before the trip the envoy had memories of the people left behind removed, and
  the ship keeps them. This explains why the player knows so little, and the ship can be asked for them.
- **Scippe.** Unmodified humans, and that is the point: they are kept that way by treaty. A neutral zone needs hosts who
  are no threat to anyone, so they are denied technology and lethal weapons. Their innocence was decided by others and
  is now killing them. This fits what the game already says: ordinary people, low tech level, non-lethal weapons and
  complaints about the equipment. *Feels right to the author, but not decided.*
- **BTG.** Soldiers in stasis, thawed for each crisis over thousands of years. That is why nobody remembers the initials.
  They come from different centuries, follow different orders and guard a treaty whose other parties may be gone. Now
  only some of them woke up. Like the player they have outlived everyone they knew, which is a basis for an accord.
- **Scipoi.** No hive and no queen. One animal alone is not intelligent. They think by chemistry, together, and their
  memory is in the walls of the burrows. The mine was dug into someone's memory, and collapsing a chasm destroys a part
  of a mind. The heat of the catastrophe has given them a fever, and the attack is a symptom of it.
- **Siux.** The diplomat is not the Siux. The walls are, and the diplomat is something they grew for talking.
- **Skyfarers.** Biojacks are passengers who paid for the trip by leasing their bodies.
- **Exodus.** What they integrate still speaks. One of them may have the voice, and the access codes, of someone the
  player was looking for.
- **Iridans.** With the relay silent, these ones are cut off from the rest of their kind too. It is the first time that
  nobody would know, not even other Iridans.
- **What this does to the endings.** The survivors can live underground more easily if they are changed to suit it, and
  the player has the technology. Sharing the underground with the Scipoi may then cost the Scippe their humanity, the
  very thing the treaty was protecting.

### Two reservations

- Scippe has an underground reservation for the Scipoi and an overground reservation for the Scippe.
- Everyone knows that the Scipoi are intelligent, except the other animals not in the know, the Scippe.

Suggestions by AI:

- It is one treaty and the ground is the fence. Neither side knows that it is also inside one. The Scippe know of a
  quarantine of dangerous animals, and think they are the ones outside it.
- It is not even a secret. Visitors have been told not to discuss it with the locals, and most have never thought of it as
  something worth mentioning.
- The Siux diplomat is a natural one to let it slip, in passing and assuming that a Nomad knows. The truce with it has no
  use yet.
- The game calls the Scipoi weird looking animals, and the player sees them so. Either the knowledge was among the removed
  memories or the ship has kept quiet about it. The descriptions could change once the player knows.
- Telling the Scippe is a choice: they learn at the same time what the Scipoi are and what they are themselves. Telling the
  gate officer could be the start of peace or break the last people holding the gate.
- This could also be where the cult comes from: the black hole is the first thing that came to them without a treaty.
- BTG guards the fence, in both directions. DiCe is built through it, with the gate on the surface and levels going down.
- The mine is a breach of the fence, which would explain why it was never finished.
- The black hole makes one of the reservations unlivable, so the fence can't hold any more. The treaty has no answer to
  that, and those who made it are light years away.
- "Never will be spacefaring" can be read in two ways: the Scipoi are not able to, or someone decided so.
- The Nomads may have been among those who signed. The envoy could have come to inspect or renew the treaty, and that
  could be among the removed memories.
- The endings then also decide about the treaty: move the fence, let one side have everything, or take it down.

### How the Scippe see BTG

- The Scippe really are innocent humans to protect. This is familiar and gives a new player a clear goal, but the bigger
  picture is darker.
- BTG looks benevolent, and maybe even is, but is not exactly human. It is not the military of a civilian government.
  Whatever it really is, what the Scippe think it is has to be decided separately.

Suggestions by AI:

- To the Scippe BTG is like a fire brigade or a lighthouse: older than anyone's history, always there, and it comes when
  things go bad. People are fond of it and don't think about it much.
- The Scippe have a government of their own for everything on the surface. BTG takes care of the sky and of what is
  below. Everyone considers this a practical division of work. It is the fence, seen from inside.
- Odd things are known but considered normal. Nobody knows anyone who has joined. The same faces are in the photographs of
  grandparents. Everyone is sure what the initials stand for, and everyone says something different.
- BTG believes in its task and really has protected the Scippe for thousands of years. It would be hurt to be called a
  guard. Both views are true.
- The player learns in layers: there are people to protect, their protectors are strange, both peoples of the planet are
  kept in reservations, and the envoy comes from those who keep them. A run can end well without getting past the first.

### Endings

- No extremely difficult "real" ending like in ADOM. There are different endings and some are harder to reach than others,
  but nothing drastic.
- Extreme challenges are wanted too, but rather as slight variations of the endings than as something completely
  different.

Suggestions by AI:

- No ending is called the true one, by the game or by its texts.
- A challenge is the same ending done better or with less. For example, taking the relay without the ship's weapon,
  or getting everyone out from the black hole.

### The ship is a person

- The ship should be a person, in the ending below especially but elsewhere too. In that ending it takes the worst of
  it.

Suggestions by AI:

- The ship is not a computer but another Nomad, one who took a ship as a body. The envoy changes arms and legs, the ship
  changes engines. It is the only one the player has not left behind.
- The envoy sleeps through the journeys, the ship stays awake. It has been alone for lifetimes. In the beginning it wakes
  the player because "I do not want to decide alone what to do about it", which then means more than it seems.
- Upgrades are changes to someone's body, and the ship has opinions about them. A weapon is something it may not want to
  become. Giving its engine to the relay leaves it crippled, and it should be asked.
- It remembers what the player has done, as it already says about the warning. It may disagree but does not leave.
- It talks seldom and briefly, only when something has changed.

### Following the black hole

- An extreme ending, more of a fever dream, inspired by the epic endings of ADOM. The game starts with the black hole and
  this ending ends with it.
- Some of the Scippe form a suicide cult which pursues the black hole. Maybe they take something or someone with them,
  and the player pursues the pursuers.
- The last levels are insane areas where ships struggle against the event horizon.
- The initial journey of the player took lifetimes, but escaping from the very grasp of the event horizon could take
  eons.
- The player needs a reason to pursue the pursuers. It can't be just to save them or just to get some macguffin back.
- The ending has significant prerequisites but is not the ultimate challenge, nor something to pick just because the ship
  asks. It asks: did you listen, and are you ready to go and give up your goals? This needs groundwork.

Suggestions by AI:

- **Why.** Seen from outside, whoever falls into a black hole never crosses the horizon. The image slows down, fades and
  stops there. To the cult that is eternity. It fits the theme of outlasting time: the people who had no answer of their
  own found one, and it came to them from the sky.
- **What they take.** Scippe have no ships, so they take the one of BTG, with the soldiers still frozen aboard. That
  would also tell where BTG is.
- **The player as a prophet.** If the player gave the warning, the cult knows that the envoy announced the black hole and
  worships them. If the player stayed silent, the cult can find that out and call it the first act of faith. Either way
  the first choice of the game comes back at the very end.
- **Why the player follows.** The ship asks to. It has been alone for lifetimes, and the cult promises an eternity where
  nobody is left behind. It is the first thing it has ever asked for itself. At first it says only that it wants to see
  the black hole up close, and the player can sense that this is not all. The cult and its prophet are the pretext.
- **Did you listen?** During the game there are a few moments where the ship can be treated as a person, none of them
  required or pointed out: visiting it without needing anything, asking what it did during the journey, asking its
  opinion before changing its body and respecting a no, asking about the removed memories. If enough of them have
  happened, the ship asks. If not, it says nothing, and the player only hears that some people left after the black hole.
- **Are you ready to give up?** The ship asks when the player is close to reaching some other ending, not when everything
  is lost. Going means leaving that unfinished, with the people who trusted the player. It asks once and says what it
  costs.
- The player can refuse. The ship accepts that, stays, and never mentions it again.
- The turning point is that the ship came to fall, but when it matters it tears itself apart to get the player out.
- **The chase.** With the ship's current engine it takes about five years to catch the black hole and match its speed.
  The player sleeps through it, and everything on Scippe is settled without them. It is a one-way decision and costs all
  the time there is.
- **The place.** Close to the horizon itself, 30 km from the center, everything is torn apart. At 10 000 km a person can
  still stand it, and it is insane enough: the ship circles the black hole in five and a half seconds. The middle of a
  ship is weightless, but at the ends of one 100 meters long everything is pulled outwards at about 13 g. The ship is
  sinking, so the safe zone in the middle shrinks all the time.
- **As a level.** Moving away from the middle hurts and slows down, more so with every turn or every level. This needs
  something new in the engine, but it is one simple rule. Two or three areas are enough.
- **The end.** Leave with those who can be saved, or let go and fall. The ending text of the existing scenario already
  has the right words: "this is the end. Or beginning of eternity if you look it like that."
- **Eons.** Time does slow down near the horizon, but at 10 000 km only by 0.2 %. Eons would need going so close that
  nothing survives. There is another way: climbing out burns everything the ship has, and nothing is left for braking.
  The ship drifts on at a tenth of the speed of light, fast enough to leave the whole galaxy. That takes hundreds of
  thousands of years, and the distance to the next large galaxy 25 million. The player goes back to stasis.
- **The ship takes the worst.** The ends which are torn off are its body. It gives up one part after another to keep the
  middle safe for the player, and every lost area is something it could do or remember. Its lines get shorter and
  simpler. Last it has to choose between its own memories and those of the player, which it has kept all the way.
- **Alone for eons.** The player sleeps, the ship can't. It stays awake through all of it so that there is someone to
  open the pod. It gets exactly what it wanted to escape from.
- **The last choice.** Go to sleep and see the end of the journey, or stay awake and live one ordinary lifetime in the
  company of the ship. Nomads always skip the time. Staying is the only time one does not.
- **The last awakening.** The same stasis room and the same computer as in the beginning, where it said: "Good morning,
  envoy. You are awake eleven weeks early." This time they are late. The cult looked for eternity by falling, the player
  got it by escaping.
- **Looking back.** The whole galaxy is visible from outside, and it shows what the player left behind. If the Iridans
  were never stopped, there is a dark patch among the stars, and it is growing.
- As it is separate from everything else, it can be made last or not at all.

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
