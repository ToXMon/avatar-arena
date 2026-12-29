# How the mobile controls were designed

Sun Court is played on a phone, in a portrait or landscape browser, with zero installs.
This note is the research behind the touch design in builds 7-9, and the honest list of
what the platform allowed and what it didn't.

## The hard platform limit

The engine (orc-blood) hands the game **one finger**. We verified this directly in
build 8: when a second finger touches the screen while the first is held, no second
input ever reaches the game. That kills the classic two-thumb layout (left thumb =
stick, right thumb = jump button) at the root: an on-screen jump button can never be
held at the same time as the stick, no matter where it sits.

So the design space is: what is the best game feel extractable from exactly one
continuous thumb?

## What the best one-thumb games do

**Subway Surfers (SYBO, 1.8B+ downloads).** The whole game runs on four swipes: left,
right, up (jump), down (roll). The character always runs on his own; the player never
"drives" forward. Two details worth stealing:

- *Input buffering:* a second swipe made in rapid succession queues and fires the
  moment the first action completes (subwaysurfersmod.org, "How to Play" guide).
  The player mashes; the game absorbs it.
- *Jump-cancel:* swiping up then immediately down aborts the jump arc mid-air
  (same source). The gesture vocabulary is tiny, but combining two gestures on one
  thumb still produces expert-level play.

*Sources:* [Poki - Subway Surfers](https://poki.com/en/g/subway-surfers),
[Subway Surfers how-to-play guide](https://subwaysurfersmod.org/how-to-play/),
[Tyrbo, "How to Make a Game Like Subway Surfers"](https://www.tyrbo.ai/blog/how-to-make-a-game-like-subway-surfers)
("left, right, up, down: that is the whole control scheme, and yet the game holds
players"; three lanes is the sweet spot because every row of obstacles becomes "a
quick question with one or two right answers").

**Where the thumb lives.** Steven Hoober's field study (1,333 observations of people
using phones in public) found 49% hold the phone one-handed and tap with that thumb,
36% cradle it and tap with the other hand's thumb, and only 15% use two thumbs
([UX/UI Principles, Thumb Zone Optimization](https://uxuiprinciples.com/en/principles/thumb-zone-optimization),
[Parachute Design, "The Thumb Zone"](https://parachutedesign.ca/blog/thumb-zone-ux/)).
The comfortable "green zone" is the bottom of the screen and the lower corners; the
top is the stretch zone. Game UX writeups draw the same conclusion:
the most-pressed area of the screen should be the most reachable
([GameDesign.gg, Mobile Game UX](https://gamedesign.gg/articles/mobile-game-ux-design/)),
and one-handed portrait play is a smaller ask of the player's context than a
two-handed landscape game.

**The takeaway for an arena game with one thumb:** put *no* fixed buttons on screen at
all. The whole lower screen is the control surface; the game does the travel; the
thumb does the judgment.

## How Sun Court applies it (build 9)

| Research finding | What we shipped |
| --- | --- |
| The runner moves on his own (Subway Surfers) | After a touch, the courier runs to the next lit pad himself. The travel decision is deleted. |
| The thumb lives in the green zone, bottom of screen | Touch anywhere on the court. The stick is wherever your thumb lands, not a fixed widget. |
| Tiny gesture vocabulary, combined (swipe + jump-cancel) | Two gestures only: lean (continuous analog steering) and tap (jump). |
| Short, snappy jump so lane changes still read | TAP_STEPS = 12: a tap jump covers a fixed, short arc so you can hop a beam without overshooting the pad. |
| Input buffering absorbs mashing | Next on the list (build 10): a jump press made a few frames early still fires on landing. |
| 49% of play is genuinely one-handed | Nothing on the HUD needs a second finger. Keyboard still works (WASD + space) and switches assist off. |

The one thing we did *not* ship is a second on-screen button, because the platform
makes that button decorative. Build 9's answer to "move and jump fight each other" is
to remove the move-and-jump *simultaneity*: while you hold, you are steering; the
jump is a tap on the same thumb, and the courier's auto-run means you are usually
already pointed at the next pad.

## Next-level options (build 10 shortlist)

1. **Flick-up-to-jump** on the stick: a fast upward flick of the held thumb jumps
   without lifting, so dodge-and-jump becomes one continuous gesture.
2. **Jump buffering + coyote time** (Subway Surfers' buffer, standard platformer
   lore): taps land within a small forgiveness window.
3. **Assist toggle:** pros can switch the auto-run off for the two-thumb dream on a
   tablet, or full manual on keyboard.
4. **Readable feedback on jump:** a ring burst under the courier's feet the frame the
   tap registers, so the game visibly acknowledges the input even when the jump
   itself is tiny.
