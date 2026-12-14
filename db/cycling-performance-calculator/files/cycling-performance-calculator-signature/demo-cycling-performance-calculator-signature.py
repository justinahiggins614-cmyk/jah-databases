"""Demo program for the Cycling Performance Calculator Database (cycling-performance-calculator-signature).
Run: python3 demo-cycling-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# cycling-performance-calculator-signature record 1: What A Cycling Performance Calculator Is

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
    v = inp.get("distance_km")
    if not _is_num(v) or v < 0.1 or v > 1000:
        return {"error": "The distance must be a number from one tenth to one thousand."}
    distance_km = v
    v = inp.get("time_minutes")
    if not _is_num(v) or v < 0.1 or v > 10000:
        return {"error": "The time must be a number larger than zero."}
    time_minutes = v
    v = inp.get("elevation_gain_m")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The height gained must be a number zero or larger."}
    elevation_gain_m = v

    speed_kmh = distance_km / (time_minutes / 60.0)
    minutes_per_km = time_minutes / distance_km
    elevation_rate_m_per_hour = elevation_gain_m / (time_minutes / 60.0)
    speed_ms = speed_kmh / 3.6

    res = {"distance_km": distance_km, "time_minutes": time_minutes, "elevation_gain_m": elevation_gain_m}
    res["speed_kmh"] = _r5(speed_kmh)
    res["minutes_per_km"] = _r5(minutes_per_km)
    res["elevation_rate_m_per_hour"] = _r5(elevation_rate_m_per_hour)
    res["speed_ms"] = _r5(speed_ms)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("distance " + _fmt(res["distance_km"]) + " kilometres")
    parts.append("time " + _fmt(res["time_minutes"]) + " minutes")
    parts.append("height gained " + _fmt(res["elevation_gain_m"]) + " metres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("distance " + _fmt(inp.get("distance_km")) + " kilometres")
    parts.append("time " + _fmt(inp.get("time_minutes")) + " minutes")
    parts.append("height gained " + _fmt(inp.get("elevation_gain_m")) + " metres")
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
    return [f"speed {_fmt(res['speed_kmh'])} kilometres per hour", f"minutes per kilometre {_fmt(res['minutes_per_km'])} minutes", f"climbing rate {_fmt(res['elevation_rate_m_per_hour'])} metres per hour", f"speed {_fmt(res['speed_ms'])} metres per second"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["speed_kmh"] > 20:
            over += 1
    return f"100 seeded cycling performances: {over} with speed over 20 and {100 - over} at or under it."

TABLES = {'distance_km': [1, 5, 20, 50, 100], 'time_minutes': [10, 30, 60, 120, 240], 'elevation_gain_m': [0, 100, 500, 1000]}

inputs = {'distance_km': 20, 'time_minutes': 60, 'elevation_gain_m': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

