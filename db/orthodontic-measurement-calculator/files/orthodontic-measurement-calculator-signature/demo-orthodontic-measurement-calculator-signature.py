"""Demo program for the Orthodontic Measurement Calculator Database (orthodontic-measurement-calculator-signature).
Run: python3 demo-orthodontic-measurement-calculator-signature.py
The calculator computes from the numbers given.
"""
# orthodontic-measurement-calculator-signature record 1: What An Orthodontic Measurement Calculator Is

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
    upper = inp.get("upper_sum_mm")
    lower = inp.get("lower_sum_mm")
    avail = inp.get("available_mm")
    req = inp.get("required_mm")
    if not _is_num(upper) or upper <= 0 or upper > 100:
        return {"error": "The upper teeth sum must be a number greater than zero and no more than one hundred."}
    if not _is_num(lower) or lower <= 0 or lower > 100:
        return {"error": "The lower teeth sum must be a number greater than zero and no more than one hundred."}
    if not _is_num(avail) or avail <= 0 or avail > 200:
        return {"error": "The available space must be a number greater than zero and no more than two hundred."}
    if not _is_num(req) or req <= 0 or req > 200:
        return {"error": "The required space must be a number greater than zero and no more than two hundred."}
    bolton = _r5(lower / upper * 100)
    disc = _r5(avail - req)
    avail_pct = _r5(avail / req * 100)
    diff = _r5(upper - lower)
    return {"upper_sum_mm": upper, "lower_sum_mm": lower, "available_mm": avail,
            "required_mm": req, "bolton_ratio": bolton, "discrepancy_mm": disc,
            "available_pct": avail_pct, "upper_lower_diff_mm": diff}
def _inputs_phrase(inp):
    return f"upper teeth of {_fmt(inp.get('upper_sum_mm'))} millimetres with lower teeth of {_fmt(inp.get('lower_sum_mm'))} millimetres" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The Bolton ratio is {_fmt(inp.get('lower_sum_mm'))} over {_fmt(inp.get('upper_sum_mm'))} times one hundred, which is {_fmt(res['bolton_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Bolton ratio is {_fmt(inp.get('lower_sum_mm'))} over {_fmt(inp.get('upper_sum_mm'))} times one hundred, which is {_fmt(res['bolton_ratio'])}." , f"The discrepancy is {_fmt(inp.get('available_mm'))} minus {_fmt(inp.get('required_mm'))}, which is {_fmt(res['discrepancy_mm'])}." , f"The available share is {_fmt(inp.get('available_mm'))} over {_fmt(inp.get('required_mm'))} times one hundred, which is {_fmt(res['available_pct'])}." ]
def alt_line(inp, res):
    return f"Check the Bolton ratio the other way: the upper sum times the Bolton ratio over one hundred is {_fmt(_r5(res['upper_sum_mm'] * res['bolton_ratio'] / 100))}, which is the lower sum." 
def alt_agrees(inp, res):
    return abs(res["upper_sum_mm"] * res["bolton_ratio"] / 100 - res["lower_sum_mm"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Bolton ratio {_fmt(res['bolton_ratio'])}", f"discrepancy {_fmt(res['discrepancy_mm'])}", f"available share {_fmt(res['available_pct'])}", f"upper lower difference {_fmt(res['upper_lower_diff_mm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(10, 101)
        l = rng.randrange(10, 101)
        if l / u * 100 > 90:
            over += 1
    return f'100 seeded arches: {over} with a Bolton ratio over ninety and {100 - over} at or under it.'

inputs = {'upper_sum_mm': 50, 'lower_sum_mm': 46, 'available_mm': 60, 'required_mm': 55}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

