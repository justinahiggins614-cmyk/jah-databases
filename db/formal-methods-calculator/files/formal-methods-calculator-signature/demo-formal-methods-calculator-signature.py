"""Demo program for the Formal Methods Calculator Database (formal-methods-calculator-signature).
Run: python3 demo-formal-methods-calculator-signature.py
The calculator computes from the numbers given.
"""
# formal-methods-calculator-signature record 1: What A Formal Methods Calculator Is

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

def calc_compute(inp):
    p = inp.get("properties")
    v = inp.get("verified")
    s = inp.get("states")
    if not _is_whole(p) or p < 1:
        return {"error": "The property count must be a whole number of at least one."}
    if not _is_whole(v) or v < 0 or v > p:
        return {"error": "The verified count must be a whole number from zero to the property count."}
    if not _is_whole(s) or s < 0:
        return {"error": "The state count must be a whole number that is not negative."}
    unverified = int(p) - int(v)
    return {"properties": int(p), "verified": int(v), "states": int(s),
            "unverified": unverified,
            "coverage": _r5(int(v) / int(p)),
            "states_per_property": _r5(int(s) / int(p))}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('properties'))} properties, {_fmt(inp.get('verified'))} verified, "
            f"{_fmt(inp.get('states'))} states")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} give {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The unverified properties are {_fmt(inp.get('properties'))} minus "
            f"{_fmt(inp.get('verified'))}, which is {_fmt(res['unverified'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    p = inp.get("properties")
    v = inp.get("verified")
    s = inp.get("states")
    return [f"The unverified properties are {_fmt(p)} minus {_fmt(v)}, which is {_fmt(res['unverified'])}.",
            f"The coverage is {_fmt(v)} over {_fmt(p)}, which is {_fmt(res['coverage'])}.",
            f"The states per property are {_fmt(s)} over {_fmt(p)}, which is {_fmt(res['states_per_property'])}."]

def alt_line(inp, res):
    return (f"Work it from the unverified: {_fmt(res['verified'])} plus {_fmt(res['unverified'])} "
            f"is {_fmt(inp.get('properties'))}, the property count.")

def alt_agrees(inp, res):
    return res["verified"] + res["unverified"] == inp.get("properties")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"unverified {_fmt(res['unverified'])}",
            f"coverage {_fmt(res['coverage'])}",
            f"states per property {_fmt(res['states_per_property'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = 1 + rng.randrange(0, 50)
        v = rng.randrange(0, p + 1)
        if v / p > 0.8:
            over += 1
    return f"100 seeded designs: {over} with a coverage over 0.8 and {100 - over} at or under it."

inputs = {'properties': 12, 'verified': 8, 'states': 1200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

