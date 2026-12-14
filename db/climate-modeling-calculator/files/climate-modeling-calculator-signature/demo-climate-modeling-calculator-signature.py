"""Demo program for the Climate Modeling Calculator Database (climate-modeling-calculator-signature).
Run: python3 demo-climate-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# climate-modeling-calculator-signature record 1: What A Climate Modeling Calculator Is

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
    co2 = inp.get("co2_ppm")
    pre = inp.get("preindustrial_ppm")
    yrs = inp.get("years")
    if not _is_num(co2) or co2 <= 0 or co2 > 10000:
        return {"error": "The carbon dioxide must be a number greater than zero and no more than ten thousand."}
    if not _is_num(pre) or pre <= 0 or pre > 10000:
        return {"error": "The preindustrial carbon dioxide must be a number greater than zero and no more than ten thousand."}
    if not _is_num(yrs) or yrs <= 0 or yrs > 1000:
        return {"error": "The years must be a number greater than zero and no more than one thousand."}
    forcing = _r5(5.35 * math.log(co2 / pre))
    warm = _r5(forcing * 0.8)
    rate = _r5(warm / yrs)
    ratio = _r5(co2 / pre)
    return {"co2_ppm": co2, "preindustrial_ppm": pre,
            "years": yrs, "forcing_w_m2": forcing,
            "warming_k": warm, "warming_rate_per_year": rate,
            "co2_ratio": ratio}
def _inputs_phrase(inp):
    return f"carbon dioxide at {_fmt(inp.get('co2_ppm'))} parts per million against {_fmt(inp.get('preindustrial_ppm'))} before industry, over {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The forcing is five point three five times the natural log of {_fmt(inp.get('co2_ppm'))} over {_fmt(inp.get('preindustrial_ppm'))}, which is {_fmt(res['forcing_w_m2'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The forcing is five point three five times the natural log of {_fmt(inp.get('co2_ppm'))} over {_fmt(inp.get('preindustrial_ppm'))}, which is {_fmt(res['forcing_w_m2'])}." , f"The warming is {_fmt(res['forcing_w_m2'])} times zero point eight, which is {_fmt(res['warming_k'])}." , f"The warming rate is {_fmt(res['warming_k'])} over {_fmt(inp.get('years'))}, which is {_fmt(res['warming_rate_per_year'])}." ]
def alt_line(inp, res):
    return f"Check the forcing the other way: the warming over zero point eight is {_fmt(_r5(res['warming_k'] / 0.8))}, near the forcing." 
def alt_agrees(inp, res):
    return abs(res["warming_k"] / 0.8 - res["forcing_w_m2"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"forcing {_fmt(res['forcing_w_m2'])}", f"warming {_fmt(res['warming_k'])}", f"warming rate per year {_fmt(res['warming_rate_per_year'])}", f"carbon dioxide ratio {_fmt(res['co2_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        co2 = rng.randrange(1, 1000001) / 100
        pre = rng.randrange(1, 1000001) / 100
        if co2 / pre > 1.5:
            over += 1
    return f'100 seeded climates: {over} with a carbon dioxide ratio over one and a half and {100 - over} at or under it.'

inputs = {'co2_ppm': 420, 'preindustrial_ppm': 280, 'years': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

