# X Aura Score — Mindcase Break the Feed entry

Enter any X handle → Aura Score /100, tier (Ghost → Aura Overlord), Degen / Reply Guy / Main Character stats, roast line, share-to-X card. Mobile-first, result in <5s, deep link `?h=handle` so shared links auto-run (viral loop).

## Stack
- `index.html` — static, zero deps. Works standalone (deterministic demo score).
- `api/score.js` — Vercel serverless fn. With `MINDCASE_API_KEY` env set, pulls live profile via Mindcase Twitter/X Profiles API (`api.mindcase.co/v1/data/twitter/profiles/run`, ~$0.0005/profile; $20 free credits ≈ 40k lookups) and scores from followers/ratio/verified. Cached 1h. No key / API error → client falls back to demo score, never breaks.

## Deploy (free)
1. Push this folder to a GitHub repo, import in Vercel (or `npx vercel`).
2. Vercel → Settings → Environment Variables: `MINDCASE_API_KEY` = key from console.mindcase.co (after claiming $20 contest credits). Verify profile param names against console schema; adjust `params` in api/score.js if needed.
3. Submit at mindcase.co/break-the-feed → "Submit your tool with X" (user's X login).
4. Paste official "Built with Mindcase" badge code into `#mindcase-badge` in index.html, redeploy ASAP — users only count once badge is live.
5. Post launch thread from X Premium account; pin it; reply to big accounts with their scores.

## v2 maximized (27 Dec)
- Animated gradient/glow design, SVG score ring + count-up, stat bars, confetti (70+), pop-in card
- VS Battle mode (`?vs=a,b` deep link, winner crown, verdict roast, rematch, share/copy)
- Viral: Share on X prefilled + `?h=` deep link, Copy link, Challenge a friend, Save card (1080x1350 PNG download), New roast reroll
- Retention: daily aura moon, streak (localStorage), recent checks, famous-handle chips, preset matchups
- 18 roast lines (3/tier, daily rotation) + easter eggs (elonmusk, VitalikButerin, cz_binance, satoshi, jack, naval)
- OG/Twitter meta, honest demo labeling when API not live, badge slot `#mindcase-badge` intact
- `LAUNCH.md` — X Premium launch post/thread, reply templates, daily hooks, ID version
- Verified: JS syntax OK, local serve HTTP 200, screenshots preview-result.png / preview-vs.png
