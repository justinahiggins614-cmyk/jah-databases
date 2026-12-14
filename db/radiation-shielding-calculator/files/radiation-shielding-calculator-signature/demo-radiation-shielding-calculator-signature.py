"""Demo program for the Radiation Shielding Calculator Database (radiation-shielding-calculator-signature).
Run: python3 demo-radiation-shielding-calculator-signature.py
The calculator computes from the numbers given.
"""
# radiation-shielding-calculator-signature record 1: What A Radiation Shielding Calculator Is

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
    i0 = inp.get("initial_intensity")
    x = inp.get("thickness")
    mu = inp.get("attenuation_per_unit")
    if not _is_num(i0) or i0 < 0:
        return {"error": "The initial intensity must be a number that is not negative."}
    if not _is_num(x) or x < 0:
        return {"error": "The thickness must be a number that is not negative."}
    if not _is_num(mu) or mu <= 0:
        return {"error": "The attenuation must be a number greater than zero."}
    transmitted = _r5(i0 * math.exp(-mu * x))
    shielded = _r5(1 - transmitted / i0) if i0 > 0 else 0.0
    return {"initial_intensity": i0, "thickness": x, "attenuation_per_unit": mu,
            "transmitted": transmitted,
            "shielded_amount": _r5(i0 - transmitted),
            "shielded_fraction": shielded,
            "half_value_layers": _r5(mu * x / math.log(2)),
            "tenth_value_layers": _r5(mu * x / math.log(10))}

def _inputs_phrase(inp):
    return (f"An intensity of {_fmt(inp.get('initial_intensity'))} through "
            f"{_fmt(inp.get('thickness'))} units at {_fmt(inp.get('attenuation_per_unit'))} per unit")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The transmitted intensity is the initial intensity times the exponential of minus "
            f"the attenuation times the thickness, which is {_fmt(res['transmitted'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The transmitted intensity is {_fmt(inp.get('initial_intensity'))} times the exponential of minus {_fmt(inp.get('attenuation_per_unit'))} times {_fmt(inp.get('thickness'))}, which is {_fmt(res['transmitted'])}.",
            f"The half-value layers are {_fmt(inp.get('attenuation_per_unit'))} times {_fmt(inp.get('thickness'))} over the natural log of two, which is {_fmt(res['half_value_layers'])}.",
            f"The tenth-value layers are {_fmt(inp.get('attenuation_per_unit'))} times {_fmt(inp.get('thickness'))} over the natural log of ten, which is {_fmt(res['tenth_value_layers'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the transmitted intensity plus the shielded amount is "
            f"{_fmt(res['transmitted'])} plus {_fmt(res['shielded_amount'])}, which is "
            f"{_fmt(_r5(res['transmitted'] + res['shielded_amount']))}, the initial intensity.")

def alt_agrees(inp, res):
    return _r5(res["transmitted"] + res["shielded_amount"]) == _r5(inp.get("initial_intensity"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"transmitted {_fmt(res['transmitted'])}",
            f"shielded amount {_fmt(res['shielded_amount'])}",
            f"shielded fraction {_fmt(res['shielded_fraction'])}",
            f"half-value layers {_fmt(res['half_value_layers'])}",
            f"tenth-value layers {_fmt(res['tenth_value_layers'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        mu = rng.randrange(1, 10) / 10
        x = rng.randrange(1, 10)
        if math.exp(-mu * x) < 0.1:
            over += 1
    return f"100 seeded shields: {over} with less than a tenth transmitted and {100 - over} at or above a tenth."

inputs = {'initial_intensity': 100, 'thickness': 2, 'attenuation_per_unit': 0.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

