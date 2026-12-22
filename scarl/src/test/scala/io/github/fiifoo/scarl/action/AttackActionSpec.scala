package io.github.fiifoo.scarl.action


import io.github.fiifoo.scarl.action.test_assets.TestAttackTactic
import io.github.fiifoo.scarl.core.entity.CreatureId
import io.github.fiifoo.scarl.core.mutation.RemoveEntitiesMutation
import io.github.fiifoo.scarl.core.test_assets.TestCreatureFactory
import io.github.fiifoo.scarl.core.{RealityBubble, State}
import org.scalatest._
import org.scalatest.flatspec.AnyFlatSpec
import org.scalatest.matchers.should.Matchers

import scala.Ordering.Double.TotalOrdering

class AttackActionSpec extends AnyFlatSpec with Matchers {

  "AttackAction" should "damage creatures" in {
    var s = TestCreatureFactory.generate(State(), 2, TestCreatureFactory.create(health = 1000, behavior = TestAttackTactic))

    var damage1 = 0.0
    var damage2 = 0.0

    s = RealityBubble(s).get.state
    CreatureId(1)(s).damage should ===(damage1)
    CreatureId(2)(s).damage should be > damage2
    damage2 = CreatureId(2)(s).damage

    s = RealityBubble(s).get.state
    CreatureId(1)(s).damage should be > damage1
    CreatureId(2)(s).damage should ===(damage2)
    damage1 = CreatureId(1)(s).damage

    s = RealityBubble(s).get.state
    CreatureId(1)(s).damage should ===(damage1)
    CreatureId(2)(s).damage should be > damage2
  }

  it should "kill creature" in {
    val c1 = TestCreatureFactory.create(health = 1, behavior = TestAttackTactic)
    val c2 = TestCreatureFactory.create(health = 1000, behavior = TestAttackTactic)
    var s = TestCreatureFactory.generate(TestCreatureFactory.generate(State(), 1, c1), 1, c2)

    s = RealityBubble(s).get.state // damage to CreatureId(2)
    s.entities.size should ===(2)
    s = RealityBubble(s).get.state // damage to CreatureId(1) killing it
    s = RemoveEntitiesMutation()(s)
    s.entities.size should ===(1)
    s.entities.get(CreatureId(1)).isEmpty should ===(true)
    s.entities.get(CreatureId(2)).isEmpty should ===(false)
  }

}
