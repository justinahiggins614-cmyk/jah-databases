"""Demo program for the Dimensional Analysis Calculator Database (dimensional-analysis-calculator-signature).
Run: python3 demo-dimensional-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# dimensional-analysis-calculator-signature record 1: What A Dimensional Analysis Calculator Is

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
    value = inp.get("value")
    factor = inp.get("factor")
    if not _is_num(value) or value < 0 or value > 1000000:
        return {"error": "The value must be a number from 0 to 1000000."}
    if not _is_num(factor) or factor < 0.01 or factor > 1000000:
        return {"error": "The conversion factor must be a number from 0.01 to 1000000."}
    conv_u = value * factor
    converted_value = _r5(conv_u)
    converted_back = _r5(conv_u / factor)
    double_converted = _r5(value * factor * factor)
    reciprocal_factor = _r5(1 / factor)
    return {"value": value, "factor": factor, "converted_value": converted_value, "converted_back": converted_back, "double_converted": double_converted, "reciprocal_factor": reciprocal_factor}
def _inputs_phrase(inp):
    return f"a dimensional analysis calculator with value {_fmt(inp.get('value'))} and conversion factor {_fmt(inp.get('factor'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The converted value is {_fmt(res['converted_value'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The converted value is {_fmt(res['converted_value'])}.", f"The converted back is {_fmt(res['converted_back'])}.", f"The double converted is {_fmt(res['double_converted'])}."]
def alt_line(inp, res):
    return f"Check the conversion the other way: the converted value over the factor is {_fmt(_r5(res['converted_value'] / res['factor']))}, which is the value."
def alt_agrees(inp, res):
    return abs(res["converted_value"] / res["factor"] - res["value"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"converted value {_fmt(res['converted_value'])}", f"converted back {_fmt(res['converted_back'])}", f"double converted {_fmt(res['double_converted'])}", f"reciprocal factor {_fmt(res['reciprocal_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['value'] = rng.randrange(0, 100000000 + 1) / 100
        inp['factor'] = rng.randrange(1, 100000000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['converted_value'] > 12.7:
            over += 1
    return f'100 seeded dimensional analysis calculators: {over} with converted value over 12.7 and {100 - over} at or under it.'

inputs = {'value': 5, 'factor': 2.54}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

