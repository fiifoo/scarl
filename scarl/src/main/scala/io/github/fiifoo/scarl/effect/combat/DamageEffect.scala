package io.github.fiifoo.scarl.effect.combat

import io.github.fiifoo.scarl.core.State
import io.github.fiifoo.scarl.core.effect.{Effect, EffectResult}
import io.github.fiifoo.scarl.core.entity.{CreatureId, Selectors}
import io.github.fiifoo.scarl.core.mutation.CreatureDamageMutation

case class DamageEffect(target: CreatureId,
                        amount: Int,
                        parent: Option[Effect] = None
                       ) extends Effect {

  def apply(s: State): EffectResult = {
    val creature = target(s)
    val damage = creature.damage + amount
    val health = Selectors.getCreatureStats(s)(target).health.max

    val mutation = CreatureDamageMutation(target, damage)

    // Damage may already exceed health of a living creature, if equipment increasing health was removed.
    if (!creature.dead && damage >= health) {
      EffectResult(mutation, DeathEffect(target, target(s).location, Some(this)))
    } else {
      EffectResult(mutation)
    }
  }
}
