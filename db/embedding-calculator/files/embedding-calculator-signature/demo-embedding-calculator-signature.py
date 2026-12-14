"""Demo program for the Embedding Calculator Database (embedding-calculator-signature).
Run: python3 demo-embedding-calculator-signature.py
The calculator computes from the numbers given.
"""
# embedding-calculator-signature record 1: What An Embedding Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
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

def _sigmoid(z):
    if z >= 0:
        return 1.0 / (1.0 + math.exp(-z))
    ez = math.exp(z)
    return ez / (1.0 + ez)

def calc_compute(inp):
    vocab = inp.get("vocab_size")
    dim = inp.get("embedding_dim")
    bpp = inp.get("bytes_per_value")
    for _v in (vocab, dim, bpp):
        if not _is_num(_v):
            return {"error": "Each input must be a number."}
    if not _is_whole(vocab) or vocab < 0:
        return {"error": "The words must be a whole number that is not negative."}
    if not _is_whole(dim) or dim <= 0:
        return {"error": "The size must be a whole number above zero."}
    if bpp <= 0:
        return {"error": "The bytes for each value must be above zero."}
    values = vocab * dim
    total_bytes = values * bpp
    return {"vocab_size": vocab, "embedding_dim": dim, "bytes_per_value": bpp,
            "total_values": values, "total_bytes": _r5(total_bytes),
            "total_mb": _r5(total_bytes / 1048576.0),
            "total_gb": _r5(total_bytes / 1073741824.0)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('vocab_size'))} words, a size of {_fmt(inp.get('embedding_dim'))}, "
            f"and {_fmt(inp.get('bytes_per_value'))} bytes for each value")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"the total is {_fmt(inp.get('vocab_size'))} words times {_fmt(inp.get('embedding_dim'))} "
            f"values a word, which is {_fmt(res['total_values'])} values.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    vocab = inp.get("vocab_size")
    dim = inp.get("embedding_dim")
    bpp = inp.get("bytes_per_value")
    return [f"The total values are {_fmt(vocab)} times {_fmt(dim)}, which is {_fmt(res['total_values'])}.",
            f"The total bytes are {_fmt(res['total_values'])} times {_fmt(bpp)}, which is {_fmt(res['total_bytes'])}.",
            f"The megabytes are {_fmt(res['total_bytes'])} over one million forty-eight thousand five hundred seventy-six, which is {_fmt(res['total_mb'])}.",
            f"The gigabytes are {_fmt(res['total_bytes'])} over one billion seventy-three million seven hundred forty-one thousand eight hundred twenty-four, which is {_fmt(res['total_gb'])}.",
            f"The table holds {_fmt(res['total_values'])} values in {_fmt(res['total_mb'])} megabytes."]

def alt_line(inp, res):
    kb = _r5(res["total_bytes"] / 1024.0)
    return (f"Work it from the kilobytes: {_fmt(res['total_bytes'])} bytes over one thousand "
            f"twenty-four is {_fmt(kb)} kilobytes, and over one thousand twenty-four again is "
            f"{_fmt(res['total_mb'])} megabytes.")

def alt_agrees(inp, res):
    return abs(_r5(_r5(res["total_bytes"] / 1024.0) / 1024.0) - res["total_mb"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total values {_fmt(res['total_values'])}",
            f"total bytes {_fmt(res['total_bytes'])}",
            f"megabytes {_fmt(res['total_mb'])}",
            f"gigabytes {_fmt(res['total_gb'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vocab = 1000 * (1 + rng.randrange(0, 100))
        dim = 8 * (1 + rng.randrange(0, 128))
        bpp = rng.choice([1, 2, 4, 8])
        if vocab * dim * bpp > 100000000:
            over += 1
    return f"100 seeded tables: {over} with over one hundred million bytes and {100 - over} at or under it."

inputs = {'vocab_size': 50000, 'embedding_dim': 768, 'bytes_per_value': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

