# Sun Court

![Sun Court title screen](shots/title.jpg)

**Play it: https://toxmon.github.io/avatar-arena/ · Repo: https://github.com/ToxMon/avatar-arena**

A 3D browser game built entirely through text messages. One player on an iPhone, one
AI assistant (Fo, a Wajo AI executive assistant), and a two-day loop of *complain →
code → check → ship*. No keyboard was harmed: the game was designed, tuned and
debugged without its builder ever touching a build machine by hand.

Light the four pads. Jump the beams. Four rounds, MORNING through NIGHT, each one
sweeping the court faster and from one more direction.

## Screenshots

| | |
| --- | --- |
| ![Afternoon round](shots/afternoon.jpg) | ![Night round](shots/night.jpg) |
| ![A fall, and the court's opinion of it](shots/lose.jpg) | ![The court lit](shots/win.jpg) |

## The story, honestly told

The first five builds happened before this repo existed (an arena sandbox, a courier,
the beams). The repo opens at **build 6**, and from there every build has one thing in
common: it started as a text message.

| Build | What shipped | The text that asked for it |
| --- | --- | --- |
| 6 | Face-textured courier, engine checks green, first web bundle | *(the avatar plan: put my face on him)* |
| 7 | One-finger touch controls (hold to run, tap to jump), mobile-ready page | "i can't play on mobile it says I need a keyboard" |
| 8 | World-space stick: touch anywhere on the court, a ring grows under your finger, lean that stick to steer | "Upgrade the touch controls it's a little difficult to maneuver. There should be control on the screen to help." |
| 9 | The courier runs to the next lit pad on his own; lean only to dodge; short tap jumps (TAP_STEPS 12); streak counter + best streak records; a light word for each fall | "still too hard to play the controls on mobile... hard to corridnate Moving and jumping. Also use will wright reference to really make this game sticky and addictive to play" |

![How a text becomes a shipped build](shots/build-journey.png)

## How the mobile controls were designed

There is a hard platform limit: the engine hands the game **one finger**. A second
finger never reaches the game, which makes the classic two-thumb layout (stick + jump
button) impossible, and makes an on-screen jump button decorative. Build 9's answer
borrows the pattern that made Subway Surfers playable by 1.8 billion people: the
character moves on his own, the thumb only judges. Full research, sources and the
build-10 shortlist (flick-up-to-jump, input buffering) live in
[docs/controls-research.md](docs/controls-research.md).

## Making it sticky (Will Wright)

Build 9's stickiness layer (streak counter, best-streak records, the per-fall teases,
nested pad < beam < round < court loops, auto-run as a manual skill floor) is mapped
straight to Will Wright's masterclass vocabulary - core loop, nested loops, failure
state, DDA, incentives, flow - with the build-10 checklist in
[docs/will-wright-notes.md](docs/will-wright-notes.md).

## Benchmarks: Sun Court vs Kevin's Voidlight

Kevin's [Voidlight: The Vigil](https://kevintngo.github.io/voidlight-vigil/) is the
friendly benchmark target (and the game that taught us how much a phone user feels a
heavy page). Both are third-person browser games on GitHub Pages.

| | Sun Court | Voidlight: The Vigil |
| --- | --- | --- |
| Total shipped web bundle | **13.6 MB** (46 files) | 1.4 MB of JS/CSS + a 170 MB model library on the server |
| Largest single asset | 2.5 MB (the whole game logic, one .wasm) | 6.5 MB (one pillar model); hero models 5.9 MB + 3.3 MB |
| Models in the library | a handful (head, coat, boots, terrace, isle...) | 73 models |
| First load on a phone | the whole game, once, ~13.6 MB | loads what the scene needs from that 170 MB library |

Two honest footnotes: Voidlight streams only what a scene needs, so its per-scene
download is smaller than 170 MB; and its engine is JS rather than a .wasm binary, so
the two first-load numbers are not apples-to-apples either. What the numbers do say:
Sun Court carries its entire world in about the size of one of Voidlight's medium
assets, and it renders in pure engine code rather than a payload of art.

## The engineering

- **Engine:** [orc-blood](https://github.com/TheOrcDev/orc-blood) (open source), programmed in **Blood**, a small strict language the engine checks.
- **The engine is untouchable.** A checksum gate fails any build where `engine/` differs from stock. Every feature we ever wanted to add at the engine layer had to be reinvented game-side - which is where the world-space stick (a ring drawn in screen space, mapped back through the camera with `ray_through`) came from.
- **Tests are scripted plays.** Seven `.play` files (again, edge, idle, lose, touch-jump, wall, win) replay deterministic games; `orc check` runs them all and fails on any deviation. Build 9 passed 7/7 with expected step counts intact.
- **Pipeline:** `orc check` → `orc publish` → git worktree on `gh-pages` → GitHub Pages. Shipped from a phone thread, mid-conversation.
- **Code size:** the whole game is ~14 KB of Blood in `game/game.blood` + `game/hud.blood` + `game/picture.blood`.

## The avatar

The courier wears the player's face: build 6 mapped a face texture onto his head
(`assets/head.glb`). The full 3D head is the next avatar milestone.

## Run it yourself

```
orc check          # run all seven scripted plays
orc publish        # build the web bundle into publish/
orc see --seed 7 --size 1280x720   # render a screenshot
```

Then serve `publish/` with any static server.

## Credits

- Engine and Blood language: [TheOrcDev/orc-blood](https://github.com/TheOrcDev/orc-blood)
- Game design, code and every build: Tolu Shekoni (ToxMon) with Fo (Wajo AI)
- Benchmark target with respect: Kevin's [Voidlight: The Vigil](https://kevintngo.github.io/voidlight-vigil/)
