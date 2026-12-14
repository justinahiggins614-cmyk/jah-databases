"""Demo program for the In-Memory Computing Calculator Database (in-memory-computing-calculator-signature).
Run: python3 demo-in-memory-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# in-memory-computing-calculator-signature record 1: What An In-Memory Computing Calculator Is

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
    cells = inp.get("memory_cells")
    bits = inp.get("bits_per_cell")
    ops = inp.get("operations_per_cell")
    lat = inp.get("latency_ns")
    if not _is_whole(cells) or cells < 1 or cells > 10000000:
        return {"error": "The cells must be a whole number from one to ten million."}
    if not _is_whole(bits) or bits < 1 or bits > 8:
        return {"error": "The bits each must be a whole number from one to eight."}
    if not _is_whole(ops) or ops < 1 or ops > 1000:
        return {"error": "The operations each must be a whole number from one to one thousand."}
    if not _is_num(lat) or lat <= 0 or lat > 10000:
        return {"error": "The nanoseconds must be a number greater than zero and no more than ten thousand."}
    total_bits = _r5(cells * bits)
    total_ops = _r5(cells * ops)
    thru = _r5(total_ops / lat)
    mem_gb = _r5(total_bits / 8000000000)
    return {"memory_cells": int(cells), "bits_per_cell": int(bits),
            "operations_per_cell": int(ops), "latency_ns": lat,
            "total_bits": total_bits, "total_operations": total_ops,
            "throughput_gops": thru, "memory_gb": mem_gb}
def _inputs_phrase(inp):
    return f"a in-memory computing calculator of {_fmt(inp.get('memory_cells'))} cells, {_fmt(inp.get('bits_per_cell'))} bits each, {_fmt(inp.get('operations_per_cell'))} operations each, and {_fmt(inp.get('latency_ns'))} nanoseconds"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total bits is the cells times the bits each, which is {_fmt(res['total_bits'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total bits is the cells times the bits each, which is {_fmt(res['total_bits'])}.", f"The total operations is the cells times the operations each, which is {_fmt(res['total_operations'])}.", f"The throughput is the total operations over the nanoseconds, which is {_fmt(res['throughput_gops'])}."]
def alt_line(inp, res):
    return f"Check the total bits the other way: the memory in gigabytes times eight billion is {_fmt(_r5(res['memory_gb'] * 8000000000))}, which is the total bits."
def alt_agrees(inp, res):
    return abs(res["total_bits"] - res["memory_gb"] * 8000000000) <= 1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total bits {_fmt(res['total_bits'])}", f"total operations {_fmt(res['total_operations'])}", f"throughput {_fmt(res['throughput_gops'])}", f"memory in gigabytes {_fmt(res['memory_gb'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 10000001)
        b = rng.randrange(1, 9)
        if c * b > 10000000:
            over += 1
    return f'100 seeded memories: {over} with more than ten million bits and {100 - over} at or under it.'

inputs = {'memory_cells': 1000000, 'bits_per_cell': 2, 'operations_per_cell': 10, 'latency_ns': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

