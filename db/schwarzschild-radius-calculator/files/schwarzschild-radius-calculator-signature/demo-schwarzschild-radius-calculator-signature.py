"""Demo program for the Schwarzschild Radius Calculator Database (schwarzschild-radius-calculator-signature).
Run: python3 demo-schwarzschild-radius-calculator-signature.py
The calculator computes from the numbers given.
"""
# schwarzschild-radius-calculator-signature record 1: What A Schwarzschild Radius Calculator Is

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
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)

# Astronomy constants, identical in the Python prelude and the JS prelude
# below, and matching wave 56's general-relativity calculator (G, c,
# solar mass, Earth mass) so Schwarzschild radii agree exactly.
G_CONST = 6.67430e-11
C_LIGHT = 299792458
C_LIGHT_KMS = 299792.458
M_SUN = 1.98847e30
M_EARTH = 5.972e24
R_SUN_M = 6.9634e8
R_SUN_KM = 696340.0
R_EARTH_KM = 6371.0
AU_KM = 1.495978707e8
MPC_KM = 3.085677581e19
SIGMA = 5.670374419e-8
SEC_YEAR = 31557600.0
LIGHT_MIN_KM = 17987547.48
T_SUN_K = 5778.0


def calc_compute(inp):
    v = inp.get("mass_solar")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The mass must be a number zero or larger."}
    mass_solar = v

    schwarzschild_radius_km = 2.0 * G_CONST * mass_solar * M_SUN / (C_LIGHT * C_LIGHT) / 1000.0
    schwarzschild_radius_m = schwarzschild_radius_km * 1000.0
    diameter_km = 2.0 * schwarzschild_radius_km
    circumference_km = 2.0 * math.pi * schwarzschild_radius_km

    res = {"mass_solar": mass_solar}
    res["schwarzschild_radius_km"] = _r5(schwarzschild_radius_km)
    res["schwarzschild_radius_m"] = _r5(schwarzschild_radius_m)
    res["diameter_km"] = _r5(diameter_km)
    res["circumference_km"] = _r5(circumference_km)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("mass " + _fmt(res["mass_solar"]) + " solar masses")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("mass " + _fmt(inp.get("mass_solar")) + " solar masses")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Schwarzschild radius {_fmt(res['schwarzschild_radius_km'])} kilometres", f"Schwarzschild radius {_fmt(res['schwarzschild_radius_m'])} metres", f"diameter {_fmt(res['diameter_km'])} kilometres", f"circumference {_fmt(res['circumference_km'])} kilometres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["schwarzschild_radius_km"] > 3:
            over += 1
    return f"100 seeded Schwarzschild radii: {over} with Schwarzschild radius over 3 and {100 - over} at or under it."

TABLES = {'mass_solar': [0, 1, 10, 1000, 1000000]}

inputs = {'mass_solar': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

