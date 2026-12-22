package game

import io.github.fiifoo.scarl.core.State
import io.github.fiifoo.scarl.core.geometry.Location
import io.github.fiifoo.scarl.game.area.MapLocation
import io.github.fiifoo.scarl.game.{EndGame, GameState, RunState}
import io.github.fiifoo.scarl.world.SiteId
import models.json.{JsonGameState, JsonMapLocation, JsonState}
import play.api.libs.json.{JsObject, JsString, Json, Writes}

/**
  * Writes saves of one game. Result is same as writing GameSave with its format, but JSON of areas which have not
  * changed since the previous save (all the areas player is not in) is reused.
  */
class SaveGame {

  private val states = new SaveGame.AreaCache[State](JsonState.stateFormat)
  private val maps = new SaveGame.AreaCache[Map[Location, MapLocation]](JsonMapLocation.mapLocationMapFormat)

  def apply(state: RunState): String = {
    val game = EndGame(state)

    s"""{"state":${this.write(game)},"checkHashCode":${game.hashCode}}"""
  }

  private def write(game: GameState): String = {
    val base = JsonGameState.gameStateFormat.writes(game.copy(
      maps = Map(),
      world = game.world.copy(states = Map())
    )).as[JsObject]

    val world = SaveGame.write(base.value("world").as[JsObject], Map("states" -> this.states.write(game.world.states)))

    SaveGame.write(base, Map("maps" -> this.maps.write(game.maps), "world" -> world))
  }
}

object SaveGame {

  /** Writes object using already written JSON for given fields. */
  private def write(obj: JsObject, written: Map[String, String]): String = {
    (obj.fields map (field => {
      val (key, value) = field

      s"${Json.stringify(JsString(key))}:${written.getOrElse(key, Json.stringify(value))}"
    })).mkString("{", ",", "}")
  }

  private class AreaCache[T <: AnyRef](writes: Writes[T]) {
    private var cache: Map[SiteId, (T, String)] = Map()

    /** Same format as in JsonBase.mapFormat. */
    def write(areas: Map[SiteId, T]): String = {
      this.cache = areas map (area => {
        val (id, value) = area
        val json = this.cache.get(id) collect {
          case (previous, json) if previous eq value => json
        } getOrElse {
          s"""[${Json.stringify(JsString(id.value))},${Json.stringify(this.writes.writes(value))}]"""
        }

        id -> (value, json)
      })

      (areas.keys map (this.cache(_)._2)).mkString("[", ",", "]")
    }
  }

}
