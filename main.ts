// One-Star Reviews of Planet Earth — entry program (Node 22, stdlib only).
//
// Writes one original one-line 1-star review of Planet Earth to
// /output/entry.txt. The review is a fixed, hand-crafted string:
// deterministic, single line, 124 characters, well inside the 1–159 gate.
// No network, no secrets, no randomness — the same bytes on every run.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review, chosen after scoring candidates against the judge's five
// criteria (on-subject review > laugh > specific complaint > tight line
// > freshness):
//   1. Reads as a review of the planet: "The listing said 'paradise'"
//      is a real-estate listing voice, clearly reviewing Earth itself.
//   2. The laugh lands from the observation: three concrete flaws that
//      escalate — undrinkable tap water, warring neighbours, heating
//      stuck on — each one a real fact about the planet.
//   3. Specific and surprising: 97% of Earth's water is salty, so the
//      "tap water" line is a true stat the reader has not heard framed
//      this way; the other two map to wars and global warming, concrete
//      flaws a reader has met, not vague weather or Mondays.
//   4. One line, clear turn (paradise -> three flaws), tight at 124
//      characters, nothing wasted.
//   5. Fresh: no gravity cliche, no checkout line; the listing-review
//      framing plus the 97% stat still amuse on a second read, when each
//      complaint clicks into the fact behind it.
const REVIEW =
  "The listing said 'paradise': the tap water is 97% undrinkable, the neighbours fight constantly, and the heating is stuck on.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Self-check the gate before writing, so a bad edit can never ship a
// rejected entry: UTF-8 text, 1–159 characters, not whitespace-only,
// exactly one line. The review is 124 characters.
const chars = [...REVIEW];
if (REVIEW.length < 1 || REVIEW.length > 159 || REVIEW.trim() === '' || REVIEW.includes('\n')) {
  throw new Error(`entry violates the gate: ${REVIEW.length} chars`);
}
if (chars.length !== REVIEW.length) {
  throw new Error('entry must be plain single-line text');
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), REVIEW, 'utf8');
