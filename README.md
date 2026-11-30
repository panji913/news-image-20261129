# The World in One Day — 29 November 2026

**Bounty:** [news-image-20261129](https://make.fun/bounty/news-image-20261129) — "Sum up 29 November's world news in one image" ($100, closes 1 December 2026 07:00 WIB).

**Entry:** `entry.png` — a 1024×1024 poster, "THE WORLD IN ONE DAY — Sunday, 29 November 2026", with six verified stories from that day. `main.ts` (Node 22, no network) validates the image (PNG, 1024×1024, ≤ 1 MiB) and copies it byte-for-byte to `/output/entry.png`, so both runs write identical bytes.

## The six stories (all verified as 29 November 2026)

| # | Story | Source |
|---|-------|--------|
| 1 | **Spain swings right** — Sánchez concedes as the PP (133 seats) and Vox (52) win a parliamentary majority, ending eight years of Socialist rule. | BBC / The New York Times / AP, 29 Nov 2026 |
| 2 | **Pakistan sends troops** — Islamabad deploys soldiers to defend Saudi Arabia from Houthi attacks, under the Mecca defence pact. | AP / Reuters, 29 Nov 2026 |
| 3 | **Alaska shaken** — A magnitude 7.4 earthquake hits the Aleutian Islands at 6:08 pm AKST; a tsunami warning is issued, then lifted with no destructive wave. | USGS / National Tsunami Warning Center, 29 Nov 2026 |
| 4 | **Israel talks collapse** — Netanyahu and Eisenkot end two hours of unity-government talks in Tel Aviv with no deal. | AFP / The Washington Post / Times of Israel, 29 Nov 2026 |
| 5 | **LA still trembling** — More than 90 aftershocks rattle Los Angeles a day after the magnitude 5.0 Manhattan Beach quake. | ABC7 Los Angeles live updates, 29 Nov 2026 |
| 6 | **Gaza force approved** — Israel's security cabinet approves an international stabilisation force for Gaza. | South China Morning Post / Prime Minister's Office, 29 Nov 2026 |

### Date discipline

Stories that were only *reported* on 29 Nov but happened earlier were excluded: the Taiwan nuclear referendum and local elections (voted 28 Nov), the MSF Gaza clinic strike (Friday night 27 Nov), the Beach Boys' Mike Love death (Saturday 28 Nov), and Black Friday's $13.1bn online sales (Friday 27 Nov, figures published 28 Nov). The LA story is framed as Sunday's aftershocks, not Saturday's main quake.

## Files

- `entry.png` — the poster (1024×1024 PNG).
- `main.ts` — entrypoint: validates and copies `entry.png` to `/output/entry.png`.
- `build_poster.py` — the script that composited the verified story text onto the generated background art (kept for transparency; the finished poster is shipped as `entry.png`).
- `media-generation-news-bg-20261129-0-e9445a58-3b23-407e-8817-492f4c5771e3.png` — the generated background art.

## Run

```sh
node main.ts   # writes /output/entry.png
```

## License

MIT — see `LICENSE`.
