"""Demo program for the Fusion Reaction Rate Calculator Database (fusion-reaction-rate-calculator-signature).
Run: python3 demo-fusion-reaction-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# fusion-reaction-rate-calculator-signature record 1: What A Fusion Reaction Rate Calculator Is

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
    temp_kev = inp.get("temp_kev")
    density = inp.get("density")
    cross_barns = inp.get("cross_barns")
    if not _is_num(temp_kev) or temp_kev < 1 or temp_kev > 100:
        return {"error": "The temperature must be a number from one to one hundred."}
    if not _is_num(density) or density < 0.1 or density > 100:
        return {"error": "The density must be a number from one tenth to one hundred."}
    if not _is_num(cross_barns) or cross_barns < 0.001 or cross_barns > 10:
        return {"error": "The cross section must be a number from one thousandth to ten."}
    reactivity = _r5(cross_barns * math.sqrt(temp_kev))
    rate = _r5(density * density * reactivity)
    power_density = _r5(rate * 17.6 * 0.01)
    reactions_billions = _r5(rate * 100)
    return {"temp_kev": temp_kev, "density": density, "cross_barns": cross_barns, "reactivity": reactivity, "rate": rate, "power_density": power_density, "reactions_billions": reactions_billions}
def _inputs_phrase(inp):
    return f"A fusion reaction rate calculator with temperature {_fmt(inp.get('temp_kev'))} kiloelectronvolts, density {_fmt(inp.get('density'))}, cross section {_fmt(inp.get('cross_barns'))} barns"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The reactivity is {_fmt(inp.get('cross_barns'))} times the square root of {_fmt(inp.get('temp_kev'))}, which is {_fmt(res['reactivity'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The reactivity is {_fmt(inp.get('cross_barns'))} times the square root of {_fmt(inp.get('temp_kev'))}, which is {_fmt(res['reactivity'])}.", f"The reaction rate is {_fmt(inp.get('density'))} squared times {_fmt(res['reactivity'])}, which is {_fmt(res['rate'])}.", f"The power density is {_fmt(res['rate'])} times seventeen point six times nought point nought one, which is {_fmt(res['power_density'])}."]
def alt_line(inp, res):
    return f"Check the reactivity the other way: the cross section times the square root of the temperature is {_fmt(_r5(res['cross_barns'] * math.sqrt(res['temp_kev'])))}, which is the reactivity."
def alt_agrees(inp, res):
    return abs(res['reactivity'] - (res['cross_barns'] * math.sqrt(res['temp_kev']))) <= 0.00001 * max(1, abs(res['reactivity']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"reactivity {_fmt(res['reactivity'])}", f"reaction rate {_fmt(res['rate'])}", f"power density {_fmt(res['power_density'])}", f"reactions {_fmt(res['reactions_billions'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"temp_kev": rng.randrange(100, 10001) / 100, "density": rng.randrange(10, 10001) / 100, "cross_barns": rng.randrange(0, 1001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['reactivity'] > 0.3:
            over += 1
    return f'100 seeded fusion reaction rate calculators: {over} with reactivity over 0.3 and {100 - over} at or under it.'

inputs = {'temp_kev': 10, 'density': 10, 'cross_barns': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

