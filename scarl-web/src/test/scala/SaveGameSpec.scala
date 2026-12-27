import game.{CreateGame, LoadGame, SaveGame}
import io.github.fiifoo.scarl.action.PassAction
import io.github.fiifoo.scarl.core.State
import io.github.fiifoo.scarl.core.entity._
import io.github.fiifoo.scarl.core.geometry.Location
import io.github.fiifoo.scarl.game.api.GameAction
import io.github.fiifoo.scarl.game.{ChangeArea, EndGame, RunState}
import io.github.fiifoo.scarl.world.SiteId
import models.GameSave
import org.scalatest.matchers.should.Matchers
import org.scalatest.wordspec.AnyWordSpec
import play.api.libs.json.Json
import web.ScarlApi

import scala.scalajs.js

class SaveGameSpec extends AnyWordSpec with Matchers {
  private val fs = js.Dynamic.global.process.getBuiltinModule("fs")
  private val dataDir = if (fs.existsSync("data/data.json").asInstanceOf[Boolean]) "data" else "../data"

  private val savesDir = if (fs.existsSync("scarl-web").asInstanceOf[Boolean]) {
    "scarl-web/src/test/resources/saves"
  } else {
    "src/test/resources/saves"
  }

  private def readFile(name: String): String = fs.readFileSync(s"$dataDir/$name", "utf8").asInstanceOf[String]

  private val assets = ScarlApi.buildAssets(readFile("data.json"), readFile("simulations.json"))

  "SaveGame" must {
    "write same save as GameSave format when areas change" in {
      val save = new SaveGame
      val start = CreateGame(assets, None)
      val conduit = start.game.world.conduits.values.find(_.source == start.game.area).get

      val next = ChangeArea(conduit.target, Some(conduit.id))(start)
      val back = ChangeArea(conduit.source, Some(conduit.id))(next)

      List(start, next, next, back) foreach (state => {
        (save(state) == expected(state)) shouldBe true
      })
      back.game.world.states.size shouldBe 2
    }

    "write save which can be loaded" in {
      val state = CreateGame(assets, None)
      val json = (new SaveGame)(state)

      LoadGame(assets)(Json.parse(json)).hashCode shouldBe EndGame(state).hashCode
    }

    "write same save for new games with the same seed" in {
      def create(seed: Int): String = (new SaveGame)(CreateGame(assets, None, seed = Some(seed)))

      (create(1) == create(1)) shouldBe true
      (create(1) == create(2)) shouldBe false
    }

    "generate same areas with the same seed whatever the player does before" in {
      val start = CreateGame(assets, None, seed = Some(1))
      val areas = descend(start)

      areas.size should be > 3
      (descend(start, changeRng) == areas) shouldBe true
      (descend(CreateGame(assets, None, seed = Some(2))) == areas) shouldBe false
    }

    "generate areas for old save without seed" in {
      val start = CreateGame(assets, None)
      val old = start.copy(game = start.game.copy(world = start.game.world.copy(seed = None)))
      val loaded = CreateGame(assets, Some(Json.parse((new SaveGame)(old))))

      loaded.game.world.seed shouldBe None
      descend(loaded).size shouldBe descend(start).size
    }

    "load save made with different game data" in {
      val json = (new SaveGame)(CreateGame(assets.copy(goals = Map(), transports = Map()), None))

      LoadGame(assets)(Json.parse(json)).world.assets shouldBe assets
    }

    // Real saves from released versions. If one of these fails, the release would break saves of players.
    "load and continue saves of released versions" in {
      val saves = fs.readdirSync(savesDir).asInstanceOf[js.Array[String]].toList
      saves should not be empty

      saves foreach (name => {
        val zlib = js.Dynamic.global.process.getBuiltinModule("zlib")
        val save = zlib.gunzipSync(fs.readFileSync(s"$savesDir/$name")).applyDynamic("toString")("utf8").asInstanceOf[String]
        val state = CreateGame(assets, Some(Json.parse(save)))

        // Kinds of everything in every area the player has visited.
        state.game.world.states.values foreach (s => s.entities.values foreach {
          case creature: Creature => creature.kind(s)
          case item: Item => item.kind(s)
          case terrain: Terrain => terrain.kind(s)
          case wall: Wall => wall.kind(s)
          case _ =>
        })
        play(state).tick should be > state.instance.tick
      })
    }
  }

  /** Changes random numbers and entity ids, as playing does. */
  private def changeRng(state: RunState): RunState = {
    val (_, rng) = state.instance.rng()
    val (_, idSeq) = state.instance.idSeq()

    state.copy(instance = state.instance.copy(idSeq = idSeq, rng = rng))
  }

  /** Goes down by the first way of each area. Returns where the player arrived and everything in the areas, without ids. */
  private def descend(state: RunState,
                      before: RunState => RunState = identity
                     ): List[(SiteId, Location, List[String])] = {
    val conduits = state.game.world.conduits.values.toList filter (_.source == state.game.area)

    conduits sortBy (_.id.value) match {
      case Nil => Nil
      case conduit :: _ =>
        val next = ChangeArea(conduit.target, Some(conduit.id))(before(state))
        val s = next.instance
        val player = next.game.player
        val contents = s.entities.values.toList collect {
          case x: Creature if x.id != player => s"${x.location} ${x.kind}"
          case x: Item if x.container != player => x.container(s) match {
            case container: Locatable => s"${container.location} ${x.kind}"
            case _ => s"${x.kind}"
          }
          case x: Terrain => s"${x.location} ${x.kind}"
          case x: Wall => s"${x.location} ${x.kind}"
        }

        (conduit.target, player(s).location, contents.sorted) :: descend(next, before)
    }
  }

  private def play(state: RunState): State = {
    ((0 until 10) foldLeft state) ((state, _) => GameAction(PassAction)(state)._1).instance
  }

  private def expected(state: RunState): String = {
    val game = EndGame(state)

    GameSave.format.writes(GameSave(game)).toString
  }
}
