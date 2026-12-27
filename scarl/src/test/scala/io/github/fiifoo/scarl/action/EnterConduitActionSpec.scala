package io.github.fiifoo.scarl.action

import io.github.fiifoo.scarl.action.validate.ActionValidator
import io.github.fiifoo.scarl.core.State
import io.github.fiifoo.scarl.core.entity.CreatureId
import io.github.fiifoo.scarl.core.geometry.Location
import io.github.fiifoo.scarl.core.test_assets.TestCreatureFactory
import io.github.fiifoo.scarl.core.world.ConduitId
import org.scalatest.flatspec.AnyFlatSpec
import org.scalatest.matchers.should.Matchers

class EnterConduitActionSpec extends AnyFlatSpec with Matchers {

  "EnterConduitAction" should "be valid only at an entrance of the area" in {
    val creature = CreatureId(1)
    val s = TestCreatureFactory.generate(State())
    val here = creature(s).location
    val elsewhere = Location(here.x + 1, here.y)

    val entrances = Map(ConduitId(1) -> here, ConduitId(2) -> elsewhere)
    val state = s.copy(conduits = State.Conduits(entrances = entrances))

    ActionValidator(state, creature, EnterConduitAction(ConduitId(1))) should ===(true)
    ActionValidator(state, creature, EnterConduitAction(ConduitId(2))) should ===(false)
    ActionValidator(state, creature, EnterConduitAction(ConduitId(3))) should ===(false)
  }
}
