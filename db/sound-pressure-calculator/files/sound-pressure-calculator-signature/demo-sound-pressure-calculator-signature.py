"""Demo program for the Sound Pressure Calculator Database (sound-pressure-calculator-signature).
Run: python3 demo-sound-pressure-calculator-signature.py
The calculator computes from the numbers given.
"""
# sound-pressure-calculator-signature record 1: What A Sound Pressure Calculator Is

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


def calc_compute(inp):
    v = inp.get("pressure_pa")
    if not _is_num(v) or v < 2e-05 or v > 200:
        return {"error": "The pressure must be a number from twenty micropascals to two hundred pascals."}
    pressure_pa = v
    v = inp.get("distance_m")
    if not _is_num(v) or v < 0.1 or v > 1000:
        return {"error": "The distance must be a number from one tenth to one thousand metres."}
    distance_m = v

    spl_db = 20.0 * math.log10(pressure_pa / 0.00002)
    intensity_microw_per_m2 = pressure_pa * pressure_pa / 411.6 * 1000000.0
    spl_at_distance_db = spl_db - 20.0 * math.log10(distance_m)
    pressure_ratio = pressure_pa / 0.00002

    res = {"pressure_pa": pressure_pa, "distance_m": distance_m}
    res["spl_db"] = _r5(spl_db)
    res["intensity_microw_per_m2"] = _r5(intensity_microw_per_m2)
    res["spl_at_distance_db"] = _r5(spl_at_distance_db)
    res["pressure_ratio"] = _r5(pressure_ratio)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("pressure " + _fmt(res["pressure_pa"]) + " pascals")
    parts.append("distance " + _fmt(res["distance_m"]) + " metres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("pressure " + _fmt(inp.get("pressure_pa")) + " pascals")
    parts.append("distance " + _fmt(inp.get("distance_m")) + " metres")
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
    return [f"sound pressure level {_fmt(res['spl_db'])} decibels", f"intensity {_fmt(res['intensity_microw_per_m2'])} microwatts per square metre", f"level at the distance {_fmt(res['spl_at_distance_db'])} decibels", f"pressure ratio {_fmt(res['pressure_ratio'])} to one"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["spl_db"] > 60:
            over += 1
    return f"100 seeded sound pressures: {over} with sound pressure level over 60 and {100 - over} at or under it."

TABLES = {'pressure_pa': [2e-05, 0.002, 0.02, 0.2, 2], 'distance_m': [0.1, 1, 10, 100]}

inputs = {'pressure_pa': 0.02, 'distance_m': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

