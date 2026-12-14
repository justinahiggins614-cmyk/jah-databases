"""Demo program for the Sparse Matrix Calculator Database (sparse-matrix-calculator-signature).
Run: python3 demo-sparse-matrix-calculator-signature.py
The calculator computes from the numbers given.
"""
# sparse-matrix-calculator-signature record 1: What A Sparse Matrix Calculator Is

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
    r = inp.get("rows")
    c = inp.get("columns")
    n = inp.get("nonzeros")
    if not _is_whole(r) or r < 1 or r > 1000:
        return {"error": "The rows must be a whole number from one to one thousand."}
    if not _is_whole(c) or c < 1 or c > 1000:
        return {"error": "The columns must be a whole number from one to one thousand."}
    if not _is_whole(n) or n < 0:
        return {"error": "The nonzeros must be a whole number of zero or more."}
    r = int(r)
    c = int(c)
    n = int(n)
    if n > r * c:
        return {"error": "The nonzeros cannot be more than the rows times the columns."}
    den = _r5(n / (r * c))
    spa = _r5(1 - den)
    dense = r * c
    sparse = 3 * n
    return {"rows": r, "columns": c, "nonzeros": n,
            "density": den, "sparsity": spa,
            "dense_storage": dense, "sparse_storage": sparse,
            "compression_ratio": _r5(dense / sparse) if sparse != 0 else 0.0}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('rows'))} rows by {_fmt(inp.get('columns'))} columns with "
            f"{_fmt(inp.get('nonzeros'))} nonzeros")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The density is {_fmt(inp.get('nonzeros'))} over {_fmt(inp.get('rows'))} times "
            f"{_fmt(inp.get('columns'))}, which is {_fmt(res['density'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The density is {_fmt(inp.get('nonzeros'))} over {_fmt(inp.get('rows'))} times {_fmt(inp.get('columns'))}, which is {_fmt(res['density'])}.",
            f"The sparsity is one minus the density, which is {_fmt(res['sparsity'])}.",
            f"The dense storage is {_fmt(res['dense_storage'])} and the sparse storage is {_fmt(res['sparse_storage'])}."]

def alt_line(inp, res):
    return (f"Add the density and the sparsity: {_fmt(res['density'])} plus "
            f"{_fmt(res['sparsity'])} is one.")

def alt_agrees(inp, res):
    return _r5(res["density"] + res["sparsity"]) == 1.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"density {_fmt(res['density'])}",
            f"sparsity {_fmt(res['sparsity'])}",
            f"dense storage {_fmt(res['dense_storage'])}",
            f"sparse storage {_fmt(res['sparse_storage'])}",
            f"compression ratio {_fmt(res['compression_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 11)
        c = rng.randrange(1, 11)
        n = rng.randrange(0, r * c + 1)
        if n / (r * c) > 0.5:
            over += 1
    return f"100 seeded matrices: {over} with a density above a half and {100 - over} at or under it."

inputs = {'rows': 10, 'columns': 10, 'nonzeros': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

