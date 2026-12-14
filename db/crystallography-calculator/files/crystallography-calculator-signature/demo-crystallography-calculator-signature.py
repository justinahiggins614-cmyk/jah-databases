"""Demo program for the Crystallography Calculator Database (crystallography-calculator-signature).
Run: python3 demo-crystallography-calculator-signature.py
The calculator computes from the numbers given.
"""
# crystallography-calculator-signature record 1: What A Crystallography Calculator Is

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
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    n = inp.get("atoms_per_cell")
    if not _is_num(a) or a <= 0:
        return {"error": "The first edge must be a number greater than zero."}
    if not _is_num(b) or b <= 0:
        return {"error": "The second edge must be a number greater than zero."}
    if not _is_num(c) or c <= 0:
        return {"error": "The third edge must be a number greater than zero."}
    if not _is_whole(n) or n < 1 or n > 20:
        return {"error": "The atoms per cell must be a whole number from one to twenty."}
    n = int(n)
    volume = _r5(a * b * c)
    surface = _r5(2 * (a * b + b * c + c * a))
    diagonal = _r5(math.sqrt(a * a + b * b + c * c))
    return {"a": a, "b": b, "c": c, "atoms_per_cell": n,
            "cell_volume": volume, "surface_area": surface,
            "space_diagonal": diagonal,
            "volume_per_atom": _r5(volume / n)}

def _inputs_phrase(inp):
    return (f"A cell of {_fmt(inp.get('a'))} by {_fmt(inp.get('b'))} by {_fmt(inp.get('c'))} "
            f"with {_fmt(inp.get('atoms_per_cell'))} atoms")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The cell volume is {_fmt(inp.get('a'))} times {_fmt(inp.get('b'))} times "
            f"{_fmt(inp.get('c'))}, which is {_fmt(res['cell_volume'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The cell volume is {_fmt(inp.get('a'))} times {_fmt(inp.get('b'))} times {_fmt(inp.get('c'))}, which is {_fmt(res['cell_volume'])}.",
            f"The surface area is twice the sum of the three face areas, which is {_fmt(res['surface_area'])}.",
            f"The volume per atom is {_fmt(res['cell_volume'])} over {_fmt(inp.get('atoms_per_cell'))}, which is {_fmt(res['volume_per_atom'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the volume per atom times the atoms is "
            f"{_fmt(res['volume_per_atom'])} times {_fmt(inp.get('atoms_per_cell'))}, which is "
            f"{_fmt(_r5(res['volume_per_atom'] * inp.get('atoms_per_cell')))}, the cell volume.")

def alt_agrees(inp, res):
    return _r5(res["volume_per_atom"] * inp.get("atoms_per_cell")) == _r5(res["cell_volume"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"cell volume {_fmt(res['cell_volume'])}",
            f"surface area {_fmt(res['surface_area'])}",
            f"space diagonal {_fmt(res['space_diagonal'])}",
            f"volume per atom {_fmt(res['volume_per_atom'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 11)
        b = rng.randrange(1, 11)
        c = rng.randrange(1, 11)
        if a * b * c > 500:
            over += 1
    return f"100 seeded cells: {over} with a volume above five hundred and {100 - over} at or under it."

inputs = {'a': 5, 'b': 5, 'c': 5, 'atoms_per_cell': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

