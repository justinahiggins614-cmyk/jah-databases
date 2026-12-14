"""Demo program for the Running Speed Calculator Database (running-speed-calculator-signature).
Run: python3 demo-running-speed-calculator-signature.py
The calculator computes from the numbers given.
"""
# running-speed-calculator-signature record 1: What A Running Speed Calculator Is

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
    if not _is_num(v) or v < 0 or v > 1000:
        return {"error": "The distance must be a number zero or larger."}
    distance_km = v
    v = inp.get("time_minutes")
    if not _is_num(v) or v < 0.1 or v > 10000:
        return {"error": "The time must be a number larger than zero."}
    time_minutes = v

    speed_kmh = distance_km / (time_minutes / 60.0)
    pace_min_per_km = time_minutes / distance_km if distance_km > 0 else 0.0
    speed_ms = speed_kmh / 3.6
    minutes_per_mile = pace_min_per_km * 1.60934

    res = {"distance_km": distance_km, "time_minutes": time_minutes}
    res["speed_kmh"] = _r5(speed_kmh)
    res["pace_min_per_km"] = _r5(pace_min_per_km)
    res["speed_ms"] = _r5(speed_ms)
    res["minutes_per_mile"] = _r5(minutes_per_mile)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("distance " + _fmt(res["distance_km"]) + " kilometres")
    parts.append("time " + _fmt(res["time_minutes"]) + " minutes")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("distance " + _fmt(inp.get("distance_km")) + " kilometres")
    parts.append("time " + _fmt(inp.get("time_minutes")) + " minutes")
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
    return [f"speed {_fmt(res['speed_kmh'])} kilometres per hour", f"pace {_fmt(res['pace_min_per_km'])} minutes per kilometre", f"speed {_fmt(res['speed_ms'])} metres per second", f"minutes per mile {_fmt(res['minutes_per_mile'])} minutes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["speed_kmh"] > 10:
            over += 1
    return f"100 seeded running speeds: {over} with speed over 10 and {100 - over} at or under it."

TABLES = {'distance_km': [0.5, 1, 5, 10, 42.195], 'time_minutes': [5, 30, 60, 120, 300]}

inputs = {'distance_km': 10, 'time_minutes': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

