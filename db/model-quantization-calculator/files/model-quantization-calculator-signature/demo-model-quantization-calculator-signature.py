"""Demo program for the Model Quantization Calculator Database (model-quantization-calculator-signature).
Run: python3 demo-model-quantization-calculator-signature.py
The calculator computes from the numbers given.
"""
# model-quantization-calculator-signature record 1: What A Model Quantization Calculator Is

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
    bits_before = inp.get("bits_before")
    if not _is_whole(bits_before) or bits_before < 1 or bits_before > 64:
        return {"error": "The bits before must be a whole number from one to sixty-four."}
    bits_before = int(bits_before)
    bits_after = inp.get("bits_after")
    if not _is_whole(bits_after) or bits_after < 1 or bits_after > 64:
        return {"error": "The bits after must be a whole number from one to sixty-four."}
    bits_after = int(bits_after)
    if bits_after > bits_before:
        return {"error": "The bits after cannot be more than the bits before."}
    size_before_mb = _r5(parameters * bits_before / 8 / 1000000)
    size_after_mb = _r5(parameters * bits_after / 8 / 1000000)
    compression_ratio = _r5(bits_before / bits_after)
    saved_mb = _r5(size_before_mb - size_after_mb)
    return {"parameters": parameters, "bits_before": bits_before, "bits_after": bits_after, "size_before_mb": size_before_mb, "size_after_mb": size_after_mb, "compression_ratio": compression_ratio, "saved_mb": saved_mb}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('parameters'))} parameters from {_fmt(inp.get('bits_before'))} bits to {_fmt(inp.get('bits_after'))} bits"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The size before is {_fmt(inp.get('parameters'))} times {_fmt(inp.get('bits_before'))} over eight over one million, which is {_fmt(res['size_before_mb'])} megabytes."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The size before is {_fmt(inp.get('parameters'))} times {_fmt(inp.get('bits_before'))} over eight over one million, which is {_fmt(res['size_before_mb'])} megabytes.",
            f"The size after is {_fmt(inp.get('parameters'))} times {_fmt(inp.get('bits_after'))} over eight over one million, which is {_fmt(res['size_after_mb'])} megabytes.",
            f"The compression ratio is {_fmt(inp.get('bits_before'))} over {_fmt(inp.get('bits_after'))}, which is {_fmt(res['compression_ratio'])}."]

def alt_line(inp, res):
    return f"Work it again from the sizes: the size before minus the size after are {_fmt(res['saved_mb'])} megabytes saved."

def alt_agrees(inp, res):
    return _r5(res["size_before_mb"] - res["size_after_mb"]) == res["saved_mb"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"size before in megabytes {_fmt(res['size_before_mb'])}",
            f"size after in megabytes {_fmt(res['size_after_mb'])}",
            f"compression ratio {_fmt(res['compression_ratio'])}",
            f"saved in megabytes {_fmt(res['saved_mb'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = rng.randrange(8, 65)
        a = rng.randrange(1, b + 1)
        if b / a > 2:
            over += 1
    return f"100 seeded models: {over} over a ratio of two and {100 - over} at or under it."

inputs = {'parameters': 1000000, 'bits_before': 32, 'bits_after': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

