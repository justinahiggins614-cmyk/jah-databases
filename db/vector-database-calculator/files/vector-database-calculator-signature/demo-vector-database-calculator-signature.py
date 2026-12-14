"""Demo program for the Vector Database Calculator Database (vector-database-calculator-signature).
Run: python3 demo-vector-database-calculator-signature.py
The calculator computes from the numbers given.
"""
# vector-database-calculator-signature record 1: What A Vector Database Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    vectors = inp.get("vectors")
    dimensions = inp.get("dimensions")
    queries = inp.get("queries")
    if not _is_whole(vectors) or vectors < 1 or vectors > 10000000:
        return {"error": "The vectors must be a whole number from one to ten million."}
    if not _is_whole(dimensions) or dimensions < 1 or dimensions > 10000:
        return {"error": "The dimensions must be a whole number from one to ten thousand."}
    if not _is_whole(queries) or queries < 1 or queries > 1000000:
        return {"error": "The queries must be a whole number from one to one million."}
    total_dimensions = vectors * dimensions
    storage_mb = _r5(vectors * dimensions * 4 / 1000000)
    similarity_ops = _r5(queries * vectors)
    storage_per_vector_kb = _r5(dimensions * 4 / 1000)
    return {"vectors": int(vectors), "dimensions": int(dimensions), "queries": int(queries), "total_dimensions": total_dimensions, "storage_mb": storage_mb, "similarity_ops": similarity_ops, "storage_per_vector_kb": storage_per_vector_kb}
def _inputs_phrase(inp):
    return f"a store of {_fmt(inp.get('vectors'))} vectors with {_fmt(inp.get('dimensions'))} dimensions and {_fmt(inp.get('queries'))} queries" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total dimensions are {_fmt(inp.get('vectors'))} times {_fmt(inp.get('dimensions'))}, which is {_fmt(res['total_dimensions'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total dimensions is the vectors times the dimensions, which is {_fmt(res['total_dimensions'])}." , f"The storage is the vectors times the dimensions times four over one million, which is {_fmt(res['storage_mb'])}." , f"The similarity operations is the queries times the vectors, which is {_fmt(res['similarity_ops'])}." ]
def alt_line(inp, res):
    return f"Check the operations the other way: the queries times the vectors is {_fmt(_r5(res['queries'] * res['vectors']))}, which is the similarity operations." 
def alt_agrees(inp, res):
    return abs(_r5(res["queries"] * res["vectors"]) - res["similarity_ops"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total dimensions {_fmt(res['total_dimensions'])}", f"storage {_fmt(res['storage_mb'])}", f"similarity operations {_fmt(res['similarity_ops'])}", f"storage per vector {_fmt(res['storage_per_vector_kb'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "vectors": rng.randrange(1, 10000001),
        "dimensions": rng.randrange(1, 10001),
        "queries": rng.randrange(1, 1000001),
        }
        res = calc_compute(inp)
        if "error" not in res and res["total_dimensions"] > 100000:
            over += 1
    return f'100 seeded vector database calculators: {over} with a total over one hundred thousand dimensions and {100 - over} at or under it.'

inputs = {'vectors': 10000, 'dimensions': 128, 'queries': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

