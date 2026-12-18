#!/bin/sh
# usage: round.sh <round> "<idea>"  -- grades bot.js, commits if lines improved, else reverts.
prev=$(grep -o '| [0-9]* |$' PROGRESS.md | tail -1 | tr -dc '0-9')
cur=$(node grade.js | sed -n 's/^LINES: //p')
echo "round $1: $2 -> $cur (best so far $prev)"
if [ "$cur" -gt "$prev" ]; then
  echo "| $1 | $2 | $cur |" >> PROGRESS.md
  git add bot.js PROGRESS.md && git commit -q -m "Bot round $1: $2 ($prev -> $cur lines)

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>" && echo KEPT
else
  git checkout -- bot.js && echo REVERTED
fi
