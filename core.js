// Shared Tetris rules. Used by index.html (browser), grade.js and bot.js (Node).
(function (root) {
  const W = 10, H = 20;
  const BASE = {
    I: [[0, 0], [1, 0], [2, 0], [3, 0]],
    O: [[0, 0], [1, 0], [0, 1], [1, 1]],
    T: [[0, 0], [1, 0], [2, 0], [1, 1]],
    S: [[1, 0], [2, 0], [0, 1], [1, 1]],
    Z: [[0, 0], [1, 0], [1, 1], [2, 1]],
    J: [[0, 0], [0, 1], [1, 1], [2, 1]],
    L: [[2, 0], [0, 1], [1, 1], [2, 1]],
  };
  const TYPES = Object.keys(BASE);

  function normalize(cells) {
    const mx = Math.min(...cells.map(c => c[0])), my = Math.min(...cells.map(c => c[1]));
    return cells.map(c => [c[0] - mx, c[1] - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  }
  // Unique rotations per piece type.
  const ROTS = {};
  for (const t of TYPES) {
    const seen = new Set(); ROTS[t] = [];
    let cells = normalize(BASE[t]);
    for (let r = 0; r < 4; r++) {
      const key = JSON.stringify(cells);
      if (!seen.has(key)) { seen.add(key); ROTS[t].push(cells); }
      cells = normalize(cells.map(([x, y]) => [-y, x]));
    }
  }

  const newBoard = () => Array.from({ length: H }, () => new Array(W).fill(0));
  const cloneBoard = b => b.map(r => r.slice());

  function collides(board, cells, x, y) {
    for (const [cx, cy] of cells) {
      const bx = x + cx, by = y + cy;
      if (bx < 0 || bx >= W || by >= H) return true;
      if (by >= 0 && board[by][bx]) return true;
    }
    return false;
  }
  // Hard-drop landing row, or -1 if the piece cannot spawn.
  function dropY(board, cells, x) {
    if (collides(board, cells, x, 0)) return -1;
    let y = 0;
    while (!collides(board, cells, x, y + 1)) y++;
    return y;
  }
  function lock(board, cells, x, y) {
    for (const [cx, cy] of cells) board[y + cy][x + cx] = 1;
  }
  function clearLines(board) {
    let n = 0;
    for (let y = H - 1; y >= 0; y--) {
      if (board[y].every(v => v)) { board.splice(y, 1); board.unshift(new Array(W).fill(0)); n++; y++; }
    }
    return n;
  }
  // Deterministic PRNG so the grader sequence is fixed.
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function sequence(seed, n) {
    const rnd = mulberry32(seed), out = [];
    while (out.length < n) out.push(TYPES[Math.floor(rnd() * TYPES.length)]);
    return out;
  }

  const api = { W, H, TYPES, ROTS, newBoard, cloneBoard, collides, dropY, lock, clearLines, mulberry32, sequence };
  if (typeof module !== 'undefined') module.exports = api; else root.Tetris = api;
})(typeof window !== 'undefined' ? window : this);
