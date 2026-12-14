"""Demo program for the Hyperdimensional Mathematics Calculator Database (hyperdimensional-mathematics-calculator-signature).
Run: python3 demo-hyperdimensional-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# hyperdimensional-mathematics-calculator-signature record 1: What A Hyperdimensional Mathematics Calculator Is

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
    dimensions = inp.get("dimensions")
    vectors = inp.get("vectors")
    bits = inp.get("bits")
    operations = inp.get("operations")
    if not _is_whole(dimensions) or dimensions < 1 or dimensions > 10000:
        return {"error": "The dimension count must be a whole number from one to ten thousand."}
    if not _is_whole(vectors) or vectors < 1 or vectors > 100000:
        return {"error": "The vector count must be a whole number from one to one hundred thousand."}
    if not _is_whole(bits) or bits < 1 or bits > 1000:
        return {"error": "The bit count must be a whole number from one to one thousand."}
    if not _is_whole(operations) or operations < 1 or operations > 100000:
        return {"error": "The operation count must be a whole number from one to one hundred thousand."}
    total_cells = _r5(inp.get("dimensions") * inp.get("vectors"))
    ops_per_vector = _r5(inp.get("operations") / inp.get("vectors") if inp.get("vectors") > 0 else 0)
    bits_per_dimension = _r5(inp.get("bits") / inp.get("dimensions") if inp.get("dimensions") > 0 else 0)
    vectors_per_bit = _r5(inp.get("vectors") / inp.get("bits") if inp.get("bits") > 0 else 0)
    return {"dimensions": dimensions, "vectors": vectors, "bits": bits, "operations": operations, "total_cells": total_cells, "ops_per_vector": ops_per_vector, "bits_per_dimension": bits_per_dimension, "vectors_per_bit": vectors_per_bit}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('dimensions'))}, {_fmt(inp.get('vectors'))}, {_fmt(inp.get('bits'))}, and {_fmt(inp.get('operations'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total cells is {_fmt(res['total_cells'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total cells are the dimensions times the vectors, which is {_fmt(res['total_cells'])}." , f"The operations per vector are the operations over the vectors, which is {_fmt(res['ops_per_vector'])}." , f"The bits per dimension are the bits over the dimensions, which is {_fmt(res['bits_per_dimension'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the operations per vector times the vectors gives {_fmt(_r5(res['ops_per_vector'] * (inp.get('vectors'))))} which is the operation count." 
def alt_agrees(inp, res):
    return abs(_r5(res['ops_per_vector'] * (inp.get('vectors'))) - (inp.get('operations'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total cells {_fmt(res['total_cells'])}", f"operations per vector {_fmt(res['ops_per_vector'])}", f"bits per dimension {_fmt(res['bits_per_dimension'])}", f"vectors per bit {_fmt(res['vectors_per_bit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'dimensions': rng.randrange(1, 10001), 'vectors': rng.randrange(1, 100001), 'bits': rng.randrange(1, 1001), 'operations': rng.randrange(1, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["total_cells"] > 100000.0:
            over += 1
    return f'100 seeded sets: {over} have a total cells above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'dimensions': 1000, 'vectors': 100, 'bits': 500, 'operations': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

