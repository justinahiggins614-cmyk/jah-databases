"""Demo program for the Cell Culture Growth Calculator Database (cell-culture-growth-calculator-signature).
Run: python3 demo-cell-culture-growth-calculator-signature.py
The calculator computes from the numbers given.
"""
# cell-culture-growth-calculator-signature record 1: What A Cell Culture Growth Calculator Is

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
    n0 = inp.get("n0")
    n1 = inp.get("n1")
    hrs = inp.get("hours")
    if not _is_whole(n0) or n0 < 100 or n0 > 10000000:
        return {"error": "The starting cells must be a whole number from one hundred to ten million."}
    if not _is_whole(n1) or n1 < 100 or n1 > 100000000:
        return {"error": "The final cells must be a whole number from one hundred to one hundred million."}
    if n1 <= n0:
        return {"error": "The final cells must be more than the starting cells."}
    if not _is_num(hrs) or hrs <= 0 or hrs > 720:
        return {"error": "The hours must be a number greater than zero and no more than seven hundred and twenty."}
    doublings = _r5(math.log2(n1 / n0))
    growth_rate = _r5(math.log(n1 / n0) / hrs)
    if growth_rate == 0:
        doubling_time = _r5(hrs * math.log(2) / math.log(n1 / n0))
    else:
        doubling_time = _r5(math.log(2) / growth_rate)
    return {"n0": int(n0), "n1": int(n1), "hours": hrs,
            "doublings": doublings, "growth_rate_per_h": growth_rate,
            "doubling_time_h": doubling_time}
def _inputs_phrase(inp):
    return f"a culture growing from {_fmt(inp.get('n0'))} cells to {_fmt(inp.get('n1'))} cells over {_fmt(inp.get('hours'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The doublings are the base-two log of {_fmt(inp.get('n1'))} over {_fmt(inp.get('n0'))}, which is {_fmt(res['doublings'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The doublings are the base-two log of {_fmt(inp.get('n1'))} over {_fmt(inp.get('n0'))}, which is {_fmt(res['doublings'])}." , f"The growth rate is the natural log of {_fmt(inp.get('n1'))} over {_fmt(inp.get('n0'))} over {_fmt(inp.get('hours'))}, which is {_fmt(res['growth_rate_per_h'])}." , f"The doubling time is the log of two over {_fmt(res['growth_rate_per_h'])}, which is {_fmt(res['doubling_time_h'])}." ]
def alt_line(inp, res):
    return f"Check the doublings the other way: the starting cells times two to the doublings is {_fmt(_r5(res['n0'] * 2 ** res['doublings']))}, which is the final cells." 
def alt_agrees(inp, res):
    return abs(res["n0"] * (2 ** res["doublings"]) - res["n1"]) / res["n1"] <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"doublings {_fmt(res['doublings'])}", f"growth rate {_fmt(res['growth_rate_per_h'])}", f"doubling time {_fmt(res['doubling_time_h'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n0 = rng.randrange(100, 10000001)
        n1 = n0 + rng.randrange(1, 100000000 - n0 + 1)
        if math.log2(n1 / n0) > 2:
            over += 1
    return f'100 seeded cultures: {over} with more than two doublings and {100 - over} at or under it.'

inputs = {'n0': 1000, 'n1': 8000, 'hours': 24}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

