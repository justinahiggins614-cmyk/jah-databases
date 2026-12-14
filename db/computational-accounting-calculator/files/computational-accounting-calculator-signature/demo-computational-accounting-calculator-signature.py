"""Demo program for the Computational Accounting Calculator Database (computational-accounting-calculator-signature).
Run: python3 demo-computational-accounting-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-accounting-calculator-signature record 1: What A Computational Accounting Calculator Is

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
    entries = inp.get("entries")
    if not _is_whole(entries) or entries < 1 or entries > 100000:
        return {"error": "The entries must be a whole number from one to one hundred thousand."}
    accounts = inp.get("accounts")
    if not _is_whole(accounts) or accounts < 1 or accounts > 10000:
        return {"error": "The accounts must be a whole number from one to ten thousand."}
    errors = inp.get("errors")
    if not _is_whole(errors) or errors < 0 or errors > 10000:
        return {"error": "The errors must be a whole number from zero to ten thousand."}
    if errors > entries:
        return {"error": "The errors must not exceed the entries."}
    epa = _r5(entries / accounts)
    er = _r5(errors / entries)
    ep = _r5(er * 100)
    ce = _r5(entries - errors)
    return {"entries": int(entries), "accounts": int(accounts), "errors": int(errors), "entries_per_account": epa, "error_rate": er, "error_pct": ep, "clean_entries": ce}
def _inputs_phrase(inp):
    return f"a ledger of {_fmt(inp.get('entries'))} entries across {_fmt(inp.get('accounts'))} accounts with {_fmt(inp.get('errors'))} errors" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The entries per account are {_fmt(inp.get('entries'))} over {_fmt(inp.get('accounts'))}, which is {_fmt(res['entries_per_account'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The entries per account are {_fmt(inp.get('entries'))} over {_fmt(inp.get('accounts'))}, which is {_fmt(res['entries_per_account'])}." , f"The error rate is {_fmt(inp.get('errors'))} over {_fmt(inp.get('entries'))}, which is {_fmt(res['error_rate'])}." , f"The clean entries are {_fmt(inp.get('entries'))} minus {_fmt(inp.get('errors'))}, which is {_fmt(res['clean_entries'])}." ]
def alt_line(inp, res):
    return f"Check the entries the other way: the clean entries plus the errors are {_fmt(_r5(res['clean_entries'] + res['errors']))}, which is the entries." 
def alt_agrees(inp, res):
    return abs((res["clean_entries"] + res["errors"]) - res["entries"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"entries per account {_fmt(res['entries_per_account'])}", f"error rate {_fmt(res['error_rate'])}", f"error percent {_fmt(res['error_pct'])}", f"clean entries {_fmt(res['clean_entries'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e = rng.randrange(1, 100001)
        x = rng.randrange(0, min(e, 10000) + 1)
        if x / e > 0.01:
            over += 1
    return f'100 seeded ledgers: {over} with an error rate over one percent and {100 - over} at or under one percent.'

inputs = {'entries': 1000, 'accounts': 50, 'errors': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

