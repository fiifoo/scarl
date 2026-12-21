package io.github.fiifoo.scarl.core.mutation

import io.github.fiifoo.scarl.core.State
import org.scalatest._
import org.scalatest.flatspec.AnyFlatSpec
import org.scalatest.matchers.should.Matchers

class TickMutationSpec extends AnyFlatSpec with Matchers {

  "TickMutation" should "mutate correctly" in {
    val tick = 5
    val initial = State()

    val mutated = TickMutation(tick)(initial)
    mutated.tick should ===(tick)
  }

}
