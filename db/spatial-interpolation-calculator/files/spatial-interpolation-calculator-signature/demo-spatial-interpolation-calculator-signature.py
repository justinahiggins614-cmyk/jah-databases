"""Demo program for the Spatial Interpolation Calculator Database (spatial-interpolation-calculator-signature).
Run: python3 demo-spatial-interpolation-calculator-signature.py
The calculator computes from the numbers given.
"""
# spatial-interpolation-calculator-signature record 1: What A Spatial Interpolation Calculator Is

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
    x1 = inp.get("x_one")
    v1 = inp.get("v_one")
    x2 = inp.get("x_two")
    v2 = inp.get("v_two")
    x = inp.get("target")
    for k, v, lo, hi in (("first position", x1, -1000, 1000), ("first value", v1, -10000, 10000), ("second position", x2, -1000, 1000), ("second value", v2, -10000, 10000), ("target", x, -1000, 1000)):
        if not _is_num(v) or v < lo or v > hi:
            return {"error": "The " + k + " must be a number in its allowed range."}
    if x1 == x2:
        return {"error": "The two positions must differ."}
    d1 = abs(x - x1)
    d2 = abs(x - x2)
    if d1 == 0:
        w1, w2, v = 1, 0, _r5(v1)
    elif d2 == 0:
        w1, w2, v = 0, 1, _r5(v2)
    else:
        w1 = _r5((d2 * d2) / (d1 * d1 + d2 * d2))
        w2 = _r5((d1 * d1) / (d1 * d1 + d2 * d2))
        v = _r5(w1 * v1 + w2 * v2)
    lin = _r5(v1 + (v2 - v1) * (x - x1) / (x2 - x1))
    return {"x_one": x1, "v_one": v1, "x_two": x2, "v_two": v2, "target": x,
            "interpolated": v, "weight_one": w1, "weight_two": w2, "linear_value": lin}
def _inputs_phrase(inp):
    return f"two known points at {_fmt(inp.get('x_one'))} with value {_fmt(inp.get('v_one'))} and at {_fmt(inp.get('x_two'))} with value {_fmt(inp.get('v_two'))}, asking at {_fmt(inp.get('target'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The interpolated value is the first weight times the first value plus the second weight times the second value, which is {_fmt(res['interpolated'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The first weight is the second distance squared over the sum of the squared distances, which is {_fmt(res['weight_one'])}." , f"The second weight is the first distance squared over the sum of the squared distances, which is {_fmt(res['weight_two'])}." , f"The interpolated value is the first weight times the first value plus the second weight times the second value, which is {_fmt(res['interpolated'])}." ]
def alt_line(inp, res):
    return f"Check the linear value the other way: the first value plus the second less the first times the target less the first position over the positions apart is {_fmt(_r5(res['v_one'] + (res['v_two'] - res['v_one']) * (res['target'] - res['x_one']) / (res['x_two'] - res['x_one'])))}, which is the linear value." 
def alt_agrees(inp, res):
    return abs(res["linear_value"] - _r5(res["v_one"] + (res["v_two"] - res["v_one"]) * (res["target"] - res["x_one"]) / (res["x_two"] - res["x_one"]))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"interpolated value {_fmt(res['interpolated'])}", f"first weight {_fmt(res['weight_one'])}", f"second weight {_fmt(res['weight_two'])}", f"linear value {_fmt(res['linear_value'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = rng.randrange(-1000, 1001) / 100
        if x > 5:
            over += 1
    return f'100 seeded targets: {over} sit past the middle and {100 - over} sit at or before it.'

inputs = {'x_one': 0, 'v_one': 10, 'x_two': 10, 'v_two': 20, 'target': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

