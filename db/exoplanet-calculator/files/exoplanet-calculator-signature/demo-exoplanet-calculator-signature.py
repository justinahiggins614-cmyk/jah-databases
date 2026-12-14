"""Demo program for the Exoplanet Calculator Database (exoplanet-calculator-signature).
Run: python3 demo-exoplanet-calculator-signature.py
The calculator computes from the numbers given.
"""
# exoplanet-calculator-signature record 1: What An Exoplanet Calculator Is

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
    v = inp.get("planet_radius_earth")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The planet radius must be a number zero or larger."}
    planet_radius_earth = v
    v = inp.get("star_radius_solar")
    if not _is_num(v) or v < 0.1 or v > 100:
        return {"error": "The star radius must be a number from one tenth to one hundred."}
    star_radius_solar = v
    v = inp.get("orbital_distance_au")
    if not _is_num(v) or v < 0.01 or v > 1000:
        return {"error": "The orbital distance must be a number from one hundredth to one thousand."}
    orbital_distance_au = v
    v = inp.get("star_mass_solar")
    if not _is_num(v) or v < 0.1 or v > 100:
        return {"error": "The star mass must be a number from one tenth to one hundred."}
    star_mass_solar = v

    transit_depth_percent = ((planet_radius_earth * R_EARTH_KM) / (star_radius_solar * R_SUN_KM)) ** 2 * 100.0
    equilibrium_temp_k = 278.0 / math.sqrt(orbital_distance_au)
    orbital_period_days = 365.25 * math.sqrt(orbital_distance_au ** 3 / star_mass_solar)
    orbital_period_years = orbital_period_days / 365.25

    res = {"planet_radius_earth": planet_radius_earth, "star_radius_solar": star_radius_solar, "orbital_distance_au": orbital_distance_au, "star_mass_solar": star_mass_solar}
    res["transit_depth_percent"] = _r5(transit_depth_percent)
    res["equilibrium_temp_k"] = _r5(equilibrium_temp_k)
    res["orbital_period_days"] = _r5(orbital_period_days)
    res["orbital_period_years"] = _r5(orbital_period_years)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("planet radius " + _fmt(res["planet_radius_earth"]) + " Earth radii")
    parts.append("star radius " + _fmt(res["star_radius_solar"]) + " solar radii")
    parts.append("orbital distance " + _fmt(res["orbital_distance_au"]) + " astronomical units")
    parts.append("star mass " + _fmt(res["star_mass_solar"]) + " solar masses")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("planet radius " + _fmt(inp.get("planet_radius_earth")) + " Earth radii")
    parts.append("star radius " + _fmt(inp.get("star_radius_solar")) + " solar radii")
    parts.append("orbital distance " + _fmt(inp.get("orbital_distance_au")) + " astronomical units")
    parts.append("star mass " + _fmt(inp.get("star_mass_solar")) + " solar masses")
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
    return [f"transit depth {_fmt(res['transit_depth_percent'])} percent", f"equilibrium temperature {_fmt(res['equilibrium_temp_k'])} kelvin", f"orbital period {_fmt(res['orbital_period_days'])} days", f"orbital period {_fmt(res['orbital_period_years'])} years"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["transit_depth_percent"] > 0.01:
            over += 1
    return f"100 seeded exoplanet transits: {over} with transit depth over 0.01 and {100 - over} at or under it."

TABLES = {'planet_radius_earth': [0, 1, 2, 4, 10], 'star_radius_solar': [0.5, 1, 2, 5], 'orbital_distance_au': [0.05, 0.25, 1, 5, 10], 'star_mass_solar': [0.5, 1, 2, 5]}

inputs = {'planet_radius_earth': 1, 'star_radius_solar': 1, 'orbital_distance_au': 1, 'star_mass_solar': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

