"""Demo program for the Weighted Least Squares Calculator Database (weighted-least-squares-calculator-signature).
Run: python3 demo-weighted-least-squares-calculator-signature.py
The calculator computes from the numbers given.
"""
# weighted-least-squares-calculator-signature record 1: What A Weighted Least Squares Calculator Is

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
    sw = inp.get("weights")
    swx = inp.get("weighted_sum_x")
    swy = inp.get("weighted_sum_y")
    n = inp.get("points")
    if not _is_num(sw) or sw <= 0 or sw > 1000000:
        return {"error": "The weights must be a number greater than zero and no more than one million."}
    if not _is_num(swx) or swx < -1000000 or swx > 1000000:
        return {"error": "The weighted sum x must be a number from negative one million to one million."}
    if not _is_num(swy) or swy < -1000000 or swy > 1000000:
        return {"error": "The weighted sum y must be a number from negative one million to one million."}
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The points must be a whole number from one to one hundred thousand."}
    wmx = _r5(swx / sw)
    wmy = _r5(swy / sw)
    wpp = _r5(sw / n)
    ratio = _r5(swy / swx) if swx != 0 else 0.0
    return {"weights": sw, "weighted_sum_x": swx,
            "weighted_sum_y": swy, "points": int(n),
            "weighted_mean_x": wmx, "weighted_mean_y": wmy,
            "weights_per_point": wpp, "sum_ratio": ratio}
def _inputs_phrase(inp):
    return f"a weighted least squares fit of {_fmt(inp.get('points'))} points with weights {_fmt(inp.get('weights'))}, weighted sum x {_fmt(inp.get('weighted_sum_x'))}, and weighted sum y {_fmt(inp.get('weighted_sum_y'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The weighted mean x is {_fmt(inp.get('weighted_sum_x'))} over {_fmt(inp.get('weights'))}, which is {_fmt(res['weighted_mean_x'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The weighted mean x is {_fmt(inp.get('weighted_sum_x'))} over {_fmt(inp.get('weights'))}, which is {_fmt(res['weighted_mean_x'])}." , f"The weighted mean y is {_fmt(inp.get('weighted_sum_y'))} over {_fmt(inp.get('weights'))}, which is {_fmt(res['weighted_mean_y'])}." , f"The weights per point are {_fmt(inp.get('weights'))} over {_fmt(inp.get('points'))}, which is {_fmt(res['weights_per_point'])}." ]
def alt_line(inp, res):
    return f"Check the mean the other way: the weighted mean x times the weights is {_fmt(_r5(res['weighted_mean_x'] * res['weights']))}, which is the weighted sum x." 
def alt_agrees(inp, res):
    return abs(_r5(res["weighted_mean_x"] * res["weights"]) - res["weighted_sum_x"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"weighted mean x {_fmt(res['weighted_mean_x'])}", f"weighted mean y {_fmt(res['weighted_mean_y'])}", f"weights per point {_fmt(res['weights_per_point'])}", f"sum ratio {_fmt(res['sum_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sw = rng.randrange(1, 100000001) / 100
        if sw > 500000:
            over += 1
    return f'100 seeded fits: {over} with weights over five hundred thousand and {100 - over} at or under it.'

inputs = {'weights': 100, 'weighted_sum_x': 500, 'weighted_sum_y': 300, 'points': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

