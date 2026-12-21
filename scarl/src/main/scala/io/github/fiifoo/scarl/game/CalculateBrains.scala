package io.github.fiifoo.scarl.game

import io.github.fiifoo.scarl.core.ai.Brain
import io.github.fiifoo.scarl.core.mutation.BrainsMutation
import io.github.fiifoo.scarl.world.SiteId

object CalculateBrains {

  /**
    * Brains are calculated from the state snapshot taken when the calculation is created, but evaluated lazily
    * only when committed. This lets the caller send turn results to the player before spending time on AI.
    */
  class Calculation(calculate: () => Iterable[Brain], val area: SiteId) {
    lazy val calculations: Iterable[Brain] = calculate()
  }

  def apply(state: RunState): Calculation = {
    val instance = state.instance

    new Calculation(() => {
      instance.factions.brains.values map (brain => {
        val (random, _) = instance.rng() // All brains will have same seed and state rng is not updated. Might be problem.

        brain(instance, random)
      })
    }, state.game.area)
  }

  def commit(state: RunState, calculation: Calculation): RunState = {
    if (state.game.area != calculation.area) {
      state
    } else {
      val result = calculation.calculations

      state.copy(
        instance = BrainsMutation((result map (brain => brain.faction -> brain)).toMap)(state.instance)
      )
    }
  }
}
