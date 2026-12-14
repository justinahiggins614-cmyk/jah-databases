# Angle Between Vectors Calculator Database — files (angle-between-vectors-calculator-signature)

- `demo-angle-between-vectors-calculator-signature.py` — runnable demo program (run with `python3 demo-angle-between-vectors-calculator-signature.py`).
- `angle-between-vectors-calculator-signature-sample.txt` — a plain-text sample of the database.
- `equations/` — 10,000 filed solved equations in 10 shards of 1,000 lines each (indices 0, 100, 200, ..., 999900). The generator deterministically solves 1,000,000 equations (indices 0-999,999); 10,000 are filed, 24 full records are stored.
- The full database is `data/angle-between-vectors-calculator-signature/index.jsonl.gz` (24 records).
- The generator is `gen-angle-between-vectors-calculator-signature.js`; the generator website is `generator/`.
- The two AI specs are `ai/website-ai.json` and `ai/thing-ai.json`.
