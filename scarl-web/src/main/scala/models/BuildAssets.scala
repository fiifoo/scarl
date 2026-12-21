package models

import io.github.fiifoo.scarl.world.WorldAssets

object BuildAssets {

  def apply(data: Data, simulations: Simulations): WorldAssets = {
    WorldAssets(
      data.areas,
      data.catalogues,
      simulations.combatPower,
      data.communications,
      data.factions,
      data.goals,
      data.keys,
      data.kinds,
      data.progressions,
      data.recipes,
      data.regions,
      data.sites,
      data.spaceships,
      data.stellarBodies,
      data.templates,
      data.themes,
      data.transports,
      data.worlds
    )
  }
}
