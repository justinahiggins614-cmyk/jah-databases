"""Demo program for the Ecosystem Complexity Calculator Database (ecosystem-complexity-calculator-signature).
Run: python3 demo-ecosystem-complexity-calculator-signature.py
The calculator computes from the numbers given.
"""
# ecosystem-complexity-calculator-signature record 1: What An Ecosystem Complexity Calculator Is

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
    i = inp.get("interactions")
    if not _is_whole(c) or c < 1 or c > 100:
        return {"error": "The components must be a whole number from one to one hundred."}
    if not _is_whole(i) or i < 0 or i > 4950:
        return {"error": "The interactions must be a whole number from zero to four thousand nine hundred and fifty."}
    c = int(c)
    i = int(i)
    pairs = c * (c - 1) // 2
    if i > pairs:
        return {"error": "The interactions cannot be more than the pairs of components."}
    return {"components": c, "interactions": i,
            "possible_pairs": pairs,
            "density": _r5(i / pairs) if pairs > 0 else 0.0,
            "interactions_per_component": _r5(i / c),
            "unused_pairs": pairs - i}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('components'))} components with {_fmt(inp.get('interactions'))} interactions")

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
            f"The density is {_fmt(inp.get('interactions'))} over {_fmt(res['possible_pairs'])}, which is {_fmt(res['density'])}.",
            f"The unused pairs are {_fmt(res['possible_pairs'])} minus {_fmt(inp.get('interactions'))}, which is {_fmt(res['unused_pairs'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the interactions per component times the components are "
            f"{_fmt(res['interactions_per_component'])} times {_fmt(inp.get('components'))}, which is "
            f"{_fmt(_r5(res['interactions_per_component'] * int(inp.get('components'))))}, the interactions.")

def alt_agrees(inp, res):
    return _r5(res["interactions_per_component"] * int(inp.get("components"))) == _r5(inp.get("interactions"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"possible pairs {_fmt(res['possible_pairs'])}",
            f"density {_fmt(res['density'])}",
            f"interactions per component {_fmt(res['interactions_per_component'])}",
            f"unused pairs {_fmt(res['unused_pairs'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 31)
        pairs = c * (c - 1) // 2
        i = rng.randrange(0, pairs + 1)
        if pairs > 0 and i / pairs > 0.5:
            over += 1
    return f"100 seeded ecosystems: {over} with a density over one half and {100 - over} at or under it."

inputs = {'components': 10, 'interactions': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

