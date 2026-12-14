"""Demo program for the Model Compression Calculator Database (model-compression-calculator-signature).
Run: python3 demo-model-compression-calculator-signature.py
The calculator computes from the numbers given.
"""
# model-compression-calculator-signature record 1: What A Model Compression Calculator Is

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
    original_mb = inp.get("original_mb")
    if not _is_whole(original_mb) or original_mb < 0 or original_mb > 100000:
        return {"error": "The original size in megabytes must be a whole number from zero to one hundred thousand."}
    original_mb = int(original_mb)
    compressed_mb = inp.get("compressed_mb")
    if not _is_whole(compressed_mb) or compressed_mb < 0 or compressed_mb > 100000:
        return {"error": "The compressed size in megabytes must be a whole number from zero to one hundred thousand."}
    compressed_mb = int(compressed_mb)
    models_compressed = inp.get("models_compressed")
    if not _is_whole(models_compressed) or models_compressed < 0 or models_compressed > 1000:
        return {"error": "The models compressed must be a whole number from zero to one thousand."}
    models_compressed = int(models_compressed)
    if compressed_mb > original_mb:
        return {"error": "The compressed size cannot be more than the original size."}
    compression_ratio = _r5(original_mb / compressed_mb) if compressed_mb > 0 else 0.0
    saved_mb = original_mb - compressed_mb
    saved_percent = _r5(100 * saved_mb / original_mb) if original_mb > 0 else 0.0
    total_saved_mb = saved_mb * models_compressed
    return {"original_mb": original_mb, "compressed_mb": compressed_mb, "models_compressed": models_compressed, "compression_ratio": compression_ratio, "saved_mb": saved_mb, "saved_percent": saved_percent, "total_saved_mb": total_saved_mb}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('original_mb'))} megabytes down to {_fmt(inp.get('compressed_mb'))} megabytes over {_fmt(inp.get('models_compressed'))} models"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The compression ratio is {_fmt(inp.get('original_mb'))} over {_fmt(inp.get('compressed_mb'))}, which is {_fmt(res['compression_ratio'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The compression ratio is {_fmt(inp.get('original_mb'))} over {_fmt(inp.get('compressed_mb'))}, which is {_fmt(res['compression_ratio'])}.",
            f"The saved megabytes are {_fmt(inp.get('original_mb'))} minus {_fmt(inp.get('compressed_mb'))}, which is {_fmt(res['saved_mb'])}.",
            f"The saved percent is the saved megabytes over {_fmt(inp.get('original_mb'))}, times one hundred, which is {_fmt(res['saved_percent'])}."]

def alt_line(inp, res):
    return f"Work it again from the total: the saved megabytes times the models compressed are {_fmt(res['total_saved_mb'])} total saved megabytes."

def alt_agrees(inp, res):
    return res["saved_mb"] * int(inp.get("models_compressed")) == res["total_saved_mb"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"compression ratio {_fmt(res['compression_ratio'])}",
            f"saved in megabytes {_fmt(res['saved_mb'])}",
            f"saved percent {_fmt(res['saved_percent'])}",
            f"total saved in megabytes {_fmt(res['total_saved_mb'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        o = rng.randrange(100, 1001)
        c = rng.randrange(1, o + 1)
        if o / c > 2:
            over += 1
    return f"100 seeded models: {over} over a ratio of two and {100 - over} at or under it."

inputs = {'original_mb': 800, 'compressed_mb': 200, 'models_compressed': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

