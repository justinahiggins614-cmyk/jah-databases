"""Demo program for the Light-Year Calculator Database (light-year-calculator-signature).
Run: python3 demo-light-year-calculator-signature.py
The calculator computes from the numbers given.
"""
# light-year-calculator-signature record 1: What A Light-Year Calculator Is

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
    v = inp.get("light_years")
    if not _is_num(v) or v < 0 or v > 1000000:
        return {"error": "The distance must be a number zero or larger."}
    light_years = v
    v = inp.get("speed_fraction_c")
    if not _is_num(v) or v < 0.001 or v > 1:
        return {"error": "The speed must be a number from one thousandth of light speed to light speed."}
    speed_fraction_c = v

    distance_km = light_years * 9460730472580.8
    distance_au = light_years * 63241.07708426628
    distance_parsec = light_years / 3.26156
    travel_time_years = light_years / speed_fraction_c

    res = {"light_years": light_years, "speed_fraction_c": speed_fraction_c}
    res["distance_km"] = _r5(distance_km)
    res["distance_au"] = _r5(distance_au)
    res["distance_parsec"] = _r5(distance_parsec)
    res["travel_time_years"] = _r5(travel_time_years)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("distance " + _fmt(res["light_years"]) + " light-years")
    parts.append("speed " + _fmt(res["speed_fraction_c"]) + " of light speed")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("distance " + _fmt(inp.get("light_years")) + " light-years")
    parts.append("speed " + _fmt(inp.get("speed_fraction_c")) + " of light speed")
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
    return [f"distance in kilometres {_fmt(res['distance_km'])} kilometres", f"distance in astronomical units {_fmt(res['distance_au'])} astronomical units", f"distance in parsecs {_fmt(res['distance_parsec'])} parsecs", f"travel time {_fmt(res['travel_time_years'])} years"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["distance_km"] > 10000000000000:
            over += 1
    return f"100 seeded light year distances: {over} with distance in kilometres over 10000000000000 and {100 - over} at or under it."

TABLES = {'light_years': [0, 1, 4.2465, 100], 'speed_fraction_c': [0.01, 0.1, 0.5, 1]}

inputs = {'light_years': 4.2465, 'speed_fraction_c': 0.1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

