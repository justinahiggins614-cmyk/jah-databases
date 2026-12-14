"""Demo program for the Stellar Luminosity Calculator Database (stellar-luminosity-calculator-signature).
Run: python3 demo-stellar-luminosity-calculator-signature.py
The calculator computes from the numbers given.
"""
# stellar-luminosity-calculator-signature record 1: What A Stellar Luminosity Calculator Is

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
    v = inp.get("radius_solar")
    if not _is_num(v) or v < 0 or v > 2000:
        return {"error": "The radius must be a number zero or larger."}
    radius_solar = v
    v = inp.get("temp_K")
    if not _is_num(v) or v < 1000 or v > 200000:
        return {"error": "The surface temperature must be a number from one thousand to two hundred thousand."}
    temp_K = v
    v = inp.get("distance_pc")
    if not _is_num(v) or v < 0.1 or v > 1000000:
        return {"error": "The distance must be a number from one tenth to one million."}
    distance_pc = v

    luminosity_solar = radius_solar * radius_solar * (temp_K / T_SUN_K) ** 4
    luminosity_watts_scaled = 3.828 * luminosity_solar
    surface_flux_w_m2 = SIGMA * temp_K ** 4
    brightness_vs_sun_at_10pc = luminosity_solar / (distance_pc / 10.0) ** 2

    res = {"radius_solar": radius_solar, "temp_K": temp_K, "distance_pc": distance_pc}
    res["luminosity_solar"] = _r5(luminosity_solar)
    res["luminosity_watts_scaled"] = _r5(luminosity_watts_scaled)
    res["surface_flux_w_m2"] = _r5(surface_flux_w_m2)
    res["brightness_vs_sun_at_10pc"] = _r5(brightness_vs_sun_at_10pc)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("radius " + _fmt(res["radius_solar"]) + " solar radii")
    parts.append("surface temperature " + _fmt(res["temp_K"]) + " kelvin")
    parts.append("distance " + _fmt(res["distance_pc"]) + " parsecs")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("radius " + _fmt(inp.get("radius_solar")) + " solar radii")
    parts.append("surface temperature " + _fmt(inp.get("temp_K")) + " kelvin")
    parts.append("distance " + _fmt(inp.get("distance_pc")) + " parsecs")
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
    return [f"luminosity {_fmt(res['luminosity_solar'])} solar luminosities", f"luminosity in watts {_fmt(res['luminosity_watts_scaled'])} watts times ten to the twenty sixth", f"surface flux {_fmt(res['surface_flux_w_m2'])} watts per square metre", f"brightness beside the Sun at ten parsecs {_fmt(res['brightness_vs_sun_at_10pc'])} times the Sun"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["luminosity_solar"] > 1:
            over += 1
    return f"100 seeded stellar luminosities: {over} with luminosity over 1 and {100 - over} at or under it."

TABLES = {'radius_solar': [0, 0.5, 1, 10, 100], 'temp_K': [3000, 5778, 10000, 30000], 'distance_pc': [1, 10, 100, 1000]}

inputs = {'radius_solar': 1, 'temp_K': 5778, 'distance_pc': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

