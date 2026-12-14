"""Demo program for the Viewshed Analysis Calculator Database (viewshed-analysis-calculator-signature).
Run: python3 demo-viewshed-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# viewshed-analysis-calculator-signature record 1: What A Viewshed Analysis Calculator Is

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
    h = inp.get("height")
    d = inp.get("distance")
    t = inp.get("target_height")
    if not _is_num(h) or h <= 0 or h > 10000:
        return {"error": "The height must be a number greater than zero and no more than ten thousand."}
    if not _is_num(d) or d <= 0 or d > 1000:
        return {"error": "The distance must be a number greater than zero and no more than one thousand."}
    if not _is_num(t) or t < 0 or t > 10000:
        return {"error": "The target height must be a number from zero to ten thousand."}
    R = 6371
    hor = _r5(math.sqrt(2 * R * (h / 1000)))
    drop = _r5(d * d / (2 * R) * 1000)
    minh = _r5(max(0, drop - h))
    vis = 1 if t >= minh else 0
    return {"height": h, "distance": d, "target_height": t,
            "horizon_km": hor, "earth_drop_m": drop, "min_visible_m": minh, "visible": vis}
def _inputs_phrase(inp):
    return f"an observer {_fmt(inp.get('height'))} high looking {_fmt(inp.get('distance'))} to a target {_fmt(inp.get('target_height'))} high" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The horizon is the root of twice the earth radius times the height, which is {_fmt(res['horizon_km'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The horizon is the root of twice the earth radius times the height, which is {_fmt(res['horizon_km'])}." , f"The earth drop is the distance squared over twice the earth radius, which is {_fmt(res['earth_drop_m'])}." , f"The smallest visible height is the drop less the height, or zero when the drop is smaller, which is {_fmt(res['min_visible_m'])}." ]
def alt_line(inp, res):
    return f"Check the smallest visible height the other way: the drop less the height, or zero when the drop is smaller, is {_fmt(_r5(max(0, res['earth_drop_m'] - res['height'])))}, which is the smallest visible height." 
def alt_agrees(inp, res):
    return abs(res["min_visible_m"] - _r5(max(0, res["earth_drop_m"] - res["height"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"horizon {_fmt(res['horizon_km'])}", f"earth drop {_fmt(res['earth_drop_m'])}", f"smallest visible height {_fmt(res['min_visible_m'])}", f"visible {_fmt(res['visible'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        h = rng.randrange(1, 1000001) / 100
        if math.sqrt(2 * 6371 * (h / 1000)) > 50:
            over += 1
    return f'100 seeded observers: {over} see past fifty and {100 - over} see fifty or less.'

inputs = {'height': 100, 'distance': 20, 'target_height': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

