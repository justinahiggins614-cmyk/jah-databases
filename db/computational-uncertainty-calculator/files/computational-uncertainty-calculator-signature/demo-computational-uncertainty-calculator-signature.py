"""Demo program for the Computational Uncertainty Calculator Database (computational-uncertainty-calculator-signature).
Run: python3 demo-computational-uncertainty-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-uncertainty-calculator-signature record 1: What A Computational Uncertainty Calculator Is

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
    # values pass through unchanged so the caller's finite check can
    # refuse them honestly instead of math.floor(inf) raising.
    fv = float(v)
    if not math.isfinite(fv):
        return fv
    r = math.floor(fv * 100000 + 0.5) / 100000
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

def calc_compute(inp):
    v1 = inp.get("value1"); u1 = inp.get("uncertainty1")
    v2 = inp.get("value2"); u2 = inp.get("uncertainty2")
    for v in (v1, v2):
        if not _is_num(v) or v < -1000000 or v > 1000000:
            return {"error": "Each value must be a number from minus one million to one million."}
    for u in (u1, u2):
        if not _is_num(u) or u < 0 or u > 1000000:
            return {"error": "Each uncertainty must be a number from zero to one million."}
    s = v1 + v2
    if s == 0:
        return {"error": "The two values must not both be zero."}
    u = math.sqrt(u1 * u1 + u2 * u2)
    rel = u / s * 100.0
    if not (math.isfinite(u) and math.isfinite(rel)):
        return {"error": "The calculation grew too large to give a finite answer."}
    return {"value1": v1, "uncertainty1": u1, "value2": v2, "uncertainty2": u2,
            "sum": _r5(s), "combined_uncertainty": _r5(u), "relative_uncertainty": _r5(rel)}

def _inputs_phrase(inp):
    return (f"values {_fmt(inp.get('value1'))} and {_fmt(inp.get('value2'))} with "
            f"uncertainties {_fmt(inp.get('uncertainty1'))} and {_fmt(inp.get('uncertainty2'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The sum is {_fmt(inp.get('value1'))} plus {_fmt(inp.get('value2'))}, which is "
            f"{_fmt(res['sum'])}, and the combined uncertainty is {_fmt(res['combined_uncertainty'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    v1, u1 = inp.get("value1"), inp.get("uncertainty1")
    v2, u2 = inp.get("value2"), inp.get("uncertainty2")
    return [f"The first value is {_fmt(v1)} with an uncertainty of {_fmt(u1)}.",
            f"The second value is {_fmt(v2)} with an uncertainty of {_fmt(u2)}.",
            f"The sum is {_fmt(v1)} plus {_fmt(v2)}, which is {_fmt(res['sum'])}.",
            f"The combined uncertainty is the square root of {_fmt(u1)} squared plus {_fmt(u2)} squared, which is {_fmt(res['combined_uncertainty'])}.",
            f"The relative uncertainty is the combined uncertainty over the sum, as a part of a hundred, which is {_fmt(res['relative_uncertainty'])}."]

def alt_line(inp, res):
    v1, v2 = inp.get("value1"), inp.get("value2")
    u1, u2 = inp.get("uncertainty1"), inp.get("uncertainty2")
    s = v1 + v2
    rel_alt = 100.0 * math.sqrt((u1 / s) ** 2 + (u2 / s) ** 2)
    return (f"Work it from the relative parts: the square root of the squared relative "
            f"uncertainties is {_fmt(_r5(rel_alt))}, the same relative uncertainty.")

def alt_agrees(inp, res):
    v1, v2 = inp.get("value1"), inp.get("value2")
    u1, u2 = inp.get("uncertainty1"), inp.get("uncertainty2")
    s = v1 + v2
    rel_alt = 100.0 * math.sqrt((u1 / s) ** 2 + (u2 / s) ** 2)
    return abs(_r5(rel_alt) - res["relative_uncertainty"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"sum {_fmt(res['sum'])}",
            f"combined uncertainty {_fmt(res['combined_uncertainty'])}",
            f"relative uncertainty {_fmt(res['relative_uncertainty'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        u1 = rng.randrange(0, 101) / 10.0
        u2 = rng.randrange(0, 101) / 10.0
        if math.sqrt(u1 * u1 + u2 * u2) > 1:
            over += 1
    return f"100 seeded pairs: {over} with a combined uncertainty over 1 and {100 - over} at or under it."

inputs = {'value1': 10, 'uncertainty1': 0.5, 'value2': 20, 'uncertainty2': 0.3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

