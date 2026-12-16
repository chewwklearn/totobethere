# Toto bet here?

Which TOTO numbers are "due"? It looks at how often each number came up in the last 1000 draws, finds numbers that come up on a rhythm (say, every 15–17 draws), and picks 6 whose rhythm says the next draw is their turn.

**Use it:** https://chewwklearn.github.io/totobethere/

A sister of [Lunch go here?](https://chewwklearn.github.io/lunchgohere/) and [Cycle go here?](https://chewwklearn.github.io/cyclegohere/).

## How it works

For each number from 1 to 49, it lists the **gaps** between its appearances (e.g. 19 came up 15, 17, 16, 9, 16… draws apart) and how many draws it's been since it last came up.

Next draw, the gap would be one more than that. So it asks: **each time this number had gone this long without coming up, how often did it come up in the very next draw?** With **±1 draw** (the default), gaps one either side count too, so "every 15, 16 or 17 draws" counts as one rhythm.

That gives each number a **chance by its rhythm**. The 6 numbers with the highest are your picks, each with the reason (usual gap, last seen, how often the pattern held). Numbers with little history are pulled towards the normal 12% chance, so a "2 out of 2" fluke doesn't win.

- **🔄 Another set** (or **Space**): 6 more, chosen from the top 14, favouring the higher ones.
- **📋 Copy numbers.**
- **All 49 numbers:** each one coloured by its chance, with the draws since it last came up. Tap one to see its gaps.
- **Settings:** look back over 100, 250, 500 or 1000 draws; how strict "on rhythm" is (exact, ±1, ±2); whether to count the additional number.

## Did this work before?

The page replays the last 100 draws: for each one, it picks 6 numbers using only the draws before it, then counts how many came up. It compares that with what 6 random numbers would match on average (0.73), and how many draws would have won a prize (3+ numbers).

## Good to know

TOTO draws are random: every number has the same 6 in 49 (12%) chance every draw, whatever came out before. Rhythms in past results happen by chance and don't carry on, so expect the check above to come out about the same as random picks. Treat this as a fun way to choose numbers. The jackpot odds stay 1 in 13,983,816.

Play responsibly. National Problem Gambling Helpline: 1800-6-668-668.

## Keeping the results fresh

The **Refresh results** workflow ([`.github/workflows/refresh-data.yml`](.github/workflows/refresh-data.yml)) runs on Monday and Thursday nights after the draw (and again the next morning). It finds the latest draw number on Singapore Pools' public results list, fetches each new draw's results page, adds it to [`data/draws.json`](data/draws.json) with [`tools/update-draws.mjs`](tools/update-draws.mjs), and republishes the site. To run it now: **Actions → Refresh results → Run workflow**.

The data file keeps the newest 1200 draws. This site isn't connected with Singapore Pools, and doesn't take bets. Check your numbers against the official results.
