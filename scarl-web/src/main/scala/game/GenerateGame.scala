package game

import io.github.fiifoo.scarl.core.math.Rng
import io.github.fiifoo.scarl.game.{GameState, GenerateGame => Generate}
import io.github.fiifoo.scarl.world.{WorldAssets, WorldId}

import scala.util.Random

object GenerateGame {

  val DefaultWorld: WorldId = WorldId("main")

  def apply(assets: WorldAssets, worldId: WorldId = DefaultWorld, seed: Option[Int] = None): GameState = {
    val rng = Rng(seed getOrElse Random.nextInt())
    val world = assets.worlds(worldId)
    val character = world.characters.head

    Generate(assets, world, character, rng)
  }
}
