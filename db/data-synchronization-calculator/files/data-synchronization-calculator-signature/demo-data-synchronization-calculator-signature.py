"""Demo program for the Data Synchronization Calculator Database (data-synchronization-calculator-signature).
Run: python3 demo-data-synchronization-calculator-signature.py
The calculator computes from the numbers given.
"""
# data-synchronization-calculator-signature record 1: What A Data Synchronization Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    records = inp.get("records")
    if not _is_whole(records) or records < 1 or records > 1000000:
        return {"error": "The records must be a whole number from one to one million."}
    records = int(records)
    changed_pct = inp.get("changed_pct")
    if not _is_num(changed_pct) or changed_pct < 0 or changed_pct > 100:
        return {"error": "The changed share must be a number from zero to one hundred."}
    sync_seconds = inp.get("sync_seconds")
    if not _is_num(sync_seconds) or sync_seconds < 1 or sync_seconds > 3600:
        return {"error": "The sync seconds must be a number from one to three thousand six hundred."}
    changed = _r5(records * changed_pct / 100)
    unchanged = _r5(records - changed)
    records_per_second = _r5(changed / sync_seconds)
    sync_minutes = _r5(sync_seconds / 60)
    return {"records": records, "changed_pct": changed_pct, "sync_seconds": sync_seconds, "changed": changed, "unchanged": unchanged, "records_per_second": records_per_second, "sync_minutes": sync_minutes}
def _inputs_phrase(inp):
    return f"a data synchronization calculator of {_fmt(inp.get('records'))} records, {_fmt(inp.get('changed_pct'))} percent, and {_fmt(inp.get('sync_seconds'))} seconds"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The changed records are {_fmt(inp.get('records'))} times {_fmt(inp.get('changed_pct'))} over one hundred, which is {_fmt(res['changed'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The changed records are {_fmt(inp.get('records'))} times {_fmt(inp.get('changed_pct'))} over one hundred, which is {_fmt(res['changed'])}." , f"The unchanged records are {_fmt(inp.get('records'))} minus {_fmt(res['changed'])}, which is {_fmt(res['unchanged'])}." , f"The records per second are {_fmt(res['changed'])} over {_fmt(inp.get('sync_seconds'))}, which is {_fmt(res['records_per_second'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the changed plus the unchanged is {_fmt(_r5(res['changed'] + res['unchanged']))}, which is the records." 
def alt_agrees(inp, res):
    return abs(res["changed"] + res["unchanged"] - res["records"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"changed records {_fmt(res['changed'])}", f"unchanged records {_fmt(res['unchanged'])}", f"records per second {_fmt(res['records_per_second'])}", f"sync minutes {_fmt(res['sync_minutes'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        records = rng.randrange(1, 1000001)
        changed_pct = rng.randrange(0, 10001) / 100
        sync_seconds = rng.randrange(100, 360001) / 100
        res = calc_compute({"records": records, "changed_pct": changed_pct, "sync_seconds": sync_seconds})
        if "error" not in res and res["changed"] > 4000.0:
            over += 1
    return f'100 seeded data synchronization calculators: {over} with changed records over 4000 and {100 - over} at or under it.'

inputs = {'records': 10000, 'changed_pct': 40, 'sync_seconds': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

