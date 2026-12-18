// Grader: fixed sequence of 500 pieces, prints lines cleared by the bot.
const T = require('./core.js');
const bot = require('./bot.js');
const SEED = 20260101, N = 500;
const seq = T.sequence(SEED, N);
const board = T.newBoard();
let lines = 0, placed = 0, over = false;
for (let i = 0; i < N; i++) {
  const move = bot.choose(board, seq[i], seq[i + 1] || null);
  if (!move) { over = true; break; }
  const cells = T.ROTS[seq[i]][move.rot];
  const y = T.dropY(board, cells, move.x);
  if (y < 0) { over = true; break; }
  T.lock(board, cells, move.x, y);
  lines += T.clearLines(board);
  placed++;
}
console.log(`pieces=${placed}/${N} gameover=${over}`);
console.log(`LINES: ${lines}`);
