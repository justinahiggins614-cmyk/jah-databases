"""Demo program for the Turbine Calculator Database (turbine-calculator-signature).
Run: python3 demo-turbine-calculator-signature.py
The calculator computes from the numbers given.
"""
# turbine-calculator-signature record 1: What A Turbine Calculator Is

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
    pavail = 1000.0 * 9.81 * (q / 1000.0) * head
    pout = pavail * (eff / 100.0)
    flow_h = q * 3.6
    return {"flow_rate_l_per_s": q, "head_m": head,
            "efficiency_percent": eff, "available_power_w": _r5(pavail),
            "output_power_w": _r5(pout), "flow_m3_per_h": _r5(flow_h)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A turbine taking " + _fmt(res["flow_rate_l_per_s"]) + " litres per second under a head of " +
            _fmt(res["head_m"]) + " metres at an efficiency of " +
            _fmt(res["efficiency_percent"]) + " percent gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The available power is the density times gravity times the flow times the head: the power is " +
            _fmt(res["available_power_w"]) + " watts.")

def reject_line(inp, res):
    return (f"A turbine taking {_fmt(inp.get('flow_rate_l_per_s'))} litres per second under a head of " +
            f"{_fmt(inp.get('head_m'))} metres is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook turbine takes 100 litres per second under a head of 50 metres at an efficiency of 50 percent.",
            "The available power is 1000 times 9.81 times 0.1 times 50, which is 49050 watts.",
            "The output power is 49050 times 0.5, which is 24525 watts.",
            "The flow is 100 times 3.6, which is 360 cubic metres per hour."]

def alt_line(inp, res):
    return ("The output power over the efficiency times one hundred is " +
            _fmt(res["output_power_w"] / res["efficiency_percent"] * 100.0) +
            " watts, the same available power.")

def alt_agrees(inp, res):
    return abs(res["output_power_w"] / res["efficiency_percent"] * 100.0 - res["available_power_w"]) <= 0.01

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"available power {_fmt(res['available_power_w'])} W",
            f"output power {_fmt(res['output_power_w'])} W",
            f"flow {_fmt(res['flow_m3_per_h'])} cubic metres per hour"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        q = rng.choice([20.0, 100.0, 500.0, 1000.0])
        head = rng.choice([10.0, 50.0, 75.0, 100.0])
        pavail = 1000.0 * 9.81 * (q / 1000.0) * head
        if pavail > 100000.0:
            over += 1
    return f"100 seeded turbines: {over} with an available power over 100000 and {100 - over} at or under it."

inputs = {'flow_rate_l_per_s': 100, 'head_m': 50, 'efficiency_percent': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

