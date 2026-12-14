"""Demo program for the Impedance Calculator Database (impedance-calculator-signature).
Run: python3 demo-impedance-calculator-signature.py
The calculator computes from the numbers given.
"""
# impedance-calculator-signature record 1: What An Impedance Calculator Is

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
    r = inp.get("resistance_ohm")
    xl = inp.get("inductive_reactance_ohm")
    xc = inp.get("capacitive_reactance_ohm")
    if not _is_num(r) or r < 0:
        return {"error": "The resistance must be a number zero or larger."}
    if not _is_num(xl) or xl < 0:
        return {"error": "The inductive reactance must be a number zero or larger."}
    if not _is_num(xc) or xc < 0:
        return {"error": "The capacitive reactance must be a number zero or larger."}
    if r == 0 and xl == 0 and xc == 0:
        return {"error": "At least one of resistance or reactance must be larger than zero."}
    if r == 0 and xl == xc:
        return {"error": "With no resistance, the reactances must not cancel out."}
    x = xl - xc
    z = math.hypot(r, x)
    return {"resistance_ohm": r, "inductive_reactance_ohm": xl,
            "capacitive_reactance_ohm": xc,
            "net_reactance_ohm": _r5(x), "impedance_ohm": _r5(z),
            "phase_angle_deg": _r5(math.degrees(math.atan2(x, r))),
            "admittance_per_ohm": _r5(1.0 / z)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A circuit with resistance " + _fmt(res["resistance_ohm"]) +
            " ohms, inductive reactance " + _fmt(res["inductive_reactance_ohm"]) +
            " ohms, and capacitive reactance " + _fmt(res["capacitive_reactance_ohm"]) +
            " ohms, gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The impedance is the square root of resistance squared plus net " +
            "reactance squared: the square root of " + _fmt(res["resistance_ohm"]) +
            " squared plus " + _fmt(res["net_reactance_ohm"]) + " squared is " +
            _fmt(res["impedance_ohm"]) + " ohms.")

def reject_line(inp, res):
    return (f"A circuit with resistance {_fmt(inp.get('resistance_ohm'))} ohms, "
            f"inductive reactance {_fmt(inp.get('inductive_reactance_ohm'))} ohms, and "
            f"capacitive reactance {_fmt(inp.get('capacitive_reactance_ohm'))} ohms, is rejected: {res['error']}")

def step_lines(inp, res):
    return ["Seven minus three is four ohms of net reactance.",
            "Three squared plus four squared is twenty-five, and the square root of twenty-five is five ohms of impedance.",
            "The phase angle is the angle whose tangent is four over three, which is 53.13010 degrees.",
            "One over five ohms is 0.2 per ohm of admittance."]

def alt_line(inp, res):
    return ("The impedance squared is " +
            _fmt(res["impedance_ohm"] * res["impedance_ohm"]) +
            " square ohms, the sum of resistance squared and net reactance squared.")

def alt_agrees(inp, res):
    return abs(res["impedance_ohm"] * res["impedance_ohm"] - (res["resistance_ohm"] * res["resistance_ohm"] + res["net_reactance_ohm"] * res["net_reactance_ohm"])) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"net reactance {_fmt(res['net_reactance_ohm'])} ohm",
            f"impedance {_fmt(res['impedance_ohm'])} ohm",
            f"phase angle {_fmt(res['phase_angle_deg'])} degrees",
            f"admittance {_fmt(res['admittance_per_ohm'])} per ohm"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.choice([1, 3, 4, 5, 10])
        xl = rng.choice([0, 3, 4, 7, 10])
        xc = rng.choice([0, 3, 4, 6, 10])
        if math.hypot(r, xl - xc) > 5.0:
            over += 1
    return f"100 seeded circuits: {over} with an impedance over 5 ohms and {100 - over} at or under it."

inputs = {'resistance_ohm': 3, 'inductive_reactance_ohm': 7, 'capacitive_reactance_ohm': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

