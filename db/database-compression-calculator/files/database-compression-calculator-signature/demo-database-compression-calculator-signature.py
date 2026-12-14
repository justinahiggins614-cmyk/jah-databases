"""Demo program for the Database Compression Calculator Database (database-compression-calculator-signature).
Run: python3 demo-database-compression-calculator-signature.py
The calculator computes from the numbers given.
"""
# database-compression-calculator-signature record 1: What A Database Compression Calculator Is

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
    o = inp.get("original_size")
    c = inp.get("compressed_size")
    if not _is_whole(o) or o < 1 or o > 1000000:
        return {"error": "The original size must be a whole number from one to one million."}
    if not _is_whole(c) or c < 1 or c > 1000000:
        return {"error": "The compressed size must be a whole number from one to one million."}
    o = int(o)
    c = int(c)
    if c > o:
        return {"error": "The compressed size cannot be more than the original size."}
    savings = o - c
    return {"original_size": o, "compressed_size": c,
            "ratio": _r5(o / c),
            "savings": savings,
            "savings_percent": _r5(savings / o * 100),
            "compressed_fraction": _r5(c / o)}

def _inputs_phrase(inp):
    return (f"original size {_fmt(inp.get('original_size'))} with compressed size "
            f"{_fmt(inp.get('compressed_size'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The savings are {_fmt(inp.get('original_size'))} minus "
            f"{_fmt(inp.get('compressed_size'))}, which is {_fmt(res['savings'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The ratio is {_fmt(inp.get('original_size'))} over {_fmt(inp.get('compressed_size'))}, which is {_fmt(res['ratio'])}.",
            f"The savings are {_fmt(inp.get('original_size'))} minus {_fmt(inp.get('compressed_size'))}, which is {_fmt(res['savings'])}.",
            f"The savings percent is {_fmt(res['savings'])} over {_fmt(inp.get('original_size'))}, as a share of one hundred, which is {_fmt(res['savings_percent'])}."]

def alt_line(inp, res):
    return (f"Add them back: the savings plus the compressed size are "
            f"{_fmt(res['savings'])} plus {_fmt(inp.get('compressed_size'))}, which is "
            f"{_fmt(res['savings'] + int(inp.get('compressed_size')))}, the original size.")

def alt_agrees(inp, res):
    return res["savings"] + int(inp.get("compressed_size")) == int(inp.get("original_size"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"ratio {_fmt(res['ratio'])}",
            f"savings {_fmt(res['savings'])}",
            f"savings percent {_fmt(res['savings_percent'])}",
            f"compressed fraction {_fmt(res['compressed_fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        o = rng.randrange(1, 100001)
        c = rng.randrange(1, o + 1)
        if (o - c) / o * 100 > 50:
            over += 1
    return f"100 seeded compressions: {over} with a savings percent over fifty and {100 - over} at or under it."

inputs = {'original_size': 1000, 'compressed_size': 250}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

