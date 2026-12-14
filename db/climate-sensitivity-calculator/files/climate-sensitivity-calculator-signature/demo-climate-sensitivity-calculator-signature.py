"""Demo program for the Climate Sensitivity Calculator Database (climate-sensitivity-calculator-signature).
Run: python3 demo-climate-sensitivity-calculator-signature.py
The calculator computes from the numbers given.
"""
# climate-sensitivity-calculator-signature record 1: What A Climate Sensitivity Calculator Is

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
    f = inp.get("forcing_w_m2")
    lam = inp.get("lambda_k_per_w")
    base = inp.get("base_temp_c")
    if not _is_num(f) or f < -10 or f > 10:
        return {"error": "The forcing must be a number from minus ten to ten."}
    if not _is_num(lam) or lam <= 0 or lam > 10:
        return {"error": "The sensitivity must be a number greater than zero and no more than ten."}
    if not _is_num(base) or base < -100 or base > 100:
        return {"error": "The base temperature must be a number from minus one hundred to one hundred."}
    warm = _r5(f * lam)
    proj = _r5(base + warm)
    per = _r5(lam)
    pf = _r5(proj * 9 / 5 + 32)
    return {"forcing_w_m2": f, "lambda_k_per_w": lam,
            "base_temp_c": base, "warming_k": warm,
            "projected_temp_c": proj, "warming_per_unit": per,
            "projected_temp_f": pf}
def _inputs_phrase(inp):
    return f"a forcing of {_fmt(inp.get('forcing_w_m2'))} watts, sensitivity {_fmt(inp.get('lambda_k_per_w'))}, base temperature {_fmt(inp.get('base_temp_c'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The warming is {_fmt(inp.get('forcing_w_m2'))} times {_fmt(inp.get('lambda_k_per_w'))}, which is {_fmt(res['warming_k'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The warming is {_fmt(inp.get('forcing_w_m2'))} times {_fmt(inp.get('lambda_k_per_w'))}, which is {_fmt(res['warming_k'])}." , f"The projected temperature is {_fmt(inp.get('base_temp_c'))} plus {_fmt(res['warming_k'])}, which is {_fmt(res['projected_temp_c'])}." , f"The projected temperature in Fahrenheit is {_fmt(res['projected_temp_c'])} times nine over five plus thirty-two, which is {_fmt(res['projected_temp_f'])}." ]
def alt_line(inp, res):
    return f"Check the projection the other way: the projected temperature minus the base temperature is {_fmt(_r5(res['projected_temp_c'] - res['base_temp_c']))}, which is the warming." 
def alt_agrees(inp, res):
    return abs(res["projected_temp_c"] - res["base_temp_c"] - res["warming_k"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"warming {_fmt(res['warming_k'])}", f"projected temperature {_fmt(res['projected_temp_c'])}", f"warming per unit {_fmt(res['warming_per_unit'])}", f"projected temperature in Fahrenheit {_fmt(res['projected_temp_f'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(-1000, 1001) / 100
        lam = rng.randrange(1, 1001) / 100
        if f * lam > 2:
            over += 1
    return f'100 seeded climates: {over} with warming over two and {100 - over} at or under it.'

inputs = {'forcing_w_m2': 3.7, 'lambda_k_per_w': 0.8, 'base_temp_c': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

