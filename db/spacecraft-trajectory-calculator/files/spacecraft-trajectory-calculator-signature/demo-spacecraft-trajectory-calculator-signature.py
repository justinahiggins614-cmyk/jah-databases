"""Demo program for the Spacecraft Trajectory Calculator Database (spacecraft-trajectory-calculator-signature).
Run: python3 demo-spacecraft-trajectory-calculator-signature.py
The calculator computes from the numbers given.
"""
# spacecraft-trajectory-calculator-signature record 1: What A Spacecraft Trajectory Calculator Is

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
            return str(int(v)) if abs(v) < 2 ** 53 else f"{v:.5f}"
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
    # Snap: a value within 4 ulps of a whole number is that whole number, so
    # a one-ulp log divergence between Python and Node cannot flip a
    # .00000/.99999 rounding. The tolerance is 4 ulps, NOT 1e-9 relative:
    # 1e-9 relative at 1e13 is ~10000, which would corrupt real values
    # (9460730472580.8 sits 0.2 from an integer).
    # Non-finite values pass through untouched: the caller's finite check
    # turns them into an honest error (a parabolic trajectory has no finite
    # semi-major axis, and math.floor(inf) would raise instead).
    if not math.isfinite(float(v)):
        return float(v)
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    if r == 0:
        return 0.0
    _n = round(r)
    if _n != 0 and abs(r - _n) <= 4 * 2 ** -52 * abs(_n):
        return float(_n)
    return r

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


def calc_compute(inp):
    v = inp.get("central_mass_kg")
    if not _is_num(v) or v < 1e+20 or v > 2e+30:
        return {"error": "The central mass must be a number larger than zero."}
    central_mass_kg = v
    v = inp.get("radius_m")
    if not _is_num(v) or v < 1000000 or v > 1000000000:
        return {"error": "The distance from the centre must be a number larger than zero."}
    radius_m = v
    v = inp.get("velocity_m_s")
    if not _is_num(v) or v < 0 or v > 20000:
        return {"error": "The speed must be a number zero or larger."}
    velocity_m_s = v
    v = inp.get("flight_path_angle_deg")
    if not _is_num(v) or v < -80 or v > 80:
        return {"error": "The flight path angle must be a number from minus eighty to eighty degrees."}
    flight_path_angle_deg = v

    _mu = 6.67430e-11 * central_mass_kg
    specific_energy_j_kg = velocity_m_s * velocity_m_s / 2.0 - _mu / radius_m
    _den = 2.0 / radius_m - velocity_m_s * velocity_m_s / _mu
    semi_major_axis_m = (1.0 / _den) if _den != 0 else float("inf")
    _h = radius_m * velocity_m_s * math.cos(math.radians(flight_path_angle_deg))
    eccentricity = math.sqrt(max(0.0, 1.0 + 2.0 * specific_energy_j_kg * _h * _h / (_mu * _mu)))
    periapsis_m = semi_major_axis_m * (1.0 - eccentricity)

    res = {"central_mass_kg": central_mass_kg, "radius_m": radius_m, "velocity_m_s": velocity_m_s, "flight_path_angle_deg": flight_path_angle_deg}
    res["specific_energy_j_kg"] = _r5(specific_energy_j_kg)
    res["semi_major_axis_m"] = _r5(semi_major_axis_m)
    res["eccentricity"] = _r5(eccentricity)
    res["periapsis_m"] = _r5(periapsis_m)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("central mass " + _fmt(res["central_mass_kg"]) + " kilograms")
    parts.append("distance from the centre " + _fmt(res["radius_m"]) + " metres")
    parts.append("speed " + _fmt(res["velocity_m_s"]) + " metres per second")
    parts.append("flight path angle " + _fmt(res["flight_path_angle_deg"]) + " degrees")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("central mass " + _fmt(inp.get("central_mass_kg")) + " kilograms")
    parts.append("distance from the centre " + _fmt(inp.get("radius_m")) + " metres")
    parts.append("speed " + _fmt(inp.get("velocity_m_s")) + " metres per second")
    parts.append("flight path angle " + _fmt(inp.get("flight_path_angle_deg")) + " degrees")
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
    return [f"specific orbital energy {_fmt(res['specific_energy_j_kg'])} joules per kilogram", f"semi-major axis {_fmt(res['semi_major_axis_m'])} metres", f"eccentricity {_fmt(res['eccentricity'])} none", f"periapsis {_fmt(res['periapsis_m'])} metres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["specific_energy_j_kg"] > 0:
            over += 1
    return f"100 seeded spacecraft trajectories: {over} with specific orbital energy over 0 and {100 - over} at or under it."

TABLES = {'central_mass_kg': [5.972e+24], 'radius_m': [6671000, 6771000], 'velocity_m_s': [1000, 7672.49, 9000, 12000], 'flight_path_angle_deg': [0, 30]}

inputs = {'central_mass_kg': 5.972e+24, 'radius_m': 6771000, 'velocity_m_s': 7672.49, 'flight_path_angle_deg': 0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

