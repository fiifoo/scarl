import game.{CreateGame, LoadGame, SaveGame}
import io.github.fiifoo.scarl.game.{ChangeArea, EndGame, RunState}
import models.GameSave
import org.scalatest.matchers.should.Matchers
import org.scalatest.wordspec.AnyWordSpec
import play.api.libs.json.Json
import web.ScarlApi

import scala.scalajs.js

class SaveGameSpec extends AnyWordSpec with Matchers {
  private val fs = js.Dynamic.global.process.getBuiltinModule("fs")
  private val dataDir = if (fs.existsSync("data/data.json").asInstanceOf[Boolean]) "data" else "../data"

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
  }

  private def expected(state: RunState): String = {
    val game = EndGame(state)

    GameSave.format.writes(GameSave(game, game.hashCode)).toString
  }
}
