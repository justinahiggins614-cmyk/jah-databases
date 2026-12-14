"""Demo program for the Plumbing Calculator Database (plumbing-calculator-signature).
Run: python3 demo-plumbing-calculator-signature.py
The calculator computes from the numbers given.
"""
# plumbing-calculator-signature record 1: What A Plumbing Calculator Is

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
    v = inp.get("pipe_diameter_mm")
    if not _is_num(v) or v < 1 or v > 1000:
        return {"error": "The pipe diameter must be a number from one to one thousand."}
    pipe_diameter_mm = v
    v = inp.get("flow_velocity_m_s")
    if not _is_num(v) or v < 0 or v > 10:
        return {"error": "The flow velocity must be a number zero or larger."}
    flow_velocity_m_s = v
    v = inp.get("pipe_length_m")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The pipe length must be a number zero or larger."}
    pipe_length_m = v

    cross_area_m2 = math.pi * (pipe_diameter_mm / 2000.0) * (pipe_diameter_mm / 2000.0)
    flow_rate_m3_s = cross_area_m2 * flow_velocity_m_s
    flow_rate_litres_s = flow_rate_m3_s * 1000.0
    volume_in_pipe_litres = cross_area_m2 * pipe_length_m * 1000.0

    res = {"pipe_diameter_mm": pipe_diameter_mm, "flow_velocity_m_s": flow_velocity_m_s, "pipe_length_m": pipe_length_m}
    res["cross_area_m2"] = _r5(cross_area_m2)
    res["flow_rate_m3_s"] = _r5(flow_rate_m3_s)
    res["flow_rate_litres_s"] = _r5(flow_rate_litres_s)
    res["volume_in_pipe_litres"] = _r5(volume_in_pipe_litres)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("pipe diameter " + _fmt(res["pipe_diameter_mm"]) + " millimetres")
    parts.append("flow velocity " + _fmt(res["flow_velocity_m_s"]) + " metres per second")
    parts.append("pipe length " + _fmt(res["pipe_length_m"]) + " metres")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("pipe diameter " + _fmt(inp.get("pipe_diameter_mm")) + " millimetres")
    parts.append("flow velocity " + _fmt(inp.get("flow_velocity_m_s")) + " metres per second")
    parts.append("pipe length " + _fmt(inp.get("pipe_length_m")) + " metres")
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
    return [f"cross area {_fmt(res['cross_area_m2'])} square metres", f"flow rate {_fmt(res['flow_rate_m3_s'])} cubic metres per second", f"flow rate in litres {_fmt(res['flow_rate_litres_s'])} litres per second", f"volume in the pipe {_fmt(res['volume_in_pipe_litres'])} litres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["cross_area_m2"] > 2:
            over += 1
    return f"100 seeded plumbing flows: {over} with cross area over 2 and {100 - over} at or under it."

TABLES = {'pipe_diameter_mm': [10, 25, 50, 100], 'flow_velocity_m_s': [0, 0.5, 1, 2, 3], 'pipe_length_m': [1, 5, 10, 100]}

inputs = {'pipe_diameter_mm': 50, 'flow_velocity_m_s': 2, 'pipe_length_m': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

