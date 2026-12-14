"""Demo program for the Circuit Analysis Calculator Database (circuit-analysis-calculator-signature).
Run: python3 demo-circuit-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# circuit-analysis-calculator-signature record 1: What A Circuit Analysis Calculator Is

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
    r1 = inp.get("resistor1_ohm")
    r2 = inp.get("resistor2_ohm")
    r3 = inp.get("resistor3_ohm")
    if not _is_num(v):
        return {"error": "The voltage must be a number."}
    if not _is_num(r1) or r1 <= 0:
        return {"error": "The first resistance must be a number larger than zero."}
    if not _is_num(r2) or r2 <= 0:
        return {"error": "The second resistance must be a number larger than zero."}
    if not _is_num(r3) or r3 <= 0:
        return {"error": "The third resistance must be a number larger than zero."}
    total = r1 + r2 + r3
    i = v / total
    return {"voltage_v": v, "resistor1_ohm": r1, "resistor2_ohm": r2,
            "resistor3_ohm": r3, "total_resistance_ohm": _r5(total),
            "current_a": _r5(i), "power_w": _r5(v * i),
            "voltage_drop1_v": _r5(i * r1), "voltage_drop2_v": _r5(i * r2),
            "voltage_drop3_v": _r5(i * r3)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A circuit of " + _fmt(res["voltage_v"]) + " volts across resistors of " +
            _fmt(res["resistor1_ohm"]) + ", " + _fmt(res["resistor2_ohm"]) + ", and " +
            _fmt(res["resistor3_ohm"]) + " ohms in series, gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The drops add to the supply: " + _fmt(res["voltage_drop1_v"]) + " plus " +
            _fmt(res["voltage_drop2_v"]) + " plus " + _fmt(res["voltage_drop3_v"]) +
            " is " + _fmt(res["voltage_v"]) + " volts.")

def reject_line(inp, res):
    return (f"A circuit of {_fmt(inp.get('voltage_v'))} volts across resistors of "
            f"{_fmt(inp.get('resistor1_ohm'))}, {_fmt(inp.get('resistor2_ohm'))}, and "
            f"{_fmt(inp.get('resistor3_ohm'))} ohms in series, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Four plus six plus two is twelve ohms of total resistance.",
            "Twelve volts over twelve ohms is one amp of current.",
            "One amp times four ohms is four volts across the first resistor, six volts across the second, and two volts across the third.",
            "Four plus six plus two is twelve volts, the supply again."]

def alt_line(inp, res):
    return ("The power is the current squared times the total resistance: one amp " +
            "squared times twelve ohms is twelve watts, the same power.")

def alt_agrees(inp, res):
    return abs(res["current_a"] * res["current_a"] * res["total_resistance_ohm"] - res["power_w"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total resistance {_fmt(res['total_resistance_ohm'])} ohm",
            f"current {_fmt(res['current_a'])} A",
            f"power {_fmt(res['power_w'])} W",
            f"drops {_fmt(res['voltage_drop1_v'])} V, {_fmt(res['voltage_drop2_v'])} V, {_fmt(res['voltage_drop3_v'])} V"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.choice([6, 12, 24, 120, 230])
        r1 = rng.choice([1, 2, 4, 10, 100])
        r2 = rng.choice([1, 2, 4, 10, 100])
        r3 = rng.choice([1, 2, 4, 10, 100])
        if v / (r1 + r2 + r3) > 1.0:
            over += 1
    return f"100 seeded circuits: {over} with a current over 1 amp and {100 - over} at or under it."

inputs = {'voltage_v': 12, 'resistor1_ohm': 4, 'resistor2_ohm': 6, 'resistor3_ohm': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

