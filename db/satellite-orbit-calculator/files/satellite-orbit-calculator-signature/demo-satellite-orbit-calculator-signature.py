"""Demo program for the Satellite Orbit Calculator Database (satellite-orbit-calculator-signature).
Run: python3 demo-satellite-orbit-calculator-signature.py
The calculator computes from the numbers given.
"""
# satellite-orbit-calculator-signature record 1: What A Satellite Orbit Calculator Is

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
    v = inp.get("body_radius_m")
    if not _is_num(v) or v < 1000000 or v > 1000000000:
        return {"error": "The body radius must be a number larger than zero."}
    body_radius_m = v
    v = inp.get("altitude_m")
    if not _is_num(v) or v < 0 or v > 1000000000:
        return {"error": "The altitude must be a number zero or larger."}
    altitude_m = v

    _mu = 6.67430e-11 * central_mass_kg
    orbit_radius_m = body_radius_m + altitude_m
    orbital_velocity_m_s = math.sqrt(_mu / orbit_radius_m)
    period_seconds = 2.0 * math.pi * math.sqrt(orbit_radius_m ** 3 / _mu)
    period_hours = period_seconds / 3600.0
    escape_velocity_m_s = math.sqrt(2.0 * _mu / orbit_radius_m)

    res = {"central_mass_kg": central_mass_kg, "body_radius_m": body_radius_m, "altitude_m": altitude_m}
    res["orbit_radius_m"] = _r5(orbit_radius_m)
    res["orbital_velocity_m_s"] = _r5(orbital_velocity_m_s)
    res["period_seconds"] = _r5(period_seconds)
    res["period_hours"] = _r5(period_hours)
    res["escape_velocity_m_s"] = _r5(escape_velocity_m_s)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("central mass " + _fmt(res["central_mass_kg"]) + " kilograms")
    parts.append("body radius " + _fmt(res["body_radius_m"]) + " metres")
    parts.append("altitude " + _fmt(res["altitude_m"]) + " metres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("central mass " + _fmt(inp.get("central_mass_kg")) + " kilograms")
    parts.append("body radius " + _fmt(inp.get("body_radius_m")) + " metres")
    parts.append("altitude " + _fmt(inp.get("altitude_m")) + " metres")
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
    return [f"orbit radius {_fmt(res['orbit_radius_m'])} metres", f"orbital velocity {_fmt(res['orbital_velocity_m_s'])} metres per second", f"orbital period {_fmt(res['period_seconds'])} seconds", f"orbital period {_fmt(res['period_hours'])} hours", f"escape velocity {_fmt(res['escape_velocity_m_s'])} metres per second"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["orbit_radius_m"] > 7000000:
            over += 1
    return f"100 seeded satellite orbits: {over} with orbit radius over 7000000 and {100 - over} at or under it."

TABLES = {'central_mass_kg': [5.972e+24, 7.348e+22, 1.989e+30], 'body_radius_m': [6371000, 1737000, 696340000], 'altitude_m': [0, 400000, 35786000]}

inputs = {'central_mass_kg': 5.972e+24, 'body_radius_m': 6371000, 'altitude_m': 400000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

