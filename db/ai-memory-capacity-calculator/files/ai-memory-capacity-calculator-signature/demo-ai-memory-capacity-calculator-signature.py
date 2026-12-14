"""Demo program for the AI Memory Capacity Calculator Database (ai-memory-capacity-calculator-signature).
Run: python3 demo-ai-memory-capacity-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-memory-capacity-calculator-signature record 1: What A AI Memory Capacity Calculator Is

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
    parameters = inp.get("parameters")
    if not _is_whole(parameters) or parameters < 0 or parameters > 1000000000:
        return {"error": "The parameters must be a whole number from zero to one billion."}
    parameters = int(parameters)
    bytes_per_parameter = inp.get("bytes_per_parameter")
    if not _is_whole(bytes_per_parameter) or bytes_per_parameter < 1 or bytes_per_parameter > 64:
        return {"error": "The bytes per parameter must be a whole number from one to sixty-four."}
    bytes_per_parameter = int(bytes_per_parameter)
    context_tokens = inp.get("context_tokens")
    if not _is_whole(context_tokens) or context_tokens < 0 or context_tokens > 1000000:
        return {"error": "The context tokens must be a whole number from zero to one million."}
    context_tokens = int(context_tokens)
    memory_bytes = parameters * bytes_per_parameter
    memory_mb = _r5(memory_bytes / 1000000)
    tokens_per_mb = _r5(context_tokens / memory_mb) if memory_mb > 0 else 0.0
    memory_per_token = _r5(memory_bytes / context_tokens) if context_tokens > 0 else 0.0
    return {"parameters": parameters, "bytes_per_parameter": bytes_per_parameter, "context_tokens": context_tokens, "memory_bytes": memory_bytes, "memory_mb": memory_mb, "tokens_per_mb": tokens_per_mb, "memory_per_token": memory_per_token}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('parameters'))} parameters at {_fmt(inp.get('bytes_per_parameter'))} bytes each with {_fmt(inp.get('context_tokens'))} context tokens"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The memory bytes are {_fmt(inp.get('parameters'))} times {_fmt(inp.get('bytes_per_parameter'))}, which is {_fmt(res['memory_bytes'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The memory bytes are {_fmt(inp.get('parameters'))} times {_fmt(inp.get('bytes_per_parameter'))}, which is {_fmt(res['memory_bytes'])}.",
            f"The memory in megabytes is the memory bytes over one million, which is {_fmt(res['memory_mb'])}.",
            f"The tokens per megabyte are {_fmt(inp.get('context_tokens'))} over the memory in megabytes, which is {_fmt(res['tokens_per_mb'])}."]

def alt_line(inp, res):
    return f"Work it again from the megabytes: the parameters times the bytes per parameter over one million are {_fmt(res['memory_mb'])} megabytes."

def alt_agrees(inp, res):
    return _r5(int(inp.get("parameters")) * int(inp.get("bytes_per_parameter")) / 1000000) == res["memory_mb"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"memory bytes {_fmt(res['memory_bytes'])}",
            f"memory in megabytes {_fmt(res['memory_mb'])}",
            f"tokens per megabyte {_fmt(res['tokens_per_mb'])}",
            f"memory per token {_fmt(res['memory_per_token'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1000, 1000001)
        b = rng.randrange(1, 5)
        if p * b // 1000000 > 1:
            over += 1
    return f"100 seeded models: {over} over one megabyte and {100 - over} at or under it."

inputs = {'parameters': 1000000, 'bytes_per_parameter': 2, 'context_tokens': 4096}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

