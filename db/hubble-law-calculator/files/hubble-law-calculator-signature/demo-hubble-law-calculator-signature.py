"""Demo program for the Hubble Law Calculator Database (hubble-law-calculator-signature).
Run: python3 demo-hubble-law-calculator-signature.py
The calculator computes from the numbers given.
"""
# hubble-law-calculator-signature record 1: What A Hubble Law Calculator Is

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
    v = inp.get("distance_mpc")
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The distance must be a number from zero to one thousand."}
    distance_mpc = v
    v = inp.get("hubble_h0")
    if not _is_num(v) or v < 20 or v > 200:
        return {"error": "The Hubble constant must be a number from twenty to two hundred."}
    hubble_h0 = v

    recession_velocity_km_s = hubble_h0 * distance_mpc
    hubble_time_gyr = MPC_KM / hubble_h0 / SEC_YEAR / 1000000000.0
    distance_million_ly = distance_mpc * 3.26156
    redshift_approx = recession_velocity_km_s / C_LIGHT_KMS

    res = {"distance_mpc": distance_mpc, "hubble_h0": hubble_h0}
    res["recession_velocity_km_s"] = _r5(recession_velocity_km_s)
    res["hubble_time_gyr"] = _r5(hubble_time_gyr)
    res["distance_million_ly"] = _r5(distance_million_ly)
    res["redshift_approx"] = _r5(redshift_approx)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("distance " + _fmt(res["distance_mpc"]) + " megaparsecs")
    parts.append("Hubble constant " + _fmt(res["hubble_h0"]) + " kilometres per second per megaparsec")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("distance " + _fmt(inp.get("distance_mpc")) + " megaparsecs")
    parts.append("Hubble constant " + _fmt(inp.get("hubble_h0")) + " kilometres per second per megaparsec")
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
    return [f"recession velocity {_fmt(res['recession_velocity_km_s'])} kilometres per second", f"Hubble time {_fmt(res['hubble_time_gyr'])} billions of years", f"distance {_fmt(res['distance_million_ly'])} millions of light years", f"redshift {_fmt(res['redshift_approx'])} times"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["recession_velocity_km_s"] > 1000:
            over += 1
    return f"100 seeded Hubble velocities: {over} with recession velocity over 1000 and {100 - over} at or under it."

TABLES = {'distance_mpc': [1, 10, 100, 500], 'hubble_h0': [50, 67, 70, 90]}

inputs = {'distance_mpc': 100, 'hubble_h0': 70}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

