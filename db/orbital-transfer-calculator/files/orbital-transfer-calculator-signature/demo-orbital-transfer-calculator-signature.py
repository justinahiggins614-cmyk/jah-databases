"""Demo program for the Orbital Transfer Calculator Database (orbital-transfer-calculator-signature).
Run: python3 demo-orbital-transfer-calculator-signature.py
The calculator computes from the numbers given.
"""
# orbital-transfer-calculator-signature record 1: What An Orbital Transfer Calculator Is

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
    v = inp.get("radius_1_m")
    if not _is_num(v) or v < 1000000 or v > 1000000000:
        return {"error": "The starting orbit radius must be a number larger than zero."}
    radius_1_m = v
    v = inp.get("radius_2_m")
    if not _is_num(v) or v < 1000000 or v > 1000000000:
        return {"error": "The target orbit radius must be a number larger than zero."}
    radius_2_m = v

    _mu = 6.67430e-11 * central_mass_kg
    _at = (radius_1_m + radius_2_m) / 2.0
    _v1 = math.sqrt(_mu / radius_1_m)
    _vt1 = math.sqrt(_mu * (2.0 / radius_1_m - 1.0 / _at))
    _v2 = math.sqrt(_mu / radius_2_m)
    _vt2 = math.sqrt(_mu * (2.0 / radius_2_m - 1.0 / _at))
    delta_v_1_m_s = abs(_vt1 - _v1)
    delta_v_2_m_s = abs(_v2 - _vt2)
    total_delta_v_m_s = delta_v_1_m_s + delta_v_2_m_s
    transfer_time_s = math.pi * math.sqrt(_at ** 3 / _mu)

    res = {"central_mass_kg": central_mass_kg, "radius_1_m": radius_1_m, "radius_2_m": radius_2_m}
    res["delta_v_1_m_s"] = _r5(delta_v_1_m_s)
    res["delta_v_2_m_s"] = _r5(delta_v_2_m_s)
    res["total_delta_v_m_s"] = _r5(total_delta_v_m_s)
    res["transfer_time_s"] = _r5(transfer_time_s)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("central mass " + _fmt(res["central_mass_kg"]) + " kilograms")
    parts.append("starting orbit radius " + _fmt(res["radius_1_m"]) + " metres")
    parts.append("target orbit radius " + _fmt(res["radius_2_m"]) + " metres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("central mass " + _fmt(inp.get("central_mass_kg")) + " kilograms")
    parts.append("starting orbit radius " + _fmt(inp.get("radius_1_m")) + " metres")
    parts.append("target orbit radius " + _fmt(inp.get("radius_2_m")) + " metres")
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
    return [f"first change in speed {_fmt(res['delta_v_1_m_s'])} metres per second", f"second change in speed {_fmt(res['delta_v_2_m_s'])} metres per second", f"total change in speed {_fmt(res['total_delta_v_m_s'])} metres per second", f"transfer time {_fmt(res['transfer_time_s'])} seconds"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["delta_v_1_m_s"] > 2000:
            over += 1
    return f"100 seeded orbital transfers: {over} with first change in speed over 2000 and {100 - over} at or under it."

TABLES = {'central_mass_kg': [5.972e+24], 'radius_1_m': [6671000, 6771000], 'radius_2_m': [42164000, 100000000]}

inputs = {'central_mass_kg': 5.972e+24, 'radius_1_m': 6671000, 'radius_2_m': 42164000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

