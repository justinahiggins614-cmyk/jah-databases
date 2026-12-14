"""Demo program for the Celestial Coordinate Calculator Database (celestial-coordinate-calculator-signature).
Run: python3 demo-celestial-coordinate-calculator-signature.py
The calculator computes from the numbers given.
"""
# celestial-coordinate-calculator-signature record 1: What A Celestial Coordinate Calculator Is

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
    v = inp.get("ra1_h")
    if not _is_num(v) or v < 0 or v > 24:
        return {"error": "The first right ascension must be a number from zero to twenty-four."}
    ra1_h = v
    v = inp.get("dec1_deg")
    if not _is_num(v) or v < -90 or v > 90:
        return {"error": "The first declination must be a number from minus ninety to ninety."}
    dec1_deg = v
    v = inp.get("ra2_h")
    if not _is_num(v) or v < 0 or v > 24:
        return {"error": "The second right ascension must be a number from zero to twenty-four."}
    ra2_h = v
    v = inp.get("dec2_deg")
    if not _is_num(v) or v < -90 or v > 90:
        return {"error": "The second declination must be a number from minus ninety to ninety."}
    dec2_deg = v

    dra_rad = math.radians((ra2_h - ra1_h) * 15.0)
    p1 = math.radians(dec1_deg)
    p2 = math.radians(dec2_deg)
    hav = math.sin(math.radians(dec2_deg - dec1_deg) / 2.0) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dra_rad / 2.0) ** 2
    hav = min(hav, 1.0)
    angular_separation_deg = math.degrees(2.0 * math.asin(math.sqrt(hav)))
    angular_separation_arcmin = angular_separation_deg * 60.0
    ra_degrees = ra1_h * 15.0
    position_angle_deg = math.degrees(math.atan2(math.sin(dra_rad), math.cos(p1) * math.tan(p2) - math.sin(p1) * math.cos(dra_rad)))
    if position_angle_deg < 0:
        position_angle_deg = position_angle_deg + 360.0

    res = {"ra1_h": ra1_h, "dec1_deg": dec1_deg, "ra2_h": ra2_h, "dec2_deg": dec2_deg}
    res["angular_separation_deg"] = _r5(angular_separation_deg)
    res["angular_separation_arcmin"] = _r5(angular_separation_arcmin)
    res["ra_degrees"] = _r5(ra_degrees)
    res["position_angle_deg"] = _r5(position_angle_deg)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("first right ascension " + _fmt(res["ra1_h"]) + " hours")
    parts.append("first declination " + _fmt(res["dec1_deg"]) + " degrees")
    parts.append("second right ascension " + _fmt(res["ra2_h"]) + " hours")
    parts.append("second declination " + _fmt(res["dec2_deg"]) + " degrees")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("first right ascension " + _fmt(inp.get("ra1_h")) + " hours")
    parts.append("first declination " + _fmt(inp.get("dec1_deg")) + " degrees")
    parts.append("second right ascension " + _fmt(inp.get("ra2_h")) + " hours")
    parts.append("second declination " + _fmt(inp.get("dec2_deg")) + " degrees")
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
    return [f"angular separation {_fmt(res['angular_separation_deg'])} degrees", f"separation in arcminutes {_fmt(res['angular_separation_arcmin'])} arcminutes", f"first right ascension {_fmt(res['ra_degrees'])} degrees", f"position angle {_fmt(res['position_angle_deg'])} degrees"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["angular_separation_deg"] > 45:
            over += 1
    return f"100 seeded celestial separations: {over} with angular separation over 45 and {100 - over} at or under it."

TABLES = {'ra1_h': [0, 2, 6, 12, 18], 'dec1_deg': [-45, 0, 30, 60], 'ra2_h': [1, 5, 12, 23], 'dec2_deg': [-20, 0, 45, 80]}

inputs = {'ra1_h': 2, 'dec1_deg': 30, 'ra2_h': 5, 'dec2_deg': -20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

