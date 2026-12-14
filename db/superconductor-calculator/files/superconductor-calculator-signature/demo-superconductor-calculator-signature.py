"""Demo program for the Superconductor Calculator Database (superconductor-calculator-signature).
Run: python3 demo-superconductor-calculator-signature.py
The calculator computes from the numbers given.
"""
# superconductor-calculator-signature record 1: What A Superconductor Calculator Is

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
    critical_temp = inp.get("critical_temp")
    if not _is_whole(critical_temp) or critical_temp < 1 or critical_temp > 300:
        return {"error": "The critical temperature must be a whole number from one to three hundred."}
    operating_temp = inp.get("operating_temp")
    if not _is_whole(operating_temp) or operating_temp < 1 or operating_temp > 300:
        return {"error": "The operating temperature must be a whole number from one to three hundred."}
    critical_current = inp.get("critical_current")
    if not _is_whole(critical_current) or critical_current < 1 or critical_current > 100000:
        return {"error": "The critical current must be a whole number from one to one hundred thousand."}
    field = inp.get("field")
    if not _is_num(field) or field < 0.1 or field > 100:
        return {"error": "The field must be a number from one tenth to one hundred."}
    margin = _r5(critical_temp - operating_temp)
    current_ratio = _r5(1 - (operating_temp / critical_temp) ** 2)
    max_current = _r5(critical_current * current_ratio)
    field_product = _r5(max_current * field)
    return {"critical_temp": int(critical_temp), "operating_temp": int(operating_temp), "critical_current": int(critical_current), "field": field, "margin": margin, "current_ratio": current_ratio, "max_current": max_current, "field_product": field_product}
def _inputs_phrase(inp):
    return f"a superconductor calculator with critical temperature {_fmt(inp.get('critical_temp'))} kelvin, operating temperature {_fmt(inp.get('operating_temp'))} kelvin, critical current {_fmt(inp.get('critical_current'))} amperes and field {_fmt(inp.get('field'))} T"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The temperature margin is the critical temperature minus the operating temperature, which is {_fmt(res['margin'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The temperature margin is the critical temperature minus the operating temperature, which is {_fmt(res['margin'])}.", f"The current ratio is one minus the operating temperature over the critical temperature, squared, which is {_fmt(res['current_ratio'])}.", f"The maximum current is the critical current times the current ratio, which is {_fmt(res['max_current'])}."]
def alt_line(inp, res):
    return f"Check the maximum current the other way: the critical current times the current ratio, which is {_fmt(_r5(res['critical_current'] * res['current_ratio']))}."
def alt_agrees(inp, res):
    return abs(res['max_current'] - (_r5(res['critical_current'] * res['current_ratio']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"temperature margin {_fmt(res['margin'])}", f"current ratio {_fmt(res['current_ratio'])}", f"maximum current {_fmt(res['max_current'])}", f"field product {_fmt(res['field_product'])}"]
def seeded_hundred():
    rng = random.Random(1379)
    over = 0
    for _ in range(100):
        critical_temp = rng.randrange(1, 301)
        operating_temp = rng.randrange(1, 301)
        critical_current = rng.randrange(1, 100001)
        field = rng.randrange(10, 10001) / 100
        s = calc_compute({'critical_temp': critical_temp, 'operating_temp': operating_temp, 'critical_current': critical_current, 'field': field})
        if s['margin'] > 5:
            over += 1
    return f'100 seeded superconductor calculators: {over} with temperature margin over five and {100 - over} at or under it.'

inputs = {'critical_temp': 90, 'operating_temp': 80, 'critical_current': 1000, 'field': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

