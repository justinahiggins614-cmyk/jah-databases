# Percentage Change Calculator Database — files (percentage-change-calculator-signature)

- `demo-percentage-change-calculator-signature.py` — runnable demo program (run with `python3 demo-percentage-change-calculator-signature.py`).
- `percentage-change-calculator-signature-sample.txt` — a plain-text sample of the database.
- `equations/` — 10,000 solved equations filed as 10 gz shards of 1,000 lines each (compact `<index>\t<equation>\t<solution>` lines, indices every 100th from 0 to 999900). The generator solves 1,000,000 equations deterministically by index; the 10,000 filed here are the deterministic every-100th sample.
- The full database is `data/percentage-change-calculator-signature/index.jsonl.gz`.
- The generator is `gen-percentage-change-calculator-signature.js`; the generator website is `generator/`.
- The two AI specs are `ai/website-ai.json` and `ai/thing-ai.json`.
