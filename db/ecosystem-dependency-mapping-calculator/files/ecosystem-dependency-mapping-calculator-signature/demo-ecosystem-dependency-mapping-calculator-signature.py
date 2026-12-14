"""Demo program for the Ecosystem Dependency Mapping Calculator Database (ecosystem-dependency-mapping-calculator-signature).
Run: python3 demo-ecosystem-dependency-mapping-calculator-signature.py
The calculator computes from the numbers given.
"""
# ecosystem-dependency-mapping-calculator-signature record 1: What An Ecosystem Dependency Mapping Calculator Is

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
    c = inp.get("components")
    d = inp.get("dependencies")
    if not _is_whole(c) or c < 1 or c > 100:
        return {"error": "The components must be a whole number from one to one hundred."}
    if not _is_whole(d) or d < 0 or d > 4950:
        return {"error": "The dependencies must be a whole number from zero to four thousand nine hundred and fifty."}
    c = int(c)
    d = int(d)
    pairs = c * (c - 1) // 2
    if d > pairs:
        return {"error": "The dependencies cannot be more than the pairs of components."}
    return {"components": c, "dependencies": d,
            "possible_pairs": pairs,
            "density": _r5(d / pairs) if pairs > 0 else 0.0,
            "dependencies_per_component": _r5(d / c),
            "unconnected_pairs": pairs - d}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('components'))} components with {_fmt(inp.get('dependencies'))} dependencies")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The possible pairs are {_fmt(inp.get('components'))} times "
            f"{_fmt(int(inp.get('components')) - 1)} over two, which is {_fmt(res['possible_pairs'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    c = int(inp.get("components"))
    return [f"The possible pairs are {_fmt(c)} times {_fmt(c - 1)} over two, which is {_fmt(res['possible_pairs'])}.",
            f"The density is {_fmt(inp.get('dependencies'))} over {_fmt(res['possible_pairs'])}, which is {_fmt(res['density'])}.",
            f"The unconnected pairs are {_fmt(res['possible_pairs'])} minus {_fmt(inp.get('dependencies'))}, which is {_fmt(res['unconnected_pairs'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the dependencies per component times the components are "
            f"{_fmt(res['dependencies_per_component'])} times {_fmt(inp.get('components'))}, which is "
            f"{_fmt(_r5(res['dependencies_per_component'] * int(inp.get('components'))))}, the dependencies.")

def alt_agrees(inp, res):
    return _r5(res["dependencies_per_component"] * int(inp.get("components"))) == _r5(inp.get("dependencies"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"possible pairs {_fmt(res['possible_pairs'])}",
            f"density {_fmt(res['density'])}",
            f"dependencies per component {_fmt(res['dependencies_per_component'])}",
            f"unconnected pairs {_fmt(res['unconnected_pairs'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 31)
        pairs = c * (c - 1) // 2
        d = rng.randrange(0, pairs + 1)
        if pairs > 0 and d / pairs > 0.5:
            over += 1
    return f"100 seeded ecosystems: {over} with a density over one half and {100 - over} at or under it."

inputs = {'components': 10, 'dependencies': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

