# Verifying a tiny puzzle game: exhaustive search instead of guesswork

Prism Relay is a browser puzzle about three beams and linked mirrors. The objective sounds simple: connect each numbered light emitter to its own receiver. The twist is that a letter is a *group* of mirrors. Turning A flips all A mirrors simultaneously. A change that fixes beam 1 can break beam 3.

The challenge of making this game was not merely tracing light; it was ensuring each puzzle was genuinely solvable, had one winning arrangement, and displayed an honest par. This article describes the actual implementation and test method. The materials were prepared with AI assistance; they describe the code, not a personal experience or independent user study.

## A board is a small deterministic program

Each board is seven rows of seven characters. A dot means an empty cell. A lowercase letter denotes a slash mirror, an uppercase letter denotes a backslash mirror. Case changes initial orientation, not group identity.

For a beam entering from the left, (dx, dy) starts at (1, 0). A slash maps the direction to (-dy, -dx); a backslash maps it to (dy, dx). At every cell the beam advances one grid unit and reflects only if it meets a mirror.

A group is represented by one bit:

```js
const bit = 1 << (group.charCodeAt(0) - 97);
const slash = (cell === group) !== Boolean(mask & bit);
[dx, dy] = slash ? [-dy, -dx] : [dy, dx];
```

That makes simultaneous updates deterministic and undo trivial: the game records the previous mask. Clicking the same switch twice always restores the prior state. Beams are independent in computation, but share the same mask; crossings do not collide.

The tracer records position *and direction* in a set. A repeated state indicates a loop, and tracing returns without hanging. Checking position alone would incorrectly label a beam that revisits a cell from a different direction as a loop.

## Why one winning state matters

The win check compares each beam's exit coordinate to that beam's target coordinate. Merely checking three occupied receivers is insufficient: two beams could reach swapped targets.

With at most seven switch groups, there are at most 128 configurations. It costs very little to enumerate all of them. The test scans every mask, retains those with three matching exits, and demands precisely one solution. An untouched board must never already be solved.

For each of our original fixtures, the count is:

| Level | Groups | Configurations tested | Winning configurations | Par |
|---|---:|---:|---:|---:|
| First light | 2 | 4 | 1 | 2 |
| Crossed paths | 3 | 8 | 1 | 3 |
| Shared fate | 4 | 16 | 1 | 3 |
| Three-way split | 5 | 32 | 1 | 4 |
| Glass maze | 6 | 64 | 1 | 5 |
| Final spectrum | 7 | 128 | 1 | 6 |
| **Total** | | **252** | **6** | |

The Node test verifies all 252 cases and checks additionally that flipping twice restores every state, that exactly one bit changes, and that swapping two receiver labels does not win at the known solution.

Because every move changes exactly one bit, the minimum number of moves from the original mask zero to the unique solution equals the number of set bits in that solution. This proves the displayed par without a separate heuristic search. Undo and reset are navigation aids, not hidden moves.

## Why a single HTML file?

The renderer uses SVG paths for the beams, number labels on emitters and receivers, and native buttons for switches. There are no asset requests or external scripts. It can be copied, opened offline, or served as a static page.

The engine lives in its own script block; the Node test loads that exact block from the distributable HTML rather than maintaining a second implementation. The browser test drives the actual controls and checks the matched count, move count, campaign completion and layout width.

## Limits and next steps

Exhaustive search establishes solvability and minimum move count; it does not prove that the game is fun or that the puzzles have an ideal difficulty curve. Six boards are a defined campaign, not an infinite generator. Player feedback would guide additional puzzles and accessibility improvements.

Similar projects exist, including [Light Lab](https://puzzgame.itch.io/light-lab), [Laser Loom](https://zerosarcade.com/games/laser-loom/) and [Laser Grid](https://newindiegame.com/game/laser-grid). The distinct focus here is coupled groups plus three matched beams, not a claim of genre originality or established demand.

[Return to the game and test instructions](../README.md).
