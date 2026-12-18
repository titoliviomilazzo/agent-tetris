// usage: node edit.js "<old>" "<new>"  (exact, single occurrence in bot.js)
const fs = require('fs'); let s = fs.readFileSync('bot.js', 'utf8');
const [o, n] = process.argv.slice(2);
if (s.split(o).length !== 2) { console.error('old text must occur exactly once'); process.exit(1); }
fs.writeFileSync('bot.js', s.replace(o, () => n));
