# Equations — filed sample

The generator deterministically solves 1,000,000 equations (indices 0 to 999,999).
This directory files 10,000 of them: 10 shards of 1,000 lines.

Format per line: `<index>\t<equation>\t<solution>`

Indices are every 100th: 0, 100, 200, ..., 999900.
Shard k covers indices k*100000 to k*100000+99900.
The equations are pure mathematics, so the public and Signature editions file identical content.
