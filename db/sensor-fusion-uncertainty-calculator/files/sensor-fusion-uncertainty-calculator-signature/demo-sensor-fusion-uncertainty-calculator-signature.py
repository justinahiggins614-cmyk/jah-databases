"""Demo program for the Sensor Fusion Uncertainty Calculator Database (sensor-fusion-uncertainty-calculator-signature).
Run: python3 demo-sensor-fusion-uncertainty-calculator-signature.py
The calculator computes from the numbers given.
"""
# sensor-fusion-uncertainty-calculator-signature record 1: What A Sensor Fusion Uncertainty Calculator Is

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
    s1 = inp.get("sigma_one")
    s2 = inp.get("sigma_two")
    if not _is_num(s1) or s1 <= 0 or s1 > 100:
        return {"error": "The first sensor uncertainty must be a number greater than zero and no more than one hundred."}
    if not _is_num(s2) or s2 <= 0 or s2 > 100:
        return {"error": "The second sensor uncertainty must be a number greater than zero and no more than one hundred."}
    w1 = 1 / (s1 * s1)
    w2 = 1 / (s2 * s2)
    fused = _r5(1 / math.sqrt(w1 + w2))
    wt1 = _r5(w1 / (w1 + w2))
    wt2 = _r5(1 - wt1)
    var = _r5(fused * fused)
    return {"sigma_one": s1, "sigma_two": s2,
            "fused_sigma": fused, "weight_one": wt1,
            "weight_two": wt2, "fused_variance": var}
def _inputs_phrase(inp):
    return f"two sensors with uncertainties of {_fmt(inp.get('sigma_one'))} and {_fmt(inp.get('sigma_two'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The fused uncertainty is one over the root of the sum of the inverse variances, which is {_fmt(res['fused_sigma'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The first weight is one over {_fmt(inp.get('sigma_one'))} squared, over the sum of the inverse variances, which is {_fmt(res['weight_one'])}." , f"The second weight is one minus the first weight, which is {_fmt(res['weight_two'])}." , f"The fused variance is {_fmt(res['fused_sigma'])} squared, which is {_fmt(res['fused_variance'])}." ]
def alt_line(inp, res):
    return f"Check the weights the other way: the first weight plus the second weight is {_fmt(_r5(res['weight_one'] + res['weight_two']))}, which is one." 
def alt_agrees(inp, res):
    return abs((res["weight_one"] + res["weight_two"]) - 1) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"fused uncertainty {_fmt(res['fused_sigma'])}", f"first weight {_fmt(res['weight_one'])}", f"second weight {_fmt(res['weight_two'])}", f"fused variance {_fmt(res['fused_variance'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s1 = rng.randrange(1, 10001) / 100
        s2 = rng.randrange(1, 10001) / 100
        f = 1 / math.sqrt(1 / (s1 * s1) + 1 / (s2 * s2))
        if f < 1:
            over += 1
    return f'100 seeded pairs: {over} with a fused uncertainty under one and {100 - over} at or over it.'

inputs = {'sigma_one': 2, 'sigma_two': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

