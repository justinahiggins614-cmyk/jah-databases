"""Demo program for the Geoid Height Calculator Database (geoid-height-calculator-signature).
Run: python3 demo-geoid-height-calculator-signature.py
The calculator computes from the numbers given.
"""
# geoid-height-calculator-signature record 1: What A Geoid Height Calculator Is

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
    h = inp.get("ellipsoidal_height")
    H = inp.get("orthometric_height")
    c = inp.get("correction")
    if not _is_num(h) or h < -1000 or h > 100000:
        return {"error": "The ellipsoidal height must be a number from minus one thousand to one hundred thousand."}
    if not _is_num(H) or H < -1000 or H > 100000:
        return {"error": "The orthometric height must be a number from minus one thousand to one hundred thousand."}
    if not _is_num(c) or c < -100 or c > 100:
        return {"error": "The correction must be a number from minus one hundred to one hundred."}
    N = _r5(h - H)
    Nc = _r5(N + c)
    Hc = _r5(h - Nc)
    s = _r5(N + H)
    return {"ellipsoidal_height": h, "orthometric_height": H, "correction": c,
            "geoid_height": N, "corrected_geoid": Nc, "corrected_orthometric": Hc, "sum_check": s}
def _inputs_phrase(inp):
    return f"a height of {_fmt(inp.get('ellipsoidal_height'))} above the ellipsoid and {_fmt(inp.get('orthometric_height'))} above the sea, with correction {_fmt(inp.get('correction'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The geoid height is the ellipsoidal height less the orthometric height, which is {_fmt(res['geoid_height'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The geoid height is the ellipsoidal height less the orthometric height, which is {_fmt(res['geoid_height'])}." , f"The corrected geoid is the geoid height plus the correction, which is {_fmt(res['corrected_geoid'])}." , f"The corrected orthometric height is the ellipsoidal height less the corrected geoid, which is {_fmt(res['corrected_orthometric'])}." ]
def alt_line(inp, res):
    return f"Check the corrected geoid the other way: the geoid height plus the correction is {_fmt(_r5(res['geoid_height'] + res['correction']))}, which is the corrected geoid." 
def alt_agrees(inp, res):
    return abs(res["corrected_geoid"] - _r5(res["geoid_height"] + res["correction"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"geoid height {_fmt(res['geoid_height'])}", f"corrected geoid {_fmt(res['corrected_geoid'])}", f"corrected orthometric height {_fmt(res['corrected_orthometric'])}", f"sum check {_fmt(res['sum_check'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        h = rng.randrange(0, 100001) / 100
        if h - 70 > 0:
            over += 1
    return f'100 seeded heights: {over} sit above the sea level and {100 - over} sit at or below it.'

inputs = {'ellipsoidal_height': 100, 'orthometric_height': 70, 'correction': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

