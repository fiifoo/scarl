package web

import io.github.fiifoo.scarl.world.{WorldAssets, WorldId}
import models.admin.Summary
import models.{BuildAssets, Data, Simulations}
import play.api.libs.json.Json

import scala.scalajs.js
import scala.scalajs.js.annotation.JSExportTopLevel

/**
  * The API the frontends use. All data crosses the boundary as JSON strings; assets and sessions are opaque handles.
  */
object ScarlApi {

  @JSExportTopLevel("buildAssets")
  def buildAssets(data: String, simulations: String): WorldAssets = {
    BuildAssets(readData(data), readSimulations(simulations))
  }

  /**
    * Starts a new game in the given world (save null or undefined) or loads one. Throws if the save can't be read.
    * New games with the same seed are identical. Without a seed they are random.
    */
  @JSExportTopLevel("startGame")
  def startGame(assets: WorldAssets,
                save: js.UndefOr[String],
                world: String,
                emit: js.Function1[String, Unit],
                seed: js.UndefOr[Int] = js.undefined
               ): GameSession = {
    val json = save.toOption filter (_ != null) map Json.parse

    new GameSession(assets, json, WorldId(world), emit, seed.toOption)
  }

  @JSExportTopLevel("summary")
  def summary(data: String, simulations: String): String = {
    val summary = try {
      Summary(buildAssets(data, simulations))
    } catch {
      case _: Exception => Summary(valid = false)
    }

    summary.toJson.toString
  }

  @JSExportTopLevel("simulate")
  def simulate(data: String): String = {
    val simulations = Simulations(readData(data))

    Json.toJson(simulations)(Simulations.simulationsFormat).toString
  }

  private def readData(data: String): Data = Json.parse(data).as[Data](Data.dataReads)

  private def readSimulations(simulations: String): Simulations = {
    Json.parse(simulations).as[Simulations](Simulations.simulationsFormat)
  }
}
