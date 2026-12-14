"""Demo program for the Hyperdimensional Computing Calculator Database (hyperdimensional-computing-calculator-signature).
Run: python3 demo-hyperdimensional-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# hyperdimensional-computing-calculator-signature record 1: What A Hyperdimensional Computing Calculator Is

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

def _binent(p1):
    # Binary entropy in bits of a chance p1 (and its complement).
    t = 0.0
    for p in (p1, 1.0 - p1):
        if p > 0:
            t -= p * math.log2(p)
    return t

def _entropy_list(ps, base):
    tot = 0.0
    lb = math.log(base)
    for p in ps:
        if p > 0:
            tot -= p * math.log(p) / lb
    return tot

def _runs_of(text):
    # Count maximal runs of identical characters, by code point.
    chars = list(text)
    if not chars:
        return 0
    runs = 1
    for i in range(1, len(chars)):
        if chars[i] != chars[i - 1]:
            runs += 1
    return runs

def calc_compute(inp):
    d = inp.get("dimensions")
    s = inp.get("sparsity")
    m = inp.get("items")
    if not _is_whole(d) or d < 100 or d > 10000:
        return {"error": "The dimension count must be a whole number from one hundred to ten thousand."}
    if not _is_num(s) or s < 0 or s > 1:
        return {"error": "The sparsity must be a number from zero to one."}
    if not _is_whole(m) or m < 0 or m > 1000:
        return {"error": "The item count must be a whole number from zero to one thousand."}
    active = _r5(int(d) * s)
    mem = int(d) * int(m)
    overlap = _r5(active * active / int(d))
    return {"dimensions": int(d), "sparsity": s, "items": int(m),
            "active_bits": active, "memory_bits": mem, "overlap": overlap}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('dimensions'))} dimensions, sparsity {_fmt(inp.get('sparsity'))}, "
            f"{_fmt(inp.get('items'))} items")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('dimensions'))} dimensions at sparsity {_fmt(inp.get('sparsity'))} "
            f"give {_fmt(res['active_bits'])} active bits.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    d = inp.get("dimensions")
    s = inp.get("sparsity")
    m = inp.get("items")
    return [f"The active bits are {_fmt(d)} times {_fmt(s)}, which is {_fmt(res['active_bits'])}.",
            f"The memory bits are {_fmt(d)} times {_fmt(m)}, which is {_fmt(res['memory_bits'])}.",
            f"The overlap is {_fmt(res['active_bits'])} times {_fmt(res['active_bits'])} over {_fmt(d)}, which is {_fmt(res['overlap'])}."]

def alt_line(inp, res):
    d = inp.get("dimensions")
    return (f"Work it back: the overlap {_fmt(res['overlap'])} times {_fmt(d)} "
            f"is {_fmt(_r5(res['overlap'] * d))}, the square of the active bits.")

def alt_agrees(inp, res):
    d = inp.get("dimensions")
    return abs(_r5(res["overlap"] * d) - res["active_bits"] * res["active_bits"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"active bits {_fmt(res['active_bits'])}",
            f"memory bits {_fmt(res['memory_bits'])}",
            f"overlap {_fmt(res['overlap'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.choice([100, 1000, 10000])
        s = rng.randrange(1, 11) / 100.0
        m = rng.randrange(10, 101)
        res = calc_compute({"dimensions": d, "sparsity": s, "items": m})
        if "error" not in res and res["overlap"] > 1:
            over += 1
    return f"100 seeded hypervectors: {over} hold an overlap over 1 and {100 - over} hold 1 or less."

inputs = {'dimensions': 10000, 'sparsity': 0.01, 'items': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

