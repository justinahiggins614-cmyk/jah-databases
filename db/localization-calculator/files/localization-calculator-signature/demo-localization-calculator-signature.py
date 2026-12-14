"""Demo program for the Localization Calculator Database (localization-calculator-signature).
Run: python3 demo-localization-calculator-signature.py
The calculator computes from the numbers given.
"""
# localization-calculator-signature record 1: What A Localization Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    x1 = inp.get("x1")
    y1 = inp.get("y1")
    d1 = inp.get("distance_1")
    x2 = inp.get("x2")
    y2 = inp.get("y2")
    d2 = inp.get("distance_2")
    for key, val in (("first beacon x", x1), ("first beacon y", y1),
                     ("second beacon x", x2), ("second beacon y", y2)):
        if not _is_num(val) or val < -1000 or val > 1000:
            return {"error": f"The {key} must be a number from minus one thousand to one thousand."}
    if not _is_num(d1) or d1 <= 0 or d1 > 1000:
        return {"error": "The distance to the first beacon must be a number greater than zero and no more than one thousand."}
    if not _is_num(d2) or d2 <= 0 or d2 > 1000:
        return {"error": "The distance to the second beacon must be a number greater than zero and no more than one thousand."}
    w1 = _r5(1 / (d1 * d1))
    w2 = _r5(1 / (d2 * d2))
    w1u = 1 / (d1 * d1)
    w2u = 1 / (d2 * d2)
    est_x = _r5((w1u * x1 + w2u * x2) / (w1u + w2u))
    est_y = _r5((w1u * y1 + w2u * y2) / (w1u + w2u))
    sep = _r5(math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2))
    return {"x1": x1, "y1": y1, "distance_1": d1, "x2": x2, "y2": y2,
            "distance_2": d2, "weight_1": w1, "weight_2": w2,
            "estimated_x": est_x, "estimated_y": est_y, "separation": sep}
def _inputs_phrase(inp):
    return f"beacons at ({_fmt(inp.get('x1'))}, {_fmt(inp.get('y1'))}) and ({_fmt(inp.get('x2'))}, {_fmt(inp.get('y2'))}) at ranges {_fmt(inp.get('distance_1'))} and {_fmt(inp.get('distance_2'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The estimated east is the weighted mean of the beacon east positions, which is {_fmt(res['estimated_x'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The first weight is one over {_fmt(inp.get('distance_1'))} squared, which is {_fmt(res['weight_1'])}." , f"The estimated east is the weighted mean of the beacon east positions, which is {_fmt(res['estimated_x'])}." , f"The separation is the straight line between the beacons, which is {_fmt(res['separation'])}." ]
def alt_line(inp, res):
    return f"Check the weights the other way: the first weight times the first distance squared is {_fmt(_r5(res['weight_1'] * res['distance_1'] * res['distance_1']))}, near one." 
def alt_agrees(inp, res):
    return abs(res["weight_1"] * res["distance_1"] * res["distance_1"] - 1) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"first weight {_fmt(res['weight_1'])}", f"second weight {_fmt(res['weight_2'])}", f"estimated east {_fmt(res['estimated_x'])}", f"estimated north {_fmt(res['estimated_y'])}", f"separation {_fmt(res['separation'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        dx = rng.randrange(-20, 21)
        dy = rng.randrange(-20, 21)
        if math.sqrt(dx * dx + dy * dy) > 10:
            over += 1
    return f'100 seeded beacon pairs: {over} with more than ten metres of separation and {100 - over} at or under it.'

inputs = {'x1': 0, 'y1': 0, 'distance_1': 10, 'x2': 10, 'y2': 0, 'distance_2': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

