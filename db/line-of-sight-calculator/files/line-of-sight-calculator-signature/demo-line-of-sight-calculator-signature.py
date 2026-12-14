"""Demo program for the Line-of-Sight Calculator Database (line-of-sight-calculator-signature).
Run: python3 demo-line-of-sight-calculator-signature.py
The calculator computes from the numbers given.
"""
# line-of-sight-calculator-signature record 1: What A Line-of-Sight Calculator Is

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
    h1 = inp.get("height_one")
    h2 = inp.get("height_two")
    d = inp.get("distance")
    ho = inp.get("obstacle")
    if not _is_num(h1) or h1 <= 0 or h1 > 10000:
        return {"error": "The first height must be a number greater than zero and no more than ten thousand."}
    if not _is_num(h2) or h2 <= 0 or h2 > 10000:
        return {"error": "The second height must be a number greater than zero and no more than ten thousand."}
    if not _is_num(d) or d <= 0 or d > 1000:
        return {"error": "The distance must be a number greater than zero and no more than one thousand."}
    if not _is_num(ho) or ho < 0 or ho > 10000:
        return {"error": "The obstacle must be a number from zero to ten thousand."}
    R = 6371
    drop = _r5((d / 2) * (d / 2) / (2 * R) * 1000)
    mid = _r5((h1 + h2) / 2 - drop)
    clear = _r5(mid - ho)
    blocked = 1 if clear < 0 else 0
    return {"height_one": h1, "height_two": h2, "distance": d, "obstacle": ho,
            "mid_height": mid, "mid_drop": drop, "clearance": clear, "blocked": blocked}
def _inputs_phrase(inp):
    return f"two towers {_fmt(inp.get('height_one'))} and {_fmt(inp.get('height_two'))} high, {_fmt(inp.get('distance'))} apart, with an obstacle {_fmt(inp.get('obstacle'))} high" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The middle height is the average of the two heights less the middle drop, which is {_fmt(res['mid_height'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The middle drop is the half distance squared over twice the earth radius, which is {_fmt(res['mid_drop'])}." , f"The middle height is the average of the two heights less the middle drop, which is {_fmt(res['mid_height'])}." , f"The clearance is the middle height less the obstacle, which is {_fmt(res['clearance'])}." ]
def alt_line(inp, res):
    return f"Check the clearance the other way: the middle height less the obstacle is {_fmt(_r5(res['mid_height'] - res['obstacle']))}, which is the clearance." 
def alt_agrees(inp, res):
    return abs(res["clearance"] - _r5(res["mid_height"] - res["obstacle"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"middle height {_fmt(res['mid_height'])}", f"middle drop {_fmt(res['mid_drop'])}", f"clearance {_fmt(res['clearance'])}", f"blocked flag {_fmt(res['blocked'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 100001) / 100
        if (d / 2) * (d / 2) / (2 * 6371) * 1000 > 10:
            over += 1
    return f'100 seeded spans: {over} sag more than ten and {100 - over} sag ten or less.'

inputs = {'height_one': 50, 'height_two': 50, 'distance': 10, 'obstacle': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

