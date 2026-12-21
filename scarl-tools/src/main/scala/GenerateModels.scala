import java.nio.charset.StandardCharsets.UTF_8
import java.nio.file.{Files, Paths}

import models.admin.Models

/**
  * Writes the admin model description (built with runtime reflection over the engine types) to a JSON file.
  */
object GenerateModels {

  def main(args: Array[String]): Unit = {
    val target = Paths.get(args.headOption getOrElse "scarl-admin/public/models.json")
    val json = Models.writes.writes(Models()).toString

    Option(target.getParent) foreach (Files.createDirectories(_))
    Files.write(target, json.getBytes(UTF_8))

    println(s"Wrote $target")
  }
}
