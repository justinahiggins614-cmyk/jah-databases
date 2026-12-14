"""Demo program for the Lattice Theory Calculator Database (lattice-theory-calculator-signature).
Run: python3 demo-lattice-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# lattice-theory-calculator-signature record 1: What A Lattice Theory Calculator Is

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
    n = inp.get("dimensions")
    if not _is_whole(n) or n < 0 or n > 20:
        return {"error": "The dimensions must be a whole number from zero to twenty."}
    n = int(n)
    elements = 2 ** n
    covering = n * (2 ** (n - 1)) if n > 0 else 0
    return {"dimensions": n, "elements": elements, "atoms": n,
            "height": n, "covering_relations": covering,
            "middle_rank": math.comb(n, n // 2)}

def _inputs_phrase(inp):
    return f"A lattice of {_fmt(inp.get('dimensions'))} dimensions"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The elements are two to the power of {_fmt(inp.get('dimensions'))}, "
            f"which is {_fmt(res['elements'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = int(inp.get("dimensions"))
    return [f"The elements are two to the power of {_fmt(n)}, which is {_fmt(res['elements'])}.",
            f"The atoms are {_fmt(n)} and the height is {_fmt(n)}.",
            f"The covering relations are {_fmt(n)} times two to the power of {_fmt(n - 1) if n > 0 else 0}, which is {_fmt(res['covering_relations'])}."]

def alt_line(inp, res):
    return (f"Add the rank sizes from the bottom to the top: they add to "
            f"{_fmt(res['elements'])}, the same elements.")

def alt_agrees(inp, res):
    n = int(inp.get("dimensions"))
    return sum(math.comb(n, k) for k in range(n + 1)) == res["elements"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"elements {_fmt(res['elements'])}",
            f"atoms {_fmt(res['atoms'])}",
            f"height {_fmt(res['height'])}",
            f"covering relations {_fmt(res['covering_relations'])}",
            f"middle rank {_fmt(res['middle_rank'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 11)
        if 2 ** n > 100:
            over += 1
    return f"100 seeded lattices: {over} with more than a hundred elements and {100 - over} at or under it."

inputs = {'dimensions': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

