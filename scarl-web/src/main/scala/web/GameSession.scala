package web

import game.{CreateGame, SaveGame}
import io.github.fiifoo.scarl.game.api.InMessage
import io.github.fiifoo.scarl.game.{CalculateBrains, RunState}
import io.github.fiifoo.scarl.world.{WorldAssets, WorldId}
import models.json.{ReadInMessage, WriteOutMessage}
import play.api.libs.json.{JsValue, Json}

import scala.annotation.tailrec
import scala.scalajs.js
import scala.scalajs.js.annotation.JSExport

/**
  * One running game. Replaces the old server side GameInstance: same message loop, but out messages go to the
  * emit callback (a JSON array string per batch, as the WebSocket used to send them).
  */
class GameSession(assets: WorldAssets,
                  save: Option[JsValue],
                  world: WorldId,
                  emit: js.Function1[String, Unit],
                  seed: Option[Int] = None
                 ) {

  private val saveGame = new SaveGame
  private var state: RunState = CreateGame(assets, save, world, seed)
  state = this.sendMessages(state)

  @JSExport
  def receive(json: String): Unit = {
    if (!state.ended) {
      this.applyMessage(ReadInMessage(Json.parse(json)))
    }
  }

  @JSExport
  def ended: Boolean = state.ended

  @JSExport
  def save(): String = saveGame(state)

  @tailrec
  private def applyMessage(message: InMessage): Unit = {
    val (nextState, nextMessage) = message.apply(state)

    state = nextState
    state = this.sendMessages(state)

    // Brains are evaluated here, after the turn result has already been posted to the UI.
    state.brains foreach (brains => {
      state = CalculateBrains.commit(state, brains)
      state = state.copy(brains = None)
    })

    if (nextMessage.isDefined) {
      applyMessage(nextMessage.get)
    }
  }

  private def sendMessages(state: RunState): RunState = {
    if (state.outMessages.nonEmpty) {
      emit(WriteOutMessage(state.outMessages.reverse).toString)

      state.copy(outMessages = Nil)
    } else {
      state
    }
  }
}
