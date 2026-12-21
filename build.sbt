import org.scalajs.linker.interface.ModuleKind
import sbtcrossproject.CrossPlugin.autoImport.{CrossType, crossProject}

ThisBuild / version := "0.1"
ThisBuild / scalaVersion := "2.13.18"
ThisBuild / scalacOptions := Seq(
  "-unchecked",
  "-deprecation",
  // Newer 2.13 lint that the 2019 code base predates.
  "-Wconf:msg=Implicit definition should have explicit type:s",
)

val playJsonVersion = "3.0.6"
val scalatestVersion = "3.2.20"

// Game engine. Pure Scala, compiled for the browser (JS) and for the JVM (used only by scarl-tools).
lazy val scarl = crossProject(JSPlatform, JVMPlatform)
  .crossType(CrossType.Pure)
  .in(file("scarl"))
  .settings(
    name := "scarl",
    libraryDependencies += "org.scalatest" %%% "scalatest" % scalatestVersion % Test,
  )

// Browser entry point: JSON formats, game loop and the API exported to the frontends.
lazy val web = project
  .in(file("scarl-web"))
  .enablePlugins(ScalaJSPlugin)
  .dependsOn(scarl.js)
  .settings(
    name := "scarl-web",
    libraryDependencies += "org.playframework" %%% "play-json" % playJsonVersion,
    libraryDependencies += "org.scalatest" %%% "scalatest" % scalatestVersion % Test,
    scalaJSLinkerConfig ~= (_.withModuleKind(ModuleKind.ESModule)),
    Compile / fastLinkJS / scalaJSLinkerOutputDirectory := baseDirectory.value / "target" / "js",
    Compile / fullLinkJS / scalaJSLinkerOutputDirectory := baseDirectory.value / "target" / "js",
  )

// JVM-only build tools. Generates the admin model description, which relies on runtime reflection.
lazy val tools = project
  .in(file("scarl-tools"))
  .dependsOn(scarl.jvm)
  .settings(
    name := "scarl-tools",
    libraryDependencies += "org.playframework" %% "play-json" % playJsonVersion,
    libraryDependencies += "org.scala-lang" % "scala-reflect" % scalaVersion.value,
  )

lazy val root = project
  .in(file("."))
  .aggregate(scarl.js, scarl.jvm, web, tools)
  .settings(
    name := "scarl-root",
    publish / skip := true,
  )
