"""Demo program for the Pump Calculator Database (pump-calculator-signature).
Run: python3 demo-pump-calculator-signature.py
The calculator computes from the numbers given.
"""
# pump-calculator-signature record 1: What A Pump Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries (e.g. 0.015625
    # -> 0.01562 in Python, 0.01563 in JS).
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs (needed for beam inertias,
    # viscosities, and other tiny values, where 5-decimal printing loses
    # precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    q = inp.get("flow_rate_l_per_s")
    head = inp.get("head_m")
    eff = inp.get("efficiency_percent")
    if not _is_num(q) or q < 0:
        return {"error": "The flow rate must be a number zero or larger."}
    if not _is_num(head) or head < 0:
        return {"error": "The head must be a number zero or larger."}
    if not _is_num(eff) or eff <= 0 or eff > 100:
        return {"error": "The efficiency must be a number larger than zero and no larger than one hundred."}
    ph = 1000.0 * 9.81 * (q / 1000.0) * head
    shaft = ph / (eff / 100.0)
    flow_h = q * 3.6
    return {"flow_rate_l_per_s": q, "head_m": head,
            "efficiency_percent": eff, "hydraulic_power_w": _r5(ph),
            "shaft_power_w": _r5(shaft), "flow_m3_per_h": _r5(flow_h)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A pump moving " + _fmt(res["flow_rate_l_per_s"]) + " litres per second up a head of " +
            _fmt(res["head_m"]) + " metres at an efficiency of " +
            _fmt(res["efficiency_percent"]) + " percent gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The hydraulic power is the density times gravity times the flow times the head: the power is " +
            _fmt(res["hydraulic_power_w"]) + " watts.")

def reject_line(inp, res):
    return (f"A pump moving {_fmt(inp.get('flow_rate_l_per_s'))} litres per second up a head of " +
            f"{_fmt(inp.get('head_m'))} metres is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook pump moves 10 litres per second up a head of 30 metres at an efficiency of 50 percent.",
            "The hydraulic power is 1000 times 9.81 times 0.01 times 30, which is 2943 watts.",
            "The shaft power is 2943 over 0.5, which is 5886 watts.",
            "The flow is 10 times 3.6, which is 36 cubic metres per hour."]

def alt_line(inp, res):
    return ("The shaft power times the efficiency over one hundred is " +
            _fmt(res["shaft_power_w"] * res["efficiency_percent"] / 100.0) +
            " watts, the same hydraulic power.")

def alt_agrees(inp, res):
    return abs(res["shaft_power_w"] * res["efficiency_percent"] / 100.0 - res["hydraulic_power_w"]) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"hydraulic power {_fmt(res['hydraulic_power_w'])} W",
            f"shaft power {_fmt(res['shaft_power_w'])} W",
            f"flow {_fmt(res['flow_m3_per_h'])} cubic metres per hour"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        q = rng.choice([5.0, 10.0, 20.0, 50.0, 100.0])
        head = rng.choice([5.0, 10.0, 30.0, 50.0])
        ph = 1000.0 * 9.81 * (q / 1000.0) * head
        if ph > 5000.0:
            over += 1
    return f"100 seeded pumps: {over} with a hydraulic power over 5000 and {100 - over} at or under it."

inputs = {'flow_rate_l_per_s': 10, 'head_m': 30, 'efficiency_percent': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

