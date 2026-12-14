# Code Security Audit Database — files (code-security-audit-generator)

- `demo-code-security-audit-generator.py` — runnable demo program (run with `python3 demo-code-security-audit-generator.py`).
- `code-security-audit-generator-sample.txt` — a plain-text sample of the database.
- The full database is `data/code-security-audit-generator/index.jsonl.gz` (24 records).
- The generator is `gen-code-security-audit-generator.js`; the generator website is `generator/`.
- The two AI specs are `ai/website-ai.json` and `ai/thing-ai.json`.
- Limits: Defensive only — audit output only, no working exploit code.
