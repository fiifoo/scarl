package game

import io.github.fiifoo.scarl.game.{GameState, LoadGame => Load}
import io.github.fiifoo.scarl.world.WorldAssets
import models.GameSave
import play.api.libs.json.JsValue

/**
  * Saves refer to game data by ids, so a save made with older game data loads as long as the ids it uses still exist.
  */
object LoadGame {

  def apply(assets: WorldAssets)(json: JsValue): GameState = {
    val data = GameSave.format.reads(json).get

    Load(data.state.copy(world = data.state.world.copy(
      assets = assets
    )))
  }
}
