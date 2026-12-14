"""Demo program for the Structural Load Calculator Database (structural-load-calculator-signature).
Run: python3 demo-structural-load-calculator-signature.py
The calculator computes from the numbers given.
"""
# structural-load-calculator-signature record 1: What A Structural Load Calculator Is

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
    v = inp.get("load_kn_per_m")
    if not _is_num(v) or v < 0 or v > 10000:
        return {"error": "The uniform load must be a number zero or larger."}
    load_kn_per_m = v
    v = inp.get("span_m")
    if not _is_num(v) or v < 0.01 or v > 1000:
        return {"error": "The span must be a number from one hundredth to one thousand."}
    span_m = v
    v = inp.get("safety_factor")
    if not _is_num(v) or v < 1 or v > 10:
        return {"error": "The safety factor must be a number from one to ten."}
    safety_factor = v

    total_load_kn = load_kn_per_m * span_m
    reaction_kn = load_kn_per_m * span_m / 2.0
    bending_moment_knm = load_kn_per_m * span_m * span_m / 8.0
    design_moment_knm = bending_moment_knm * safety_factor

    res = {"load_kn_per_m": load_kn_per_m, "span_m": span_m, "safety_factor": safety_factor}
    res["total_load_kn"] = _r5(total_load_kn)
    res["reaction_kn"] = _r5(reaction_kn)
    res["bending_moment_knm"] = _r5(bending_moment_knm)
    res["design_moment_knm"] = _r5(design_moment_knm)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("uniform load " + _fmt(res["load_kn_per_m"]) + " kilonewtons per metre")
    parts.append("span " + _fmt(res["span_m"]) + " metres")
    parts.append("safety factor " + _fmt(res["safety_factor"]) + " times")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("uniform load " + _fmt(inp.get("load_kn_per_m")) + " kilonewtons per metre")
    parts.append("span " + _fmt(inp.get("span_m")) + " metres")
    parts.append("safety factor " + _fmt(inp.get("safety_factor")) + " times")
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
    return [f"total load {_fmt(res['total_load_kn'])} kilonewtons", f"support reaction {_fmt(res['reaction_kn'])} kilonewtons", f"bending moment {_fmt(res['bending_moment_knm'])} kilonewton metres", f"design moment {_fmt(res['design_moment_knm'])} kilonewton metres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["total_load_kn"] > 30:
            over += 1
    return f"100 seeded structural loads: {over} with total load over 30 and {100 - over} at or under it."

TABLES = {'load_kn_per_m': [0, 5, 10, 20], 'span_m': [1, 4, 6, 8, 10], 'safety_factor': [1, 1.5, 2, 3]}

inputs = {'load_kn_per_m': 10, 'span_m': 6, 'safety_factor': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

