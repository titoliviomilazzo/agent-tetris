# agent-tetris

Playable Tetris (`index.html`, press B to toggle the auto-play bot) plus a bot that is scored offline.

- `core.js`: shared rules (board, rotations, line clears, seeded piece sequence)
- `bot.js`: bot heuristic
- `grade.js`: `node grade.js` plays a fixed 500-piece sequence and prints `LINES: n`
- `round.sh` / `edit.js`: helpers for the keep-or-revert improvement loop
- `PROGRESS.md`: log of every kept improvement
