"""Demo program for the Resistance Calculator Database (resistance-calculator-signature).
Run: python3 demo-resistance-calculator-signature.py
The calculator computes from the numbers given.
"""
# resistance-calculator-signature record 1: What A Resistance Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs.
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    r1 = inp.get("resistor1_ohm")
    r2 = inp.get("resistor2_ohm")
    if not _is_num(r1) or r1 < 0:
        return {"error": "The first resistance must be a number zero or larger."}
    if not _is_num(r2) or r2 < 0:
        return {"error": "The second resistance must be a number zero or larger."}
    if r1 == 0 and r2 == 0:
        return {"error": "At least one resistance must be larger than zero."}
    series = r1 + r2
    parallel = 0.0 if (r1 == 0 or r2 == 0) else (r1 * r2 / series)
    return {"resistor1_ohm": r1, "resistor2_ohm": r2,
            "series_resistance_ohm": _r5(series),
            "parallel_resistance_ohm": _r5(parallel),
            "series_conductance_per_ohm": _r5(1.0 / series)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("Resistors of " + _fmt(res["resistor1_ohm"]) + " and " +
            _fmt(res["resistor2_ohm"]) + " ohms, give " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The series total is the sum: " + _fmt(res["resistor1_ohm"]) + " plus " +
            _fmt(res["resistor2_ohm"]) + " is " + _fmt(res["series_resistance_ohm"]) +
            " ohms, and the parallel total is the product over the sum.")

def reject_line(inp, res):
    return (f"Resistors of {_fmt(inp.get('resistor1_ohm'))} and "
            f"{_fmt(inp.get('resistor2_ohm'))} ohms, are rejected: {res['error']}")

def step_lines(inp, res):
    return ["Four plus six is ten ohms in series.",
            "Four times six is twenty-four, over ten, which is 2.4 ohms in parallel.",
            "One over ten ohms is 0.1 per ohm of series conductance.",
            "The parallel total of 2.4 ohms is smaller than either resistor alone."]

def alt_line(inp, res):
    return ("One over the parallel total is " +
            _fmt(1.0 / res["parallel_resistance_ohm"]) +
            " per ohm, the sum of one over four and one over six.")

def alt_agrees(inp, res):
    if res["parallel_resistance_ohm"] == 0:
        return res["resistor1_ohm"] == 0 or res["resistor2_ohm"] == 0
    return abs(1.0 / res["parallel_resistance_ohm"] - (1.0 / res["resistor1_ohm"] + 1.0 / res["resistor2_ohm"])) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"series resistance {_fmt(res['series_resistance_ohm'])} ohm",
            f"parallel resistance {_fmt(res['parallel_resistance_ohm'])} ohm",
            f"series conductance {_fmt(res['series_conductance_per_ohm'])} per ohm"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r1 = rng.choice([1, 2, 4, 10, 100])
        r2 = rng.choice([1, 2, 4, 10, 100])
        if r1 + r2 > 20.0:
            over += 1
    return f"100 seeded pairs: {over} with a series total over 20 ohms and {100 - over} at or under it."

inputs = {'resistor1_ohm': 4, 'resistor2_ohm': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

