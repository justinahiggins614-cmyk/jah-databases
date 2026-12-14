"""Demo program for the Procedural World Generation Calculator Database (procedural-world-generation-calculator-signature).
Run: python3 demo-procedural-world-generation-calculator-signature.py
The calculator computes from the numbers given.
"""
# procedural-world-generation-calculator-signature record 1: What A Procedural World Generation Calculator Is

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
    width = inp.get("width")
    if not _is_whole(width) or width < 1 or width > 1000:
        return {"error": "The width must be a whole number from one to one thousand."}
    width = int(width)
    height = inp.get("height")
    if not _is_whole(height) or height < 1 or height > 1000:
        return {"error": "The height must be a whole number from one to one thousand."}
    height = int(height)
    density = inp.get("density")
    if not _is_whole(density) or density < 0 or density > 100:
        return {"error": "The feature density percent must be a whole number from zero to one hundred."}
    density = int(density)
    tiles = width * height
    features = _fdiv(tiles * density, 100)
    empty_tiles = tiles - features
    features_per_row = _r5(features / height)
    return {"width": width, "height": height, "density": density, "tiles": tiles, "features": features, "empty_tiles": empty_tiles, "features_per_row": features_per_row}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('width'))} wide and {_fmt(inp.get('height'))} high at {_fmt(inp.get('density'))} percent feature density"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The tiles are {_fmt(inp.get('width'))} times {_fmt(inp.get('height'))}, which is {_fmt(res['tiles'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The tiles are {_fmt(inp.get('width'))} times {_fmt(inp.get('height'))}, which is {_fmt(res['tiles'])}.",
            f"The features are the tiles times {_fmt(inp.get('density'))} over one hundred, which is {_fmt(res['features'])}.",
            f"The empty tiles are the tiles minus the features, which is {_fmt(res['empty_tiles'])}."]

def alt_line(inp, res):
    return f"Add them back: the features plus the empty tiles are {_fmt(res['tiles'])} tiles in all."

def alt_agrees(inp, res):
    return res["features"] + res["empty_tiles"] == res["tiles"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"tiles {_fmt(res['tiles'])}",
            f"features {_fmt(res['features'])}",
            f"empty tiles {_fmt(res['empty_tiles'])}",
            f"features per row {_fmt(res['features_per_row'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(10, 61)
        h = rng.randrange(10, 61)
        d = rng.randrange(0, 51)
        if w * h * d // 100 > 500:
            over += 1
    return f"100 seeded worlds: {over} over five hundred features and {100 - over} at or under it."

inputs = {'width': 50, 'height': 40, 'density': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

