// Auto-play bot. choose(board, type, nextType) -> { rot, x }
const T = typeof require !== 'undefined' ? require('./core.js') : window.Tetris;

// Baseline: put the piece as low as possible.
function holes(board) {
  let n = 0;
  for (let x = 0; x < T.W; x++) {
    let seen = false;
    for (let y = 0; y < T.H; y++) { if (board[y][x]) seen = true; else if (seen) n++; }
  }
  return n;
}
function score(board, lines, landY, cells) {
  return landY + Math.max(...cells.map(c => c[1])) - 8 * holes(board);
}

function choose(board, type, nextType) {
  let best = null;
  T.ROTS[type].forEach((cells, rot) => {
    const w = Math.max(...cells.map(c => c[0])) + 1;
    for (let x = 0; x + w <= T.W; x++) {
      const y = T.dropY(board, cells, x);
      if (y < 0) continue;
      const b = T.cloneBoard(board);
      T.lock(b, cells, x, y);
      const lines = T.clearLines(b);
      const s = score(b, lines, y, cells);
      if (!best || s > best.s) best = { s, rot, x };
    }
  });
  return best;
}
if (typeof module !== 'undefined') module.exports = { choose }; else window.Bot = { choose };
