# Scientific Notation Calculator Database — files (scientific-notation-calculator)

- `demo-scientific-notation-calculator.py` — runnable demo program (run with `python3 demo-scientific-notation-calculator.py`).
- `scientific-notation-calculator-sample.txt` — a plain-text sample of the database.
- `equations/` — 10 shards of 1,000 filed equations (indices every 100th of 0 to 999,999); the generator deterministically solves 1,000,000 equations.
- The full database is `data/scientific-notation-calculator/index.jsonl.gz`.
- The generator is `gen-scientific-notation-calculator.js`; the generator website is `generator/`.
- The two AI specs are `ai/website-ai.json` and `ai/thing-ai.json`.
