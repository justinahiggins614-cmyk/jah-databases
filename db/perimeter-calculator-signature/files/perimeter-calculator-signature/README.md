# Perimeter Calculator Database — files (perimeter-calculator-signature)

- `demo-perimeter-calculator-signature.py` — runnable demo program (run with `python3 demo-perimeter-calculator-signature.py`).
- `perimeter-calculator-signature-sample.txt` — a plain-text sample of the database.
- `equations/` — 10 shards of 1,000 filed equations (indices every 100th of 0 to 999,999); the generator deterministically solves 1,000,000 equations.
- The full database is `data/perimeter-calculator-signature/index.jsonl.gz`.
- The generator is `gen-perimeter-calculator-signature.js`; the generator website is `generator/`.
- The two AI specs are `ai/website-ai.json` and `ai/thing-ai.json`.
