package io.github.fiifoo.scarl.world

import io.github.fiifoo.scarl.area.AreaId
import io.github.fiifoo.scarl.area.template.TemplateId
import io.github.fiifoo.scarl.core.State
import io.github.fiifoo.scarl.core.math.Rng
import io.github.fiifoo.scarl.core.world.{ConduitId, GoalId}
import io.github.fiifoo.scarl.world.system.SolarSystem

import scala.util.hashing.MurmurHash3

case class WorldState(assets: WorldAssets = WorldAssets(),
                      conduits: Map[ConduitId, Conduit] = Map(),
                      goals: Set[GoalId] = Set(),
                      nextConduitId: Int = 1,
                      seed: Option[Int] = None, // missing from old saves
                      states: Map[SiteId, State] = Map(),
                      system: SolarSystem,
                      transports: Map[TransportId, RegionId] = Map(),
                      usedUniqueTemplates: Set[TemplateId] = Set(),
                      usedAreas: Set[AreaId] = Set(),
                      variants: Map[RegionId, Option[RegionVariantKey]] = Map(),
                     ) {

  /** Depends only on the seed of the game and the site, not on what the player does before arriving. */
  def siteRng(site: SiteId): Option[Rng] = {
    this.seed map (seed => Rng(MurmurHash3.stringHash(site.value, seed)))
  }
}
