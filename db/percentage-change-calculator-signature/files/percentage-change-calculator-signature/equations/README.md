# Equations — Percentage Change Calculator (percentage-change-calculator-signature)

10,000 solved equations filed as 10 gz shards of 1,000 lines each.

- Format per line: `<index>\t<equation>\t<solution>` (compact text, no JSON wrapper).
- Indices: every 100th index from 0 to 999900 (0, 100, 200, ..., 999900), in order.
- Shards: `equations-shard-00.jsonl.gz` holds indices 0-99900, shard 01 holds 100000-199900, and so on through shard 09 (900000-999900).
- The generator solves 1,000,000 equations deterministically by index (0-999,999); the 10,000 filed here are the deterministic every-100th sample. The full 1,000,000 are reproducible from `gen-percentage-change-calculator-signature.js` `generateEquation(index)` — they are NOT all stored as files.
- Per calculator: 1,000,000 solvable (deterministic); 10,000 filed; 24 full database records per edition.
