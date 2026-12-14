"""Demo program for the Financial Stress Testing Calculator Database (financial-stress-testing-calculator-signature).
Run: python3 demo-financial-stress-testing-calculator-signature.py
The calculator computes from the numbers given.
"""
# financial-stress-testing-calculator-signature record 1: What A Financial Stress Testing Calculator Is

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
    v = inp.get("value")
    sh = inp.get("shock_pct")
    df = inp.get("default_pct")
    rc = inp.get("recovery_pct")
    for k, val, lo, hi in (("portfolio value", v, 0, 1000000), ("shock percent", sh, 0, 100), ("default percent", df, 0, 100), ("recovery percent", rc, 0, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    stressed = _r5(v * (1 - sh / 100))
    loss = _r5(stressed * df / 100)
    recovered = _r5(loss * rc / 100)
    net = _r5(loss - recovered)
    return {"value": v, "shock_pct": sh, "default_pct": df, "recovery_pct": rc,
            "stressed_value": stressed, "gross_loss": loss, "recovered": recovered, "net_loss": net}
def _inputs_phrase(inp):
    return f"value {_fmt(inp.get('value'))} with shock {_fmt(inp.get('shock_pct'))} percent, default {_fmt(inp.get('default_pct'))} percent, and recovery {_fmt(inp.get('recovery_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The stressed value is the value less the shock share, which is {_fmt(res['stressed_value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The stressed value is the value less the shock share, which is {_fmt(res['stressed_value'])}." , f"The gross loss is the stressed value times the default share, which is {_fmt(res['gross_loss'])}." , f"The net loss is the gross loss less the recovered share, which is {_fmt(res['net_loss'])}." ]
def alt_line(inp, res):
    return f"Check the loss the other way: the recovered share plus the net loss is {_fmt(_r5(res['recovered'] + res['net_loss']))}, which is the gross loss." 
def alt_agrees(inp, res):
    return abs(_r5(res["recovered"] + res["net_loss"]) - res["gross_loss"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"stressed value {_fmt(res['stressed_value'])}", f"gross loss {_fmt(res['gross_loss'])}", f"recovered {_fmt(res['recovered'])}", f"net loss {_fmt(res['net_loss'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(0, 100000001) / 100
        sh = rng.randrange(0, 10001) / 100
        df = rng.randrange(0, 10001) / 100
        rc = rng.randrange(0, 10001) / 100
        net = v * (1 - sh / 100) * df / 100 * (1 - rc / 100)
        if net > v * 0.1:
            over += 1
    return f'100 seeded tests: {over} lose more than a tenth of the value and {100 - over} lose a tenth or less.'

inputs = {'value': 100000, 'shock_pct': 20, 'default_pct': 10, 'recovery_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

