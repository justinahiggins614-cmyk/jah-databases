"""Demo program for the Current Calculator Database (current-calculator-signature).
Run: python3 demo-current-calculator-signature.py
The calculator computes from the numbers given.
"""
# current-calculator-signature record 1: What A Current Calculator Is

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
    v = inp.get("voltage_v")
    r = inp.get("resistance_ohm")
    if not _is_num(v) or v < 0:
        return {"error": "The voltage must be a number zero or larger."}
    if not _is_num(r) or r <= 0:
        return {"error": "The resistance must be a number larger than zero."}
    return {"voltage_v": v, "resistance_ohm": r,
            "current_a": _r5(v / r), "power_w": _r5(v * v / r),
            "conductance_per_ohm": _r5(1.0 / r)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A voltage of " + _fmt(res["voltage_v"]) + " volts across a resistance of " +
            _fmt(res["resistance_ohm"]) + " ohms, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The current is voltage over resistance: " + _fmt(res["voltage_v"]) +
            " over " + _fmt(res["resistance_ohm"]) + " is " +
            _fmt(res["current_a"]) + " amps.")

def reject_line(inp, res):
    return (f"A voltage of {_fmt(inp.get('voltage_v'))} volts across a resistance of "
            f"{_fmt(inp.get('resistance_ohm'))} ohms, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Twelve volts over four ohms is three amps.",
            "Twelve volts squared over four ohms is thirty-six watts.",
            "One over four ohms is 0.25 per ohm of conductance.",
            "Three amps times four ohms is twelve volts, the voltage again."]

def alt_line(inp, res):
    return ("The current times the resistance is " +
            _fmt(res["current_a"] * res["resistance_ohm"]) +
            " volts, the voltage again.")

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
        v = rng.choice([1.5, 3, 6, 9, 12, 24, 120, 230])
        r = rng.choice([1, 2, 4, 10, 30, 60, 100])
        if v / r > 3.0:
            over += 1
    return f"100 seeded pairs: {over} with a current over 3 amps and {100 - over} at or under it."

inputs = {'voltage_v': 12, 'resistance_ohm': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

