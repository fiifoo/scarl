import game.{CreateGame, LoadGame, SaveGame}
import io.github.fiifoo.scarl.action.{CommunicateAction, ConverseAction, MoveAction, PassAction, UseItemAction}
import io.github.fiifoo.scarl.area.AreaId
import io.github.fiifoo.scarl.core.State
import io.github.fiifoo.scarl.core.communication.CommunicationId
import io.github.fiifoo.scarl.core.effect.{Effect, EffectResolver}
import io.github.fiifoo.scarl.core.entity.Selectors._
import io.github.fiifoo.scarl.core.entity._
import io.github.fiifoo.scarl.core.geometry.{Location, Los, Obstacle}
import io.github.fiifoo.scarl.core.kind.{CreatureKindId, ItemKindId}
import io.github.fiifoo.scarl.core.mutation.{FinalizeTickMutation, LocatableLocationMutation}
import io.github.fiifoo.scarl.core.world.GoalId
import io.github.fiifoo.scarl.effect.combat.{DamageEffect, HitEffect}
import io.github.fiifoo.scarl.game.api.GameAction
import io.github.fiifoo.scarl.game.{ChangeArea, EndGame, RunState}
import io.github.fiifoo.scarl.mechanism.CreateEntityMechanism
import io.github.fiifoo.scarl.rule.AttackRule
import io.github.fiifoo.scarl.world.{GenerateArea, SiteId, WorldId, WorldState}
import org.scalatest.matchers.should.Matchers
import org.scalatest.wordspec.AnyWordSpec
import play.api.libs.json.Json
import web.ScarlApi

import scala.annotation.tailrec
import scala.scalajs.js

/** Spoils the scenario of world "archive". What should be in each area is told in docs/new-scenario.md. */
class ArchiveSpec extends AnyWordSpec with Matchers {
  private val fs = js.Dynamic.global.process.getBuiltinModule("fs")
  private val dataDir = if (fs.existsSync("data/data.json").asInstanceOf[Boolean]) "data" else "../data"

  private def readFile(name: String): String = fs.readFileSync(s"$dataDir/$name", "utf8").asInstanceOf[String]

  private val assets = ScarlApi.buildAssets(readFile("data.json"), readFile("simulations.json"))
  private val start = CreateGame(assets, None, WorldId("archive"))
  private val drained = GoalId("archive/drained")

  private val seeds = 1 to 50

  private def site(name: String) = SiteId(s"archive/$name")

  private def item(name: String) = ItemKindId(s"archive/$name")

  private def creature(name: String) = CreatureKindId(s"archive/$name")

  private val water = Set("shoal", "eel") map creature

  private case class Expected(name: String,
                              goals: Set[GoalId],
                              creatures: Map[String, Int],
                              items: Map[String, Int],
                              equipment: Int,
                              enclosed: Int = 0)

  private val expected = List(
    Expected("shaft", Set(),
      Map("shoal" -> 5, "spitter" -> 2, "lamplighter" -> 3, "eel" -> 2, "polyp" -> 1, "porter" -> 1),
      Map("canister" -> 3, "parts" -> 2), 1),
    Expected("pumps", Set(),
      Map("lamplighter" -> 5, "porter" -> 5, "sentry" -> 4, "usher" -> 2, "eel" -> 3, "shoal" -> 4),
      Map("canister" -> 4, "parts" -> 4, "pump-control" -> 1, "door-release" -> 1), 2),
    Expected("gardens", Set(),
      Map("shoal" -> 10, "eel" -> 7, "spitter" -> 6, "polyp" -> 4, "matron" -> 2),
      Map("canister" -> 3, "parts" -> 2, "ampoule" -> 3), 2),
    Expected("stacks", Set(drained),
      Map("lamplighter" -> 4, "porter" -> 6, "usher" -> 5, "sentry" -> 3, "spitter" -> 2, "eel" -> 2, "bailiff" -> 4),
      Map("canister" -> 5, "parts" -> 3, "vent" -> 1), 2, enclosed = 4),
    Expected("stacks", Set(),
      Map("lamplighter" -> 2, "porter" -> 3, "usher" -> 3, "sentry" -> 2, "spitter" -> 5, "eel" -> 8, "shoal" -> 6,
        "bailiff" -> 2, "matron" -> 1),
      Map("canister" -> 5, "parts" -> 3, "vent" -> 1), 2, enclosed = 4),
    Expected("cold", Set(),
      Map("porter" -> 2, "sentry" -> 3, "usher" -> 2, "bailiff" -> 2, "matron" -> 1),
      Map("canister" -> 5, "parts" -> 3, "ampoule" -> 1), 2),
    Expected("cradle", Set(),
      Map("porter" -> 6, "usher" -> 5, "bailiff" -> 6, "sentry" -> 3, "lamplighter" -> 4, "keeper" -> 1),
      Map("canister" -> 2, "vent" -> 1), 0, enclosed = 4),
  )

