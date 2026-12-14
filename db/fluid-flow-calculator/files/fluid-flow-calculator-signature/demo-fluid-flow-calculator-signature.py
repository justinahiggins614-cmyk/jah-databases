"""Demo program for the Fluid Flow Calculator Database (fluid-flow-calculator-signature).
Run: python3 demo-fluid-flow-calculator-signature.py
The calculator computes from the numbers given.
"""
# fluid-flow-calculator-signature record 1: What A Fluid Flow Calculator Is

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
    d = inp.get("pipe_diameter_mm")
    nu = inp.get("kinematic_viscosity_m2_per_s")
    if not _is_num(q) or q < 0:
        return {"error": "The flow rate must be a number zero or larger."}
    if not _is_num(d) or d <= 0:
        return {"error": "The pipe diameter must be a number larger than zero."}
    if not _is_num(nu) or nu <= 0:
        return {"error": "The kinematic viscosity must be a number larger than zero."}
    dm = d / 1000.0
    area = math.pi * (dm / 2.0) ** 2
    qm3 = q / 1000.0
    v = qm3 / area
    re = v * dm / nu
    flow_h = q * 3.6
    return {"flow_rate_l_per_s": q, "pipe_diameter_mm": d,
            "kinematic_viscosity_m2_per_s": nu,
            "velocity_m_per_s": _r5(v), "reynolds_number": _r5(re),
            "flow_m3_per_h": _r5(flow_h)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A flow of " + _fmt(res["flow_rate_l_per_s"]) + " litres per second through a pipe " +
            _fmt(res["pipe_diameter_mm"]) + " millimetres across, with a viscosity of " +
            _sci17(res["kinematic_viscosity_m2_per_s"]) + ", gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The velocity is the flow over the pipe area: the flow of " +
            _fmt(res["flow_rate_l_per_s"]) + " litres per second gives a velocity of " +
            _fmt(res["velocity_m_per_s"]) + " metres per second.")

def reject_line(inp, res):
    return (f"A flow of {_fmt(inp.get('flow_rate_l_per_s'))} litres per second through a pipe " +
            f"{_fmt(inp.get('pipe_diameter_mm'))} millimetres across is rejected: {res['error']}")

def step_lines(inp, res):
    return ["The textbook flow is 10 litres per second through a pipe 100 millimetres across, with a viscosity of 1e-06.",
            "The pipe area is pi times the square of half of 0.1 metres, which is 0.00785 square metres.",
            "The velocity is 0.01 over the pipe area, which is 1.27324 metres per second.",
            "The Reynolds number is the velocity times 0.1 over the viscosity, which is 127323.95447, and the flow is 10 times 3.6, which is 36 cubic metres per hour."]

def alt_line(inp, res):
    return ("The flow in cubic metres per hour over three point six is " +
            _fmt(res["flow_m3_per_h"] / 3.6) +
            " litres per second, the same flow rate.")

def alt_agrees(inp, res):
    return abs(res["flow_m3_per_h"] / 3.6 - res["flow_rate_l_per_s"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"velocity {_fmt(res['velocity_m_per_s'])} m per second",
            f"Reynolds number {_fmt(res['reynolds_number'])}",
            f"flow {_fmt(res['flow_m3_per_h'])} cubic metres per hour"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        q = rng.choice([1.0, 5.0, 10.0, 25.0, 50.0])
        d = rng.choice([25.0, 50.0, 100.0, 200.0])
        dm = d / 1000.0
        area = math.pi * (dm / 2.0) ** 2
        v = (q / 1000.0) / area
        if v * dm / 1e-6 > 100000.0:
            over += 1
    return f"100 seeded flows: {over} with a Reynolds number over 100000 and {100 - over} at or under it."

inputs = {'flow_rate_l_per_s': 10, 'pipe_diameter_mm': 100, 'kinematic_viscosity_m2_per_s': 1e-06}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

