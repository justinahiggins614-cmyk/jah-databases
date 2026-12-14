"""Demo program for the DNA Computing Calculator Database (dna-computing-calculator-signature).
Run: python3 demo-dna-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# dna-computing-calculator-signature record 1: What A DNA Computing Calculator Is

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
    s = inp.get("strands")
    b = inp.get("bases_per_strand")
    if not _is_whole(s) or s < 1 or s > 100000:
        return {"error": "The strands must be a whole number from one to one hundred thousand."}
    if not _is_whole(b) or b < 1 or b > 20:
        return {"error": "The bases per strand must be a whole number from one to twenty."}
    s = int(s)
    b = int(b)
    total = s * b
    return {"strands": s, "bases_per_strand": b,
            "total_bases": total,
            "combinations": 4 ** b,
            "parallel_operations": s,
            "storage_bits": 2 * total}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('strands'))} strands of {_fmt(inp.get('bases_per_strand'))} bases each")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total bases are {_fmt(inp.get('strands'))} times "
            f"{_fmt(inp.get('bases_per_strand'))}, which is {_fmt(res['total_bases'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total bases are {_fmt(inp.get('strands'))} times {_fmt(inp.get('bases_per_strand'))}, which is {_fmt(res['total_bases'])}.",
            f"The combinations are four to the power of {_fmt(inp.get('bases_per_strand'))}, which is {_fmt(res['combinations'])}.",
            f"The storage bits are twice {_fmt(res['total_bases'])}, which is {_fmt(res['storage_bits'])}."]

def alt_line(inp, res):
    return (f"Divide back: the storage bits over two are "
            f"{_fmt(res['storage_bits'])} over two, which is "
            f"{_fmt(res['storage_bits'] // 2)}, the total bases.")

def alt_agrees(inp, res):
    return res["storage_bits"] // 2 == res["total_bases"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total bases {_fmt(res['total_bases'])}",
            f"combinations {_fmt(res['combinations'])}",
            f"parallel operations {_fmt(res['parallel_operations'])}",
            f"storage bits {_fmt(res['storage_bits'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10001)
        b = rng.randrange(1, 21)
        if s * b > 100000:
            over += 1
    return f"100 seeded DNA runs: {over} with total bases over a hundred thousand and {100 - over} at or under it."

inputs = {'strands': 100, 'bases_per_strand': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

