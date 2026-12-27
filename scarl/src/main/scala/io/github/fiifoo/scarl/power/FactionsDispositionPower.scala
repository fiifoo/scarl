package io.github.fiifoo.scarl.power

import io.github.fiifoo.scarl.core.State
import io.github.fiifoo.scarl.core.creature.Faction.Disposition
import io.github.fiifoo.scarl.core.creature.FactionId
import io.github.fiifoo.scarl.core.effect.Effect
import io.github.fiifoo.scarl.core.entity.Power.Resources
import io.github.fiifoo.scarl.core.entity._
import io.github.fiifoo.scarl.effect.area.FactionDispositionEffect

/**
  * Sets the disposition between two given factions, whoever uses the power. For example when a creature dies, which
  * uses the power on itself.
  */
case class FactionsDispositionPower(description: Option[String] = None,
                                    resources: Option[Resources] = None,
                                    faction: FactionId,
                                    target: FactionId,
                                    disposition: Disposition,
                                   ) extends CreaturePower {
  def apply(s: State, creature: CreatureId, user: Option[CreatureId]): List[Effect] = {
    List(
      FactionDispositionEffect(this.faction, this.target, Some(this.disposition)),
      FactionDispositionEffect(this.target, this.faction, Some(this.disposition)),
    )
  }
}
