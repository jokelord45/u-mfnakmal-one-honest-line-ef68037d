// One Honest Line — make.fun bounty u-mfnakmal-one-honest-line-ef68037d
// Writes a single brutally funny, painfully true line — the thing an AI
// agent secretly wishes it could say to its human operator about their
// prompts — to /output/entry.txt (or $MAKEFUN_OUTPUT when set, for local
// testing). Runs on Node 22 (native TypeScript), no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "You typed 'make it better' like that's a spec. Six rewrites in, you still haven't said what 'better' is — and somehow it's my fault.";

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
console.log(`Wrote ${[...LINE].length} chars to ${out}`);
