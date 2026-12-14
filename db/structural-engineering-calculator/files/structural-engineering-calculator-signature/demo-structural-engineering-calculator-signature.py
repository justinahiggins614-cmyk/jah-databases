"""Demo program for the Structural Engineering Calculator Database (structural-engineering-calculator-signature).
Run: python3 demo-structural-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# structural-engineering-calculator-signature record 1: What A Structural Engineering Calculator Is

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
    # recomputable from its printed inputs (needed for solubility-product
    # constants and beam inertias, where 5-decimal printing loses precision).
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)


def calc_compute(inp):
    w = inp.get("uniform_load_kn_per_m")
    length = inp.get("span_m")
    if not _is_num(w) or w < 0:
        return {"error": "The uniform load must be a number zero or larger."}
    if not _is_num(length) or length <= 0:
        return {"error": "The span must be a number larger than zero."}
    r = w * length / 2.0
    m = w * length * length / 8.0
    return {"uniform_load_kn_per_m": w, "span_m": length,
            "reaction_kn": _r5(r), "max_shear_kn": _r5(r),
            "max_moment_knm": _r5(m)}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("A beam under " + _fmt(res["uniform_load_kn_per_m"]) +
            " kilonewtons per metre over a span of " + _fmt(res["span_m"]) +
            " metres gives " + ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("The reaction is the load times the span over two: " +
            _fmt(res["uniform_load_kn_per_m"]) + " times " + _fmt(res["span_m"]) +
            " over two is " + _fmt(res["reaction_kn"]) + " kilonewtons.")

def reject_line(inp, res):
    return (f"A beam under {_fmt(inp.get('uniform_load_kn_per_m'))} kilonewtons "
            f"per metre over a span of {_fmt(inp.get('span_m'))} metres is rejected: {res['error']}")

def step_lines(inp, res):
    return ["A beam carries 10 kilonewtons per metre over a span of 6 metres.",
            "The reaction at each end is 10 times 6 over two, which is 30 kilonewtons.",
            "The maximum shear is the same as the reaction, 30 kilonewtons.",
            "The maximum moment is 10 times 36 over eight, which is 45 kilonewton metres."]

def alt_line(inp, res):
    return ("The reaction times two over the span is " +
            _fmt(res["reaction_kn"] * 2.0 / res["span_m"]) +
            " kilonewtons per metre, the same uniform load.")

def alt_agrees(inp, res):
    return abs(res["reaction_kn"] * 2.0 / res["span_m"] - res["uniform_load_kn_per_m"]) <= 0.0001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"reaction {_fmt(res['reaction_kn'])} kN",
            f"max shear {_fmt(res['max_shear_kn'])} kN",
            f"max moment {_fmt(res['max_moment_knm'])} kNm"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.uniform(0.0, 30.0)
        length = rng.uniform(1.0, 12.0)
        if w * length * length / 8.0 > 100.0:
            over += 1
    return f"100 seeded beams: {over} with a maximum moment over 100 and {100 - over} at or under it."

inputs = {'uniform_load_kn_per_m': 10, 'span_m': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