  private def generate(name: String, seed: Int, goals: Set[GoalId] = Set()): WorldState = {
    val world = start.game.world.copy(seed = Some(seed), goals = goals)

    GenerateArea(site(name), world.siteRng(site(name)).get)(world)
  }

  /** Where the player can arrive from other areas. */
  private def arrivals(world: WorldState, name: String): Map[Location, Set[Location]] = {
    val s = world.states(site(name))

    (world.conduits.values.toList filter (_.target == site(name)) map (conduit => {
      val location = s.conduits.exits(conduit.id)

      location -> reach(s, location, closedDoors = true)
    })).toMap
  }

  private def reach(s: State, from: Location, closedDoors: Boolean): Set[Location] = {
    def blocked(location: Location): Boolean = {
      !inArea(s, location) || (getLocationEntities(s)(location) exists {
        case _: WallId => true
        case terrain: TerrainId => terrain(s).impassable
        case _ => false
      }) || (closedDoors && Obstacle.getClosedDoor(s)(location).isDefined)
    }

    @tailrec
    def step(queue: List[Location], found: Set[Location]): Set[Location] = queue match {
      case Nil => found
      case location :: rest =>
        val next = location.adjacent.toSet -- found filterNot blocked
        step(next.toList ::: rest, found ++ next)
    }

    step(List(from), Set(from))
  }

  private def inArea(s: State, l: Location): Boolean = {
    l.x >= 0 && l.y >= 0 && l.x < s.area.width && l.y < s.area.height
  }

  private def creatures(s: State): List[Creature] = s.entities.values.toList collect { case x: Creature => x }

  private def items(s: State): List[(Item, Location)] = s.entities.values.toList collect {
    case x: Item => x -> getItemLocation(s)(x.id)
  } collect { case (x, Some(location)) => x -> location }

  private def isEquipment(item: Item): Boolean = {
    item.weapon.isDefined || item.rangedWeapon.isDefined || item.shield.isDefined || item.armor.isDefined
  }

  private def check(expected: Expected): Unit = {
    seeds foreach (seed => {
      val world = generate(expected.name, seed, expected.goals)
      val s = world.states(site(expected.name))

      withClue(s"seed $seed: ") {
        val found = creatures(s) groupBy (_.kind) transform ((_, x) => x.size)
        found shouldBe (expected.creatures map { case (k, v) => creature(k) -> v })

        expected.items foreach { case (k, count) =>
          withClue(s"$k: ")((items(s) count (_._1.kind == item(k))) shouldBe count)
        }
        (items(s) count (x => isEquipment(x._1))) shouldBe expected.equipment

        val landings = arrivals(world, expected.name)
        landings should not be empty
        landings.keys foreach (from => {
          val open = reach(s, from, closedDoors = false)

          items(s) filter (_._1.door.isEmpty) foreach { case (x, location) =>
            withClue(s"${x.kind} at $location from $from: ")(open should contain(location))
          }
          s.conduits.entrances.values foreach (open should contain(_))
          (creatures(s) filterNot (x => water(x.kind)) count (x => !open(x.location))) shouldBe expected.enclosed
        })
        landings.values foreach (airlock => {
          airlock.size should be <= 12
          creatures(s) foreach (x => {
            airlock should not contain x.location
            airlock foreach (l => Los.locations(s)(x.location, l, 10) shouldBe false)
          })
        })
      }
    })
  }

  private def arrive(state: RunState, name: String): RunState = {
    val conduit = (state.game.world.conduits.values find (_.target == site(name))).get

    ChangeArea(site(name), Some(conduit.id))(state)
  }

  private def edit(state: RunState)(f: State => State): RunState = {
    val instance = f(state.instance)

    state.copy(instance = instance)
  }

  private def resolve(state: RunState)(effects: Effect*): RunState = edit(state)(s => {
    FinalizeTickMutation()(EffectResolver(s, effects.toList)._1)
  })

  private def teleport(state: RunState, near: Location): RunState = {
    val s = state.instance
    val to = near.adjacent.toList find (l => {
      inArea(s, l) && Obstacle.movement(s)(l).isEmpty && (getLocationTriggers(s)(l)).isEmpty
    })

    edit(state)(LocatableLocationMutation(state.game.player, to.get)(_))
  }

  private def one(state: RunState, name: String): Creature = {
    val found = creatures(state.instance) filter (_.kind == creature(name))
    found.size shouldBe 1
    found.head
  }

