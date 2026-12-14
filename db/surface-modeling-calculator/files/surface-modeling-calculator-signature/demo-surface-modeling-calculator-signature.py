"""Demo program for the Surface Modeling Calculator Database (surface-modeling-calculator-signature).
Run: python3 demo-surface-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# surface-modeling-calculator-signature record 1: What A Surface Modeling Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    u = inp.get("control_u")
    v = inp.get("control_v")
    du = inp.get("degree_u")
    dv = inp.get("degree_v")
    if not _is_whole(u) or u < 1 or u > 1000:
        return {"error": "The first control points must be a whole number from one to one thousand."}
    if not _is_whole(v) or v < 1 or v > 1000:
        return {"error": "The second control points must be a whole number from one to one thousand."}
    if not _is_whole(du) or du < 1 or du > 100:
        return {"error": "The first degree must be a whole number from one to one hundred."}
    if not _is_whole(dv) or dv < 1 or dv > 100:
        return {"error": "The second degree must be a whole number from one to one hundred."}
    u = int(u)
    v = int(v)
    du = int(du)
    dv = int(dv)
    total = _r5(u * v)
    spans_u = max(0, u - du)
    spans_v = max(0, v - dv)
    patches = _r5(spans_u * spans_v)
    return {"control_u": u, "control_v": v, "degree_u": du, "degree_v": dv,
            "total_control_points": total, "spans_u": spans_u, "spans_v": spans_v,
            "patches": patches}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('control_u'))} by {_fmt(inp.get('control_v'))} control points "
            f"with degrees {_fmt(inp.get('degree_u'))} and {_fmt(inp.get('degree_v'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total control points are the first count times the second count, which is "
            f"{_fmt(res['control_u'])} times {_fmt(res['control_v'])}, which is "
            f"{_fmt(res['total_control_points'])} control points.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total control points are {_fmt(inp.get('control_u'))} times {_fmt(inp.get('control_v'))}, which is {_fmt(res['total_control_points'])} control points.",
            f"The spans in the first direction are {_fmt(inp.get('control_u'))} minus {_fmt(inp.get('degree_u'))}, which is {_fmt(res['spans_u'])}.",
            f"The patches are {_fmt(res['spans_u'])} times {_fmt(res['spans_v'])}, which is {_fmt(res['patches'])} patches."]

def alt_line(inp, res):
    return (f"Work it from the spans: {_fmt(res['spans_u'])} times {_fmt(res['spans_v'])} "
            f"is {_fmt(res['patches'])}, the patches.")

def alt_agrees(inp, res):
    return _r5(res["spans_u"] * res["spans_v"]) == res["patches"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total control points {_fmt(res['total_control_points'])}",
            f"spans {_fmt(res['spans_u'])} by {_fmt(res['spans_v'])}",
            f"patches {_fmt(res['patches'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u = rng.randrange(4, 21)
        v = rng.randrange(4, 21)
        du = rng.randrange(1, 5)
        dv = rng.randrange(1, 5)
        patches = _r5(max(0, u - du) * max(0, v - dv))
        if patches > 50:
            over += 1
    return f"100 seeded surfaces: {over} with over fifty patches and {100 - over} at or under it."

inputs = {'control_u': 8, 'control_v': 6, 'degree_u': 2, 'degree_v': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

