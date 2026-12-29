# Making it sticky: notes from Will Wright, mapped to Sun Court

Study notes from Will Wright's masterclass workbook, read for Sun Court's next level.
Definitions below are quoted from the workbook's own terms chapter.

## The vocabulary that matters

> **core game loop** (n.) The repeating challenge or interaction progressing the
> player through objectives to eventually achieve the win condition.

> **nested game loops** (n.) A structure of game loops in which smaller challenges
> represent constituent parts of larger, more complex challenges.

> **failure state** (n.) The condition in which a player doesn't accomplish a stated
> challenge or objective. Usually found at the end of a game loop and accompanied by
> negative feedback.

> **Dynamic Difficulty Adjustment (DDA)** (n.) A game feature in which the system
> automatically raises or lowers the difficulty of the game to match the player's
> skill level moment by moment.

> **incentives** (n.) Elements of your game system which motivate player behavior and
> foster engagement in your game world.

> **flow state** (n.) A state of complete absorption in a task, characterized by a
> loss of time.

## What Sun Court already does (as of build 9)

- **Nested loops, four deep.** Light one pad < survive one beam sweep < clear one
  round (MORNING, AFTERNOON, DUSK, NIGHT) < light the whole court. Every tap serves
  the loop above it, which is exactly the nesting structure the workbook describes.
- **The failure state is fast and light.** A fall costs seconds, not progress, and
  lands with a written tease ("the beams remain undefeated", "that beam had your name
  on it"). Negative feedback with a wink keeps the restart from stinging; instant
  retry keeps the loop closed.
- **A visible skill ledger.** The streak counter (and best streak, kept across
  restarts) turns each pad into a chance to beat yourself. Wright's workbook treats
  progress display as motivation infrastructure; the streak is ours.
- **Assist as a skill floor.** Auto-run lowers the entry skill so the *real* game
  (timing beams) is reachable on minute one. That is a manual, one-knob version of
  the DDA idea: the system reduces the challenges a struggling player faces.

## The build-10 checklist (in his words, applied)

1. **Psychological incentives over material rewards.** The workbook: "rely on
   psychological incentives to motivate your player, rather than relying on material
   rewards like coins or points." For Sun Court: streak milestones with named titles,
   a nightly record board, and *discovery* ("offer your player a glimpse of a larger
   world they can access later") - a fifth pad that only appears on a high streak.
2. **Self-expression.** The workbook calls it "an equally underutilized reward."
   The courier already wears the player's face; next: a scarf or sash color the
   player picks, shown on the title screen.
3. **Flow.** The loop must sit at the edge of skill: rounds ramp, and the beam speed
   should scale with the player's last-round performance rather than a fixed table
   (true DDA).
4. **Enjoyable failure.** Keep falls cheap, keep the teases fresh, and never let the
   retry take more than a beat.
