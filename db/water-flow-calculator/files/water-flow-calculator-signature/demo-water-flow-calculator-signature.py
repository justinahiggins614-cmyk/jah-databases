"""Demo program for the Water Flow Calculator Database (water-flow-calculator-signature).
Run: python3 demo-water-flow-calculator-signature.py
The calculator computes from the numbers given.
"""
# water-flow-calculator-signature record 1: What A Water Flow Calculator Is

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
    v = inp.get("flow_rate_litres_per_min")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The flow rate must be a number zero or larger."}
    flow_rate_litres_per_min = v
    v = inp.get("time_minutes")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The time must be a number zero or larger."}
    time_minutes = v

    volume_litres = flow_rate_litres_per_min * time_minutes
    volume_m3 = volume_litres / 1000.0
    flow_litres_per_sec = flow_rate_litres_per_min / 60.0
    time_hours = time_minutes / 60.0

    res = {"flow_rate_litres_per_min": flow_rate_litres_per_min, "time_minutes": time_minutes}
    res["volume_litres"] = _r5(volume_litres)
    res["volume_m3"] = _r5(volume_m3)
    res["flow_litres_per_sec"] = _r5(flow_litres_per_sec)
    res["time_hours"] = _r5(time_hours)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("flow rate " + _fmt(res["flow_rate_litres_per_min"]) + " litres per minute")
    parts.append("time " + _fmt(res["time_minutes"]) + " minutes")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("flow rate " + _fmt(inp.get("flow_rate_litres_per_min")) + " litres per minute")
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
    return [f"volume {_fmt(res['volume_litres'])} litres", f"volume in cubic metres {_fmt(res['volume_m3'])} cubic metres", f"flow per second {_fmt(res['flow_litres_per_sec'])} litres per second", f"time in hours {_fmt(res['time_hours'])} hours"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["volume_litres"] > 1000:
            over += 1
    return f"100 seeded water flows: {over} with volume over 1000 and {100 - over} at or under it."

TABLES = {'flow_rate_litres_per_min': [0, 30, 60, 120, 240], 'time_minutes': [0, 15, 30, 45, 60]}

inputs = {'flow_rate_litres_per_min': 60, 'time_minutes': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

