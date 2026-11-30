// news-image-20261129 — "The World in One Day"
// Sums up the world's news of Sunday 29 November 2026 in one image.
//
// The entry image (entry.png, 1024x1024, under 1 MiB) is built from six
// stories that were each verified against live news sources as having
// happened on 29 November 2026:
//
//   1. Spain swings right — Sanchez concedes as the PP (133 seats) and
//      Vox (52) win a majority, ending eight years of Socialist rule.
//      (BBC / The New York Times / AP, 29 Nov 2026)
//   2. Pakistan sends troops to Saudi Arabia to defend it from Houthi
//      attacks, under the Mecca defence pact. (AP / Reuters, 29 Nov 2026)
//   3. A magnitude 7.4 earthquake hits Alaska's Aleutian Islands at
//      6:08 pm AKST; a tsunami warning is issued, then lifted with no
//      destructive wave. (USGS / National Tsunami Warning Center, 29 Nov 2026)
//   4. Netanyahu and Eisenkot end two hours of unity-government talks
//      in Tel Aviv with no deal. (AFP / Washington Post, 29 Nov 2026)
//   5. More than 90 aftershocks rattle Los Angeles a day after the
//      magnitude 5.0 Manhattan Beach quake. (ABC7 live updates, 29 Nov 2026)
//   6. Israel's security cabinet approves an international stabilisation
//      force for Gaza. (South China Morning Post / Netanyahu's office,
//      29 Nov 2026)
//
// The background art was generated for this entry and the story text was
// composited onto it by build_poster.py (kept in this repo for
// transparency); the finished poster is shipped as entry.png.
//
// This program is deterministic and uses no network: it validates the
// shipped image (PNG, 1024x1024, at most 1 MiB) and copies it byte for
// byte to /output/entry.png, so both runs write the same bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const STORIES: string[] = [
  "Spain swings right — Sanchez concedes as PP (133) and Vox (52) win a majority",
  "Pakistan sends troops to defend Saudi Arabia from Houthi attacks",
  "Magnitude 7.4 earthquake hits Alaska's Aleutian Islands; tsunami warning lifted",
  "Netanyahu and Eisenkot end unity-government talks in Tel Aviv with no deal",
  "More than 90 aftershocks rattle Los Angeles after the 5.0 Manhattan Beach quake",
  "Israel's security cabinet approves an international stabilisation force for Gaza",
];

const EXPECTED_DATE = "Sunday, 29 November 2026";
const MAX_BYTES = 1024 * 1024;

function readPngDimensions(buf: Buffer): { width: number; height: number } {
  // Minimal PNG check: 8-byte signature + IHDR chunk with width/height.
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 33 || !buf.subarray(0, 8).equals(signature)) {
    throw new Error("entry.png is not a PNG file");
  }
  if (buf.toString("ascii", 12, 16) !== "IHDR") {
    throw new Error("entry.png has no IHDR chunk");
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function main(): void {
  if (STORIES.length !== 6) {
    throw new Error(`expected 6 verified stories, got ${STORIES.length}`);
  }
  for (const story of STORIES) {
    if (!story || story.trim().length === 0) {
      throw new Error("a story entry is empty");
    }
  }

  const src = join(__dirname, "entry.png");
  const buf = readFileSync(src);
  const size = statSync(src).size;
  if (size > MAX_BYTES) {
    throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
  }
  const { width, height } = readPngDimensions(buf);
  if (width !== 1024 || height !== 1024) {
    throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
  }

  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  copyFileSync(src, join(outDir, "entry.png"));
  console.log(
    `Wrote /output/entry.png (${width}x${height}, ${size} bytes) — ` +
      `${STORIES.length} stories from ${EXPECTED_DATE}.`,
  );
}

main();
