#!/bin/bash
# Every check, a few at a time. Needs Node with Playwright and its Chromium. Prints a problem list, or that all is well
cd "$(dirname "$0")" && mkdir -p out || exit 1
a() { local name=$1; shift; timeout 90 env "$@" > "out/$name.txt" 2>&1 || echo "exit code $?" >> "out/$name.txt"; }
(a buy node buy.js; a fit node fit.js) & (a cloud node cloud.js; a names node names.js) & (a swap node swap.js; a home node home.js) & (a candy node candy.js; a frame T=2 node frame.js) &
wait
(a live T=0 node live.js; a motion node motion.js) & (a kids T=0 N=6 node kids.js) & (a kids-candy T=2 N=6 node kids.js) & (a shots node shots.js; a dolled node dolled.js; a sky node sky.js) &
wait
# sound is measured in real time in seven windows at once, so nothing else runs beside it
a audio node audio.js; a audio-candy T=2 node audio.js
if grep -nE "exit code|FAIL|BAD|ERR|WRONG|outside|×|text too wide|errors? \[[^]]" out/*.txt; then echo "Look at the lines above"; exit 1; fi
grep -h "1st" out/kids*.txt; echo "All checks passed"
