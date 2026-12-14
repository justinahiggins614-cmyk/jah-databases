# Solved equations — Absolute Value Equation Solver (Signature edition)

10 shards of 1,000 lines each: 10,000 filed solved equations, indices 0, 100, 200, ..., 999900 (every 100th index of the full deterministic range 0–999,999).

Format per line: `<index>\t<equation>\t<solution>` — compact text, no JSON wrapper. The `.jsonl.gz` suffix keeps the repo tooling happy; the lines inside are the compact tab format.

Honest count: **1,000,000 solvable (deterministic)** from `generateEquation(index)` in `gen-absolute-value-equation-solver-signature.js`; **10,000 filed** here; **24 full database records**. The full 1,000,000 is the deterministic option space, reproducible from the generator — not stored files.

Shard 00 holds indices 0–99900 step 100; shard 09 holds 900000–999900 step 100.
