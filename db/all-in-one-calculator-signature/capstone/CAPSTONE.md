# All-in-One Capstone Router — Signature edition

Package-only. Not merged, not live.

## What the capstone is

The capstone router sits in the wave-44 all-in-one-calculator pair
(JAH-AIOL-, slug `all-in-one-calculator`) and routes a request to the right
built calculator of the Universal Calculator Directory. The router never
computes itself: it loads the target calculator's own generator and returns
its `compute()` result unchanged. An unknown slug, an unbuilt slug, or a
target whose wave package has not been merged yet returns an honest error —
never a fabricated answer.

## What is routed

- **2,853 built calculators** (waves 1-239; verdicts BUILD 2782, EXPAND 68,
  COVERED 3 — the three COVERED entries are #135 Angle Calculator,
  AZ-E Scientific Calculator and AZ-F Graphing Calculator, whose covering
  Part 1 builds exist on disk with generators).
- Statuses: 2,235 "built but not tested", 618 "experimental or theoretical"
  (the RESEARCH / FRONTIER items, marked PROPOSED — proposed, never achieved).
- Every entry's generator file was verified on disk by the build script
  (`_build/gen_capstone.py`); `routing.json` is generated from
  `calculator-inventory.json`, never hand-typed.

## What is pending (not routed)

- **8 listed-but-not-built calculators** — all COVERED concepts, not routable.
- **3 directory gaps** (2418, 2420, 2422) — planned and technically feasible.
- **#1199 Universal Calculator Intelligence (RESEARCH) and #1200 Boundless
  Calculator Singularity Engine (BUILT)** — built in wave 129; they route like
  any other built calculator.

## How to test it

1. Merge all waves 1-239 first (this router routes to them).
2. Copy `capstone/` into the merged `db/all-in-one-calculator/` and
   `db/all-in-one-calculator-signature/` directories (see `package/MERGE.md`).
3. In Node, from the merged `db/all-in-one-calculator/capstone/` directory:
   `node -e "var R=require('./capstone-router.js'); console.log(R.route('basic-calculator',{op:'+',a:2,b:2}));"`
   (also try `R.route('angle-calculator', {x1:1,y1:0,x2:1,y2:1})`,
   `R.status('universal-calculator')`, `R.describe()`.)
4. On the phone, open `all-calculators.html`, search for a calculator, tap
   through to its site, and run a calculation there.

## Merge instructions

- Copy `capstone/` into both AIO site dirs. NO manifest change. NO
  record-count change. NO existing AIO file replaced — the wave-44 AIO's
  48 records are done and untouched by this package.
- Full procedure: `package/MERGE.md`.
