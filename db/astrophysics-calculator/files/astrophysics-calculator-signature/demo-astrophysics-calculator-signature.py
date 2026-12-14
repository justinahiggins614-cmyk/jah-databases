"""Demo program for the Astrophysics Calculator Database (astrophysics-calculator-signature).
Run: python3 demo-astrophysics-calculator-signature.py
The calculator computes from the numbers given.
"""
# astrophysics-calculator-signature record 1: What An Astrophysics Calculator Is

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
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The mass must be a number zero or larger."}
    mass_solar = v
    v = inp.get("radius_solar")
    if not _is_num(v) or v < 0.01 or v > 1000:
        return {"error": "The radius must be a number from one hundredth to one thousand."}
    radius_solar = v

    surface_gravity_earth_g = G_CONST * M_SUN * mass_solar / ((R_SUN_M * radius_solar) ** 2) / 9.80665
    escape_velocity_km_s = math.sqrt(2.0 * G_CONST * M_SUN * mass_solar / (R_SUN_M * radius_solar)) / 1000.0
    density_g_cm3 = M_SUN * mass_solar / (4.0 / 3.0 * math.pi * (R_SUN_M * radius_solar) ** 3) / 1000.0
    mass_earth_masses = mass_solar * M_SUN / M_EARTH

    res = {"mass_solar": mass_solar, "radius_solar": radius_solar}
    res["surface_gravity_earth_g"] = _r5(surface_gravity_earth_g)
    res["escape_velocity_km_s"] = _r5(escape_velocity_km_s)
    res["density_g_cm3"] = _r5(density_g_cm3)
    res["mass_earth_masses"] = _r5(mass_earth_masses)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("mass " + _fmt(res["mass_solar"]) + " solar masses")
    parts.append("radius " + _fmt(res["radius_solar"]) + " solar radii")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("mass " + _fmt(inp.get("mass_solar")) + " solar masses")
    parts.append("radius " + _fmt(inp.get("radius_solar")) + " solar radii")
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
    return [f"surface gravity {_fmt(res['surface_gravity_earth_g'])} Earth gravities", f"escape velocity {_fmt(res['escape_velocity_km_s'])} kilometres per second", f"density {_fmt(res['density_g_cm3'])} grams per cubic centimetre", f"mass {_fmt(res['mass_earth_masses'])} Earth masses"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["surface_gravity_earth_g"] > 10:
            over += 1
    return f"100 seeded astrophysics figures: {over} with surface gravity over 10 and {100 - over} at or under it."

TABLES = {'mass_solar': [0, 1, 2, 10, 100], 'radius_solar': [0.1, 0.5, 1, 10, 100]}

inputs = {'mass_solar': 1, 'radius_solar': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

