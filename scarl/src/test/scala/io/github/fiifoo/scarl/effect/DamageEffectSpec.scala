package io.github.fiifoo.scarl.effect

import io.github.fiifoo.scarl.core.State
import io.github.fiifoo.scarl.core.creature.Stats
import io.github.fiifoo.scarl.core.effect.EffectResult
import io.github.fiifoo.scarl.core.entity.CreatureId
import io.github.fiifoo.scarl.core.mutation.CreatureDamageMutation
import io.github.fiifoo.scarl.core.test_assets.TestCreatureFactory
import io.github.fiifoo.scarl.effect.combat.{DamageEffect, DeathEffect}
import org.scalatest._
import org.scalatest.flatspec.AnyFlatSpec
import org.scalatest.matchers.should.Matchers

class DamageEffectSpec extends AnyFlatSpec with Matchers {

  "DamageEffect" should "return damage mutation" in {
    val health = 10
    val damage = 1

    val s = TestCreatureFactory.generate(State(), 1, TestCreatureFactory.create(health = health))

    DamageEffect(CreatureId(1), damage)(s) should ===(EffectResult(
      CreatureDamageMutation(CreatureId(1), damage)))
  }

  it should "return death effect if damage exceeds creature health" in {
    val health = 5
    val damage = 5

    val s = TestCreatureFactory.generate(State(), 1, TestCreatureFactory.create(health = health))
    val creature = CreatureId(1)
    val creatureLocation = creature(s).location
    val effect = DamageEffect(creature, damage)

    effect(s) should ===(EffectResult(
      CreatureDamageMutation(creature, damage),
      DeathEffect(creature, creatureLocation, Some(effect))
    ))
  }

  it should "not return death effect if creature is already dead" in {
    val health = 10
    val initialDamage = 10
    val damage = 1

    val s = TestCreatureFactory.generate(State(), 1, TestCreatureFactory.create(health = health, damage = initialDamage, dead = true))

    DamageEffect(CreatureId(1), damage)(s) should ===(EffectResult(
      CreatureDamageMutation(CreatureId(1), initialDamage + damage)
    ))
  }

  it should "include equipment health" in {
    val creature = CreatureId(1)
    val initial = TestCreatureFactory.generate(State(), 1, TestCreatureFactory.create(health = 10))
    val s = initial.copy(cache = initial.cache.copy(
      equipmentStats = Map(creature -> Stats(health = Stats.Health(max = 5)))
    ))
    val lethal = DamageEffect(creature, 15)

    DamageEffect(creature, 14)(s) should ===(EffectResult(
      CreatureDamageMutation(creature, 14)
    ))
    lethal(s) should ===(EffectResult(
      CreatureDamageMutation(creature, 15),
      DeathEffect(creature, creature(s).location, Some(lethal))
    ))
  }

  it should "return death effect if living creature already had damage exceeding health" in {
    val creature = CreatureId(1)
    val s = TestCreatureFactory.generate(State(), 1, TestCreatureFactory.create(health = 10, damage = 12))
    val effect = DamageEffect(creature, 1)

    effect(s) should ===(EffectResult(
      CreatureDamageMutation(creature, 13),
      DeathEffect(creature, creature(s).location, Some(effect))
    ))
  }
}
