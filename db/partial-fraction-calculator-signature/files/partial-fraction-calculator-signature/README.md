# Partial Fraction Calculator Database — files (partial-fraction-calculator-signature)

- `demo-partial-fraction-calculator-signature.py` — runnable demo program (run with `python3 demo-partial-fraction-calculator-signature.py`).
- `partial-fraction-calculator-signature-sample.txt` — a plain-text sample of the database.
- `equations/` — 10 shards of 1,000 filed equations (indices every 100th of 0 to 999,999); the generator deterministically solves 1,000,000 equations.
- The full database is `data/partial-fraction-calculator-signature/index.jsonl.gz`.
- The generator is `gen-partial-fraction-calculator-signature.js`; the generator website is `generator/`.
- The two AI specs are `ai/website-ai.json` and `ai/thing-ai.json`.
