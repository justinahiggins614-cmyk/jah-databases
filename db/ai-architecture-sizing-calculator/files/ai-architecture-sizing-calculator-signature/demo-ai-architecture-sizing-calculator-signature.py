"""Demo program for the AI Architecture Sizing Calculator Database (ai-architecture-sizing-calculator-signature).
Run: python3 demo-ai-architecture-sizing-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-architecture-sizing-calculator-signature record 1: What A AI Architecture Sizing Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    layers = inp.get("layers")
    if not _is_whole(layers) or layers < 0 or layers > 1000:
        return {"error": "The layers must be a whole number from zero to one thousand."}
    layers = int(layers)
    hidden_size = inp.get("hidden_size")
    if not _is_whole(hidden_size) or hidden_size < 0 or hidden_size > 10000:
        return {"error": "The hidden size must be a whole number from zero to ten thousand."}
    hidden_size = int(hidden_size)
    bytes_per_weight = inp.get("bytes_per_weight")
    if not _is_whole(bytes_per_weight) or bytes_per_weight < 1 or bytes_per_weight > 64:
        return {"error": "The bytes per weight must be a whole number from one to sixty-four."}
    bytes_per_weight = int(bytes_per_weight)
    weights = layers * hidden_size ** 2
    memory_bytes = weights * bytes_per_weight
    memory_mb = _r5(memory_bytes / 1000000)
    weights_per_layer = hidden_size ** 2
    return {"layers": layers, "hidden_size": hidden_size, "bytes_per_weight": bytes_per_weight, "weights": weights, "memory_bytes": memory_bytes, "memory_mb": memory_mb, "weights_per_layer": weights_per_layer}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('layers'))} layers of hidden size {_fmt(inp.get('hidden_size'))} at {_fmt(inp.get('bytes_per_weight'))} bytes per weight"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The weights are {_fmt(inp.get('layers'))} times the hidden size squared, which is {_fmt(res['weights'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The weights are {_fmt(inp.get('layers'))} times {_fmt(inp.get('hidden_size'))} squared, which is {_fmt(res['weights'])}.",
            f"The memory bytes are the weights times {_fmt(inp.get('bytes_per_weight'))}, which is {_fmt(res['memory_bytes'])}.",
            f"The memory in megabytes is the memory bytes over one million, which is {_fmt(res['memory_mb'])}."]

def alt_line(inp, res):
    return f"Work it again from the memory: the weights times the bytes per weight are {_fmt(res['memory_bytes'])} memory bytes."

def alt_agrees(inp, res):
    return res["weights"] * int(inp.get("bytes_per_weight")) == res["memory_bytes"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"weights {_fmt(res['weights'])}",
            f"memory bytes {_fmt(res['memory_bytes'])}",
            f"memory in megabytes {_fmt(res['memory_mb'])}",
            f"weights per layer {_fmt(res['weights_per_layer'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l = rng.randrange(1, 25)
        h = rng.randrange(8, 129)
        if l * h * h > 10000:
            over += 1
    return f"100 seeded models: {over} over ten thousand weights and {100 - over} at or under it."

inputs = {'layers': 12, 'hidden_size': 64, 'bytes_per_weight': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

