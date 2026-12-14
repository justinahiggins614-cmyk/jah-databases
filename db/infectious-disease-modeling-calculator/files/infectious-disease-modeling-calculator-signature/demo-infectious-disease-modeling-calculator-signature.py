"""Demo program for the Infectious Disease Modeling Calculator Database (infectious-disease-modeling-calculator-signature).
Run: python3 demo-infectious-disease-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# infectious-disease-modeling-calculator-signature record 1: What An Infectious Disease Modeling Calculator Is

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
    pop = inp.get("population")
    init = inp.get("initial")
    r0 = inp.get("r0")
    rec = inp.get("recovery_days")
    for k, val, lo, hi in (("population", pop, 100, 100000000), ("initial cases", init, 1, 1000000), ("R naught", r0, 0.5, 10), ("recovery days", rec, 1, 30)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    peak = _r5((1 - (1 + math.log(r0)) / r0) * 100) if r0 > 1 else 0
    herd = _r5((1 - 1 / r0) * 100)
    beta = _r5(r0 / rec)
    growth = _r5(beta - 1 / rec)
    return {"population": pop, "initial": init, "r0": r0, "recovery_days": rec,
            "peak_pct": peak, "herd_pct": herd, "beta": beta, "growth_rate": growth}
def _inputs_phrase(inp):
    return f"population {_fmt(inp.get('population'))}, initial cases {_fmt(inp.get('initial'))}, reproduction {_fmt(inp.get('r0'))}, and recovery days {_fmt(inp.get('recovery_days'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The peak share is one less one plus the logarithm of the reproduction number over the reproduction number times one hundred, which is {_fmt(res['peak_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The peak share is one less one plus the logarithm of the reproduction number over the reproduction number times one hundred, which is {_fmt(res['peak_pct'])}." , f"The herd share is one less the inverse of the reproduction number times one hundred, which is {_fmt(res['herd_pct'])}." , f"The rate is the reproduction number over the recovery days, which is {_fmt(res['beta'])}." ]
def alt_line(inp, res):
    return f"Check the herd share the other way: one less the inverse of the reproduction number times one hundred is {_fmt(res['herd_pct'])}." 
def alt_agrees(inp, res):
    return abs(_r5((1 - 1 / res["r0"]) * 100) - res["herd_pct"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"peak share {_fmt(res['peak_pct'])}", f"herd share {_fmt(res['herd_pct'])}", f"rate {_fmt(res['beta'])}", f"growth rate {_fmt(res['growth_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r0 = rng.randrange(50, 1001) / 100
        if r0 > 1 and (1 - (1 + math.log(r0)) / r0) * 100 > 20:
            over += 1
    return f'100 seeded models: {over} peak above a fifth of the population and {100 - over} peak a fifth or less.'

inputs = {'population': 100000, 'initial': 10, 'r0': 2.5, 'recovery_days': 7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

