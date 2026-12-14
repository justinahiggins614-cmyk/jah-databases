# Matrix Calculator Database — files (matrix-calculator-signature)

- `demo-matrix-calculator-signature.py` — runnable demo program (run with `python3 demo-matrix-calculator-signature.py`).
- `matrix-calculator-signature-sample.txt` — a plain-text sample of the database.
- `equations/` — 10,000 filed solved equations in 10 shards of 1,000 lines each (indices 0, 100, 200, ..., 999900). The generator deterministically solves 1,000,000 equations (indices 0-999,999); 10,000 are filed, 48 full records are stored.
- The full database is `data/matrix-calculator-signature/index.jsonl.gz` (48 records).
- The generator is `gen-matrix-calculator-signature.js`; the generator website is `generator/`.
- The two AI specs are `ai/website-ai.json` and `ai/thing-ai.json`.
