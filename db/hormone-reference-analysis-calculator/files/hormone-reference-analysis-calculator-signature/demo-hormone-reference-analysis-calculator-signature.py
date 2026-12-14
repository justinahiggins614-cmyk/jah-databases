"""Demo program for the Hormone Reference Analysis Calculator Database (hormone-reference-analysis-calculator-signature).
Run: python3 demo-hormone-reference-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# hormone-reference-analysis-calculator-signature record 1: What A Hormone Reference Analysis Calculator Is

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
    r = inp.get("repeat")
    lo = inp.get("ref_low")
    hi = inp.get("ref_high")
    for k, val, a, b in (("hormone value", v, 0, 1000), ("repeat value", r, 0, 1000), ("reference low", lo, 0, 500), ("reference high", hi, 100, 1000)):
        if not _is_num(val) or val < a or val > b:
            return {"error": "The " + k + " must be a number from " + str(a) + " to " + str(b) + "."}
    if hi <= lo:
        return {"error": "The reference high must be above the reference low."}
    pos = _r5((v - lo) / (hi - lo) * 100)
    mean = _r5((v + r) / 2)
    diff = _r5(abs(v - r))
    sd = _r5(diff / math.sqrt(2))
    cv = _r5(sd / mean * 100) if mean > 0 else 0
    return {"value": v, "repeat": r, "ref_low": lo, "ref_high": hi,
            "position_pct": pos, "mean_value": mean, "difference": diff, "cv_pct": cv}
def _inputs_phrase(inp):
    return f"value {_fmt(inp.get('value'))}, repeat {_fmt(inp.get('repeat'))}, range {_fmt(inp.get('ref_low'))} to {_fmt(inp.get('ref_high'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The position is the value less the low over the high less the low times one hundred, which is {_fmt(res['position_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The position is the value less the low over the high less the low times one hundred, which is {_fmt(res['position_pct'])}." , f"The mean of the two readings is {_fmt(res['mean_value'])}." , f"The wobble is the gap over the root of two shared over the mean times one hundred, which is {_fmt(res['cv_pct'])}." ]
def alt_line(inp, res):
    return f"Check the mean the other way: the value plus the repeat over two is {_fmt(res['mean_value'])}." 
def alt_agrees(inp, res):
    return abs(_r5((res["value"] + res["repeat"]) / 2) - res["mean_value"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"position {_fmt(res['position_pct'])}", f"mean {_fmt(res['mean_value'])}", f"difference {_fmt(res['difference'])}", f"wobble {_fmt(res['cv_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(0, 100001) / 100
        lo = rng.randrange(0, 50001) / 100
        hi = 100 + rng.randrange(0, 90001) / 100
        if hi <= lo:
            continue
        pos = (v - lo) / (hi - lo) * 100
        if 0 <= pos <= 100:
            over += 1
    return f'100 seeded readings: {over} fall inside the reference range and {100 - over} fall outside it.'

inputs = {'value': 50, 'repeat': 52, 'ref_low': 10, 'ref_high': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

