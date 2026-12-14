"""Demo program for the Electrical Engineering Calculator Database (electrical-engineering-calculator-signature).
Run: python3 demo-electrical-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# electrical-engineering-calculator-signature record 1: What An Electrical Engineering Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for solubility-product
    # constants and beam inertias, where 5-decimal printing loses precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    v = inp.get("voltage_v")
    r = inp.get("resistance_ohm")
    if not _is_num(v) or v < 0:
        return {"error": "The voltage must be a number zero or larger."}
    if not _is_num(r) or r <= 0:
        return {"error": "The resistance must be a number larger than zero."}
    i = v / r
    p = v * v / r
    g = 1.0 / r
    return {"voltage_v": v, "resistance_ohm": r,
            "current_a": _r5(i), "power_w": _r5(p),
            "conductance_per_ohm": _r5(g)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A circuit at " + _fmt(res["voltage_v"]) + " volts across " +
            _fmt(res["resistance_ohm"]) + " ohms gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The current is the voltage over the resistance: " +
            _fmt(res["voltage_v"]) + " over " + _fmt(res["resistance_ohm"]) +
            " is " + _fmt(res["current_a"]) + " amperes.")

def reject_line(inp, res):
    return (f"A circuit at {_fmt(inp.get('voltage_v'))} volts across "
            f"{_fmt(inp.get('resistance_ohm'))} ohms is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A circuit runs at 12 volts across 4 ohms.",
            "The current is 12 over 4, which is 3 amperes.",
            "The power is 12 times 12 over 4, which is 36 watts.",
            "The conductance is one over 4, which is 0.25 per ohm."]

def alt_line(inp, res):
    return ("The current times the resistance is " +
            _fmt(res["current_a"] * res["resistance_ohm"]) +
            " volts, the same voltage.")

def alt_agrees(inp, res):
    return abs(res["current_a"] * res["resistance_ohm"] - res["voltage_v"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"current {_fmt(res['current_a'])} A",
            f"power {_fmt(res['power_w'])} W",
            f"conductance {_fmt(res['conductance_per_ohm'])} per ohm"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.uniform(0.0, 240.0)
        r = rng.uniform(1.0, 1000.0)
        if v / r > 1.0:
            over += 1
    return f"100 seeded circuits: {over} with a current over 1 and {100 - over} at or under it."

inputs = {'voltage_v': 12, 'resistance_ohm': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