  "Archive" must {
    expected foreach (x => {
      s"generate ${x.name}${if (x.goals.isEmpty) "" else " (drained)"} with everything in it" in check(x)
    })

    "drain stacks with the control" in {
      val state = arrive(start, "pumps")
      val (control, location) = (items(state.instance) find (_._1.kind == item("pump-control"))).get
      val (used, _) = GameAction(UseItemAction(control.id))(teleport(state, location))

      val unused = arrive(state, "stacks").game.world
      unused.usedAreas should contain(AreaId("archive/stacks-flooded"))

      val world = arrive(used, "stacks").game.world
      world.goals should contain(drained)
      world.usedAreas should contain(AreaId("archive/stacks-drained"))
    }

    "close the way out of the pump control with the trap" in {
      val state = arrive(start, "pumps")
      val s = state.instance
      val (_, control) = (items(s) find (_._1.kind == item("pump-control"))).get
      val (release, button) = (items(s) find (_._1.kind == item("door-release"))).get
      val trap = (s.entities.values collectFirst {
        case x: Machinery if x.mechanism.isInstanceOf[CreateEntityMechanism] => x
      }).get
      val exit = s.conduits.entrances.values.head

      def isOpen(state: RunState): Boolean = {
        val blocked = items(state.instance) exists (x => {
          x._1.kind == item("bulkhead-closed") && trap.targets.contains(x._2)
        })
        // Ordinary doors do not matter, only the bulkhead of the trap.
        val free = reach(state.instance, control, closedDoors = false) -- (if (blocked) trap.targets else Set())

        @tailrec
        def step(queue: List[Location], found: Set[Location]): Set[Location] = queue match {
          case Nil => found
          case location :: rest =>
            val next = location.adjacent intersect free diff found
            step(next.toList ::: rest, found ++ next)
        }

        step(List(control), Set(control)) contains exit
      }

      isOpen(state) shouldBe true

      val plate = trap.controls.head
      val from = (plate.adjacent -- trap.targets find (l => Obstacle.movement(s)(l).isEmpty)).get
      val beside = edit(state)(LocatableLocationMutation(state.game.player, from)(_))
      val closed = GameAction(MoveAction(plate))(beside)._1
      isOpen(closed) shouldBe false

      isOpen(GameAction(UseItemAction(release.id))(teleport(closed, button))._1) shouldBe true
    }

    "write saves which can be loaded in every area" in {
      ("station" :: expected.map(_.name)).distinct foreach (name => {
        val state = if (name == "station") start else arrive(start, name)
        val json = (new SaveGame)(state)

        withClue(name)(LoadGame(assets)(Json.parse(json)).hashCode shouldBe EndGame(state).hashCode)
      })
    }

    "end fighting when the last enemy is destroyed" in {
      var state = arrive(start, "cradle")
      val player = state.game.player
      val first = one(state, "keeper")
      val enclosed = reach(state.instance, first.location, closedDoors = false)

      state = resolve(state)(
        HitEffect(player, first.id, AttackRule.Result(hit = true, None, Some(1)), List(), first.location)
      )
      val opened = reach(state.instance, first.location, closedDoors = false)
      (creatures(state.instance) count (x => opened(x.location) && !enclosed(x.location))) shouldBe 4

      state = resolve(state)(DamageEffect(first.id, 1000))
      val second = one(state, "keeper-risen")
      getCreatureHostileFactions(state.instance)(player) should have size 2

      state = resolve(state)(DamageEffect(second.id, 1000))
      val voice = one(state, "voice")
      val guards = creatures(state.instance) filter (x => x.kind != voice.kind && x.id != player)
      guards.size should be > 20
      getCreatureHostileFactions(state.instance)(player) shouldBe empty
      guards foreach (x => getCreatureHostileFactions(state.instance)(x.id) shouldBe empty)

      // Among the guards for a while.
      state = teleport(state, voice.location)
      (1 to 30) foreach (_ => state = GameAction(PassAction)(state)._1)
      player(state.instance).damage shouldBe 0

      List("raise", "rest") foreach (choice => {
        val talking = GameAction(CommunicateAction(voice.id))(state)._1
        talking.instance.creature.conversations.get(player) shouldBe
          Some(voice.id -> CommunicationId("archive/end/main"))

        val subject = CommunicationId(s"archive/end/$choice")
        val ended = GameAction(ConverseAction(voice.id, subject))(talking)._1
        ended.instance.creature.conversations.get(player) shouldBe None
        ended.instance.creature.receivedCommunications.values.flatten.toSet should contain(subject)
      })
    }
  }
}
