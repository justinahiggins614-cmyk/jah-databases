"""Demo program for the Ecosystem Resource Allocation Calculator Database (ecosystem-resource-allocation-calculator-signature).
Run: python3 demo-ecosystem-resource-allocation-calculator-signature.py
The calculator computes from the numbers given.
"""
# ecosystem-resource-allocation-calculator-signature record 1: What An Ecosystem Resource Allocation Calculator Is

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
    r = inp.get("resources")
    f = inp.get("reserve_fraction")
    p = inp.get("projects")
    if not _is_whole(r) or r < 1 or r > 100000:
        return {"error": "The resources must be a whole number from one to one hundred thousand."}
    if not _is_num(f) or f <= 0 or f > 0.5:
        return {"error": "The reserve fraction must be a number more than zero and no more than one half."}
    if not _is_whole(p) or p < 1 or p > 100:
        return {"error": "The projects must be a whole number from one to one hundred."}
    r = int(r)
    f = float(f)
    p = int(p)
    reserved = _r5(r * f)
    available = _r5(r - reserved)
    return {"resources": r, "reserve_fraction": f, "projects": p,
            "reserved_resources": reserved,
            "available_resources": available,
            "resources_per_project": _r5(available / p),
            "reserve_per_project": _r5(reserved / p)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('resources'))} resources with reserve fraction {_fmt(inp.get('reserve_fraction'))} "
            f"for {_fmt(inp.get('projects'))} projects")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The reserved resources are {_fmt(inp.get('resources'))} times "
            f"{_fmt(inp.get('reserve_fraction'))}, which is {_fmt(res['reserved_resources'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The reserved resources are {_fmt(inp.get('resources'))} times {_fmt(inp.get('reserve_fraction'))}, which is {_fmt(res['reserved_resources'])}.",
            f"The available resources are {_fmt(inp.get('resources'))} minus {_fmt(res['reserved_resources'])}, which is {_fmt(res['available_resources'])}.",
            f"The resources per project are {_fmt(res['available_resources'])} over {_fmt(inp.get('projects'))}, which is {_fmt(res['resources_per_project'])}."]

def alt_line(inp, res):
    return (f"Add them back: the reserved resources plus the available resources are "
            f"{_fmt(res['reserved_resources'])} plus {_fmt(res['available_resources'])}, which is "
            f"{_fmt(_r5(res['reserved_resources'] + res['available_resources']))}, the resources.")

def alt_agrees(inp, res):
    return _r5(res["reserved_resources"] + res["available_resources"]) == _r5(inp.get("resources"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"reserved resources {_fmt(res['reserved_resources'])}",
            f"available resources {_fmt(res['available_resources'])}",
            f"resources per project {_fmt(res['resources_per_project'])}",
            f"reserve per project {_fmt(res['reserve_per_project'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 10001)
        f = rng.randrange(1, 51) / 100.0
        if r * f > 1000:
            over += 1
    return f"100 seeded allocations: {over} with reserved resources over a thousand and {100 - over} at or under it."

inputs = {'resources': 1000, 'reserve_fraction': 0.2, 'projects': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

