import game.{CreateGame, LoadGame, SaveGame}
import io.github.fiifoo.scarl.area.AreaId
import io.github.fiifoo.scarl.core.world.GoalId
import io.github.fiifoo.scarl.game.api.WorldInfo
import io.github.fiifoo.scarl.game.{ChangeArea, EndGame, RunState}
import io.github.fiifoo.scarl.world.{RegionId, SiteId, WorldId}
import org.scalatest.matchers.should.Matchers
import org.scalatest.wordspec.AnyWordSpec
import play.api.libs.json.Json
import web.ScarlApi

import scala.scalajs.js

class CampaignSpec extends AnyWordSpec with Matchers {
  private val fs = js.Dynamic.global.process.getBuiltinModule("fs")
  private val dataDir = if (fs.existsSync("data/data.json").asInstanceOf[Boolean]) "data" else "../data"

  private def readFile(name: String): String = fs.readFileSync(s"$dataDir/$name", "utf8").asInstanceOf[String]

  private val assets = ScarlApi.buildAssets(readFile("data.json"), readFile("simulations.json"))
  private val start = CreateGame(assets, None, WorldId("campaign"))

  private def arrive(state: RunState): RunState = {
    val conduit = state.game.world.conduits.values.find(_.source == state.game.area).get

    ChangeArea(conduit.target, Some(conduit.id))(state)
  }

  "Campaign" must {
    "arrive to a different ship if system was warned" in {
      val warned = start.copy(game = start.game.copy(world = start.game.world.copy(
        goals = Set(GoalId("campaign/warned"))
      )))
      val area = AreaId("campaign/ship/arrival-warned")

      arrive(warned).game.world.usedAreas should contain(area)
      arrive(start).game.world.usedAreas should not contain area
    }

    "have only its own regions" in {
      val regions = WorldInfo(arrive(start)).regions.keySet

      regions should contain(RegionId("scippe/dice/entrance"))
      regions should not contain RegionId("iridan/underground")
    }

    "generate all landing sites" in {
      List("scippe/dice/shuttle", "scipoi/unfinished-mine/shuttle") foreach (site => {
        ChangeArea(SiteId(site))(arrive(start)).game.area shouldBe SiteId(site)
      })
    }

    "write save which can be loaded" in {
      val state = arrive(start)
      val json = (new SaveGame)(state)

      LoadGame(assets)(Json.parse(json)).hashCode shouldBe EndGame(state).hashCode
    }
  }
}
