"""Demo program for the Fractal Dimension Calculator Database (fractal-dimension-calculator-signature).
Run: python3 demo-fractal-dimension-calculator-signature.py
The calculator computes from the numbers given.
"""
# fractal-dimension-calculator-signature record 1: What A Fractal Dimension Calculator Is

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
    # values pass through unchanged so the caller's finite check can
    # refuse them honestly instead of math.floor(inf) raising.
    fv = float(v)
    if not math.isfinite(fv):
        return fv
    r = math.floor(fv * 100000 + 0.5) / 100000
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

def calc_compute(inp):
    length = inp.get("length")
    n = inp.get("iterations")
    if not _is_num(length) or length <= 0 or length > 10000:
        return {"error": "The length must be a number larger than zero."}
    if not _is_whole(n) or n < 0 or n > 20:
        return {"error": "The iterations must be a whole number from zero to twenty."}
    segments = 4 ** int(n)
    seg_len = length / (3 ** int(n))
    total = length * (4.0 / 3.0) ** int(n)
    dim = math.log(4) / math.log(3)
    if not (math.isfinite(segments) and math.isfinite(seg_len) and math.isfinite(total) and math.isfinite(dim)):
        return {"error": "The calculation grew too large to give a finite answer."}
    return {"length": length, "iterations": n,
            "segments": _r5(segments), "segment_length": _r5(seg_len),
            "total_length": _r5(total), "fractal_dimension": _r5(dim)}

def _inputs_phrase(inp):
    return (f"a starting length of {_fmt(inp.get('length'))} and "
            f"{_fmt(inp.get('iterations'))} iterations")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"After {_fmt(inp.get('iterations'))} iterations there are four to the power of "
            f"{_fmt(inp.get('iterations'))} segments, which is {_fmt(res['segments'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    L = inp.get("length")
    n = inp.get("iterations")
    return [f"The starting length is {_fmt(L)}.",
            f"Each iteration replaces every segment with four segments, each a third as long.",
            f"After {_fmt(n)} iterations there are {_fmt(res['segments'])} segments.",
            f"Each segment is {_fmt(L)} over three to the power of {_fmt(n)}, which is {_fmt(res['segment_length'])}.",
            f"The total length is {_fmt(L)} times four thirds to the power of {_fmt(n)}, which is {_fmt(res['total_length'])}."]

def alt_line(inp, res):
    total_alt = res["segments"] * res["segment_length"]
    return (f"Work it from the pieces: {_fmt(res['segments'])} segments times "
            f"{_fmt(res['segment_length'])} is {_fmt(_r5(total_alt))}, the same total length.")

def alt_agrees(inp, res):
    return abs(_r5(res["segments"] * res["segment_length"]) - res["total_length"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"segments {_fmt(res['segments'])}",
            f"segment length {_fmt(res['segment_length'])}",
            f"total length {_fmt(res['total_length'])}",
            f"fractal dimension {_fmt(res['fractal_dimension'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        L = 1 + rng.randrange(0, 100)
        n = rng.randrange(0, 11)
        if L * (4.0 / 3.0) ** n > 20:
            over += 1
    return f"100 seeded curves: {over} with a total length over 20 and {100 - over} at or under it."

inputs = {'length': 9, 'iterations': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

