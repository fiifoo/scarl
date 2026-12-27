# The Drowned Archive playtest briefing

Play the scenario "The Drowned Archive" of Scarl, a hard permadeath roguelike, through a text tool, and report how it went.
The purpose is to find out if the scenario can be won, where it hurts and what is fun. Play to win, as a careful and
experienced roguelike player would. The goal is told at the start: talk to whoever is there. After "Victory!" you are done.

Nobody has played this before you. Nothing is known of what is ahead, and nothing you may know of other scenarios of the game
is promised to hold here.

## How to play

Work in C:\Dev\scarl with the Bash tool. FILE and SEED are in your task.

    node tools/play.js FILE new SEED archive
    node tools/play.js FILE "explore; fight 60"
    node tools/play.js FILE help

Each call prints messages, status, map (x ruler on top, y on the left, you are @), creatures and items. The rest of the
commands of a call are skipped when something needs attention.

If your task says that you continue a game, do not use `new`. Read the notes of the previous player named in the task and
start with `look`, `me` and `inv`.

## Rules

- Do not read game data, source code, docs or files of other runs: nothing under data/, scarl/, scarl-web/, scarl-ui/,
  docs/, tools/, playtests/ (except this file) or user/play/ outside the folder of FILE. Only the output of the tool,
  its help and notes named in your task. The other briefing in playtests/ is about another scenario and is not for you.
- One life. Never copy, restore or edit the save. Do not start another game after dying.
- Do not change files of the project. Do not commit. If the tool misbehaves, work around it and report it.
- Keep your own scripts and notes in the folder of FILE. Others may play other files at the same time. Leave them alone.
- No scripts or loops which play without you looking at the results.
- With enemies near, look at each result before deciding the next move. One attack per call when it matters.
- One call of the game at a time: never several in the same message, nor several in the same shell command.
- Stop when you die, win, reach the point given in your task, or have made about 450 tool calls, unless your
  task has another limit. The status shows the count, including earlier players of the same game. Do not give up before
  that because the situation looks bad. If you stop alive, say so.

## The tool

- `help` lists all commands. `me` shows your stats, `inv` what you carry, `do` what can be done here and next to you, `info`
  what is known of something in sight.
- Map: # wall, . floor, + closed door, / open door, ~ something which can't be walked on. Letters are creatures.
- Health does not regenerate, energy does. `heal` uses the medkit, which is never used up but takes energy and materials.
- The number of `fight` is a limit of HP, not of attacks. One attack is `hit <id>` or `shoot <id>`.
- Use ids with `equip` and `recycle`, not names.
- `explore` lists things but does not take them. Some ways lead only one way: look around before you leave.

## Report

Write it to report.md in the folder of FILE, and give the same as your final message. Concise, only facts from the output
of the tool, guesses marked as guesses.
1. Outcome: areas in order with action count, HP and materials on arrival. Cause of death or state at the end. Total
   actions.
2. Decisions and moments that decided the run.
3. Materials: number of heals, missiles and pickups, and components used and on what. HP lost and kills in each area.
4. Equipment found and crafted, what mattered.
5. Balance: what felt too strong, too weak, unfair, tedious or fun.
6. New things you learned about the game which are not in this briefing, and things in it that were wrong. Quote the output
   of the tool for each.
7. Your mistakes, problems with the tool and possible bugs with the exact output.
8. What you would do differently with another try.

If another player continues your game, also write notes.md to the same folder, at most 30 lines: what you learned beyond
this briefing, what is unexplored, where the stairs are, your stats and equipment, commands which were hard to find and what you were
planning.
