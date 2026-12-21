import io.github.fiifoo.scarl.core.State
import io.github.fiifoo.scarl.core.entity.CreatureId
import io.github.fiifoo.scarl.game.{GameState, GenerateGame, LoadGame}
import io.github.fiifoo.scarl.world.{SiteId, WorldState}
import models.json.JsonWorldState
import org.scalatest.matchers.should.Matchers
import org.scalatest.wordspec.AnyWordSpec
import web.ScarlApi

import scala.scalajs.js

class JsonWorldStateSpec extends AnyWordSpec with Matchers {
  private val fs = js.Dynamic.global.process.getBuiltinModule("fs")

  // Node runs from the build root or from this project, depending on the sbt setup.
  private val dataDir = if (fs.existsSync("data/data.json").asInstanceOf[Boolean]) "data" else "../data"

  private def readFile(name: String): String = fs.readFileSync(s"$dataDir/$name", "utf8").asInstanceOf[String]

  val assets = ScarlApi.buildAssets(readFile("data.json"), readFile("simulations.json"))
  val world = createWorld()

  "JsonWorldState" must {
    "read and write WorldState" in {
      val json = JsonWorldState.worldStateFormat.writes(world)
      val loaded = JsonWorldState.worldStateFormat.reads(json).get
      val result = LoadGame(GameState(
        area = SiteId(""),
        player = CreatureId(0),
        world = loaded.copy(
          assets = assets
        )
      )).world

      world.hashCode shouldBe result.hashCode
    }
  }

  private def createWorld(): WorldState = {
    val world = assets.worlds.values.head
    val area = world.start
    val character = world.characters.head

    val worldState = GenerateGame(assets, world, character).world
    val instanceState = worldState.states(area)

    worldState.copy(
      states = worldState.states + (area -> instanceState.copy(
        tmp = State.Temporary()
      ))
    )
  }
}
