# Streaming Bandwidth Calculator Database — files (streaming-bandwidth-calculator)

- `demo-streaming-bandwidth-calculator.py` — runnable demo program (run with `python3 demo-streaming-bandwidth-calculator.py`).
- `streaming-bandwidth-calculator-sample.txt` — a plain-text sample of the database.
- `equations/` — ten shards of one thousand solved equations each (every hundredth index from 0 to 999900), one line per equation: `<index>\t<equation>\t<solution>`. The generator solves one million equations deterministically by index; the ten thousand filed here are the every-hundredth sample, identical in both editions.
- The full database is `data/streaming-bandwidth-calculator/index.jsonl.gz` (24 records).
- The generator is `gen-streaming-bandwidth-calculator.js`; the generator website is `generator/`.
- The two AI specs are `ai/website-ai.json` and `ai/thing-ai.json` (Signature edition: `ai/website-ai-signature.json` and `ai/thing-ai-signature.json`).
