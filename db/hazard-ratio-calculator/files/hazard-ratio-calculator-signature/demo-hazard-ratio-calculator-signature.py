"""Demo program for the Hazard Ratio Calculator Database (hazard-ratio-calculator-signature).
Run: python3 demo-hazard-ratio-calculator-signature.py
The calculator computes from the numbers given.
"""
# hazard-ratio-calculator-signature record 1: What A Hazard Ratio Calculator Is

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
    ht = inp.get("hazard_treatment")
    hc = inp.get("hazard_control")
    if not _is_num(ht) or ht <= 0 or ht > 100:
        return {"error": "The hazard under treatment must be a number greater than zero and no more than one hundred."}
    if not _is_num(hc) or hc <= 0 or hc > 100:
        return {"error": "The hazard under control must be a number greater than zero and no more than one hundred."}
    hr = _r5(ht / hc)
    red = _r5((1 - hr) * 100)
    diff = _r5(ht - hc)
    inv = _r5(hc / ht)
    return {"hazard_treatment": ht, "hazard_control": hc,
            "hazard_ratio": hr, "risk_reduction_pct": red,
            "hazard_difference": diff, "inverse_ratio": inv}
def _inputs_phrase(inp):
    return f"a hazard of {_fmt(inp.get('hazard_treatment'))} under treatment and {_fmt(inp.get('hazard_control'))} under control" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The hazard ratio is {_fmt(inp.get('hazard_treatment'))} over {_fmt(inp.get('hazard_control'))}, which is {_fmt(res['hazard_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The hazard ratio is {_fmt(inp.get('hazard_treatment'))} over {_fmt(inp.get('hazard_control'))}, which is {_fmt(res['hazard_ratio'])}." , f"The risk reduction is one minus {_fmt(res['hazard_ratio'])} times one hundred, which is {_fmt(res['risk_reduction_pct'])}." , f"The hazard difference is {_fmt(inp.get('hazard_treatment'))} minus {_fmt(inp.get('hazard_control'))}, which is {_fmt(res['hazard_difference'])}." ]
def alt_line(inp, res):
    return f"Check the ratio the other way: the hazard ratio times the inverse ratio is {_fmt(_r5(res['hazard_ratio'] * res['inverse_ratio']))}, which is one." 
def alt_agrees(inp, res):
    return abs(res["hazard_ratio"] * res["inverse_ratio"] - 1) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"hazard ratio {_fmt(res['hazard_ratio'])}", f"risk reduction {_fmt(res['risk_reduction_pct'])}", f"hazard difference {_fmt(res['hazard_difference'])}", f"inverse ratio {_fmt(res['inverse_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ht = rng.randrange(1, 10001) / 100
        hc = rng.randrange(1, 10001) / 100
        if ht / hc < 1:
            over += 1
    return f'100 seeded pairs: {over} with a hazard ratio under one and {100 - over} at or over it.'

inputs = {'hazard_treatment': 0.2, 'hazard_control': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

