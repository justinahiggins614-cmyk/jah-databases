# Filed equations — Fuel Cost Calculator + Mileage Reimbursement Calculator Mix

Ten shards of one thousand lines each: `equations-shard-00.jsonl.gz` through `equations-shard-09.jsonl.gz`. Each line holds one solved equation in compact form: `<index>\t<equation>\t<solution>`.

The ten thousand filed lines take every hundredth index from 0 to 999900 (0, 100, 200, and so on). The generator solves one million equations deterministically by index (0 to 999999) through `generateEquation(index)`; the full million is the deterministic option space, reproducible from the generator, not stored files.

Both editions file the same deterministic sample, since the calculator and its equation rule are the same in both editions.
