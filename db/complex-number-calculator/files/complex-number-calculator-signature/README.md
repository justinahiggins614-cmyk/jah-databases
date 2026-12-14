# Complex Number Calculator Database — files (complex-number-calculator-signature)

- `demo-complex-number-calculator-signature.py` — runnable demo program (run with `python3 demo-complex-number-calculator-signature.py`).
- `complex-number-calculator-signature-sample.txt` — a plain-text sample of the database.
- `equations/` — 10,000 filed solved equations in 10 shards of 1,000 lines each (indices 0, 100, 200, ..., 999900). The generator deterministically solves 1,000,000 equations (indices 0-999,999); 10,000 are filed, 24 full records are stored.
- The full database is `data/complex-number-calculator-signature/index.jsonl.gz` (24 records).
- The generator is `gen-complex-number-calculator-signature.js`; the generator website is `generator/`.
- The two AI specs are `ai/website-ai.json` and `ai/thing-ai.json`.
