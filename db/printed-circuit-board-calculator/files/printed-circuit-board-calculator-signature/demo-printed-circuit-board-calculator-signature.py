"""Demo program for the Printed Circuit Board Calculator Database (printed-circuit-board-calculator-signature).
Run: python3 demo-printed-circuit-board-calculator-signature.py
The calculator computes from the numbers given.
"""
# printed-circuit-board-calculator-signature record 1: What A Printed Circuit Board Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    length_mm = inp.get("length_mm")
    width_mm = inp.get("width_mm")
    layers = inp.get("layers")
    if not _is_num(length_mm) or length_mm <= 0 or length_mm > 1000:
        return {"error": "The length must be a number greater than zero and no more than one thousand."}
    if not _is_num(width_mm) or width_mm <= 0 or width_mm > 1000:
        return {"error": "The width must be a number greater than zero and no more than one thousand."}
    if not _is_whole(layers) or layers < 1 or layers > 64:
        return {"error": "The layers must be a whole number from one to sixty-four."}
    area_mm2 = _r5(length_mm * width_mm)
    area_cm2 = _r5(area_mm2 / 100)
    perimeter_mm = _r5(2 * (length_mm + width_mm))
    total_copper_mm2 = _r5(area_mm2 * layers)
    return {"length_mm": length_mm, "width_mm": width_mm, "layers": int(layers), "area_mm2": area_mm2, "area_cm2": area_cm2, "perimeter_mm": perimeter_mm, "total_copper_mm2": total_copper_mm2}
def _inputs_phrase(inp):
    return f"a printed circuit board with {_fmt(inp.get('length_mm'))} millimetres, {_fmt(inp.get('width_mm'))} millimetres and {_fmt(inp.get('layers'))} layers" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The area is the length times the width, which is {_fmt(res['area_mm2'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The area is the length times the width, which is {_fmt(res['area_mm2'])}" , f"The area in square centimetres is the area over a hundred, which is {_fmt(res['area_cm2'])}" , f"The perimeter is twice the length plus the width, which is {_fmt(res['perimeter_mm'])}" ]
def alt_line(inp, res):
    return f"Check the area in square centimetres the other way: the area over a hundred is {_fmt(_r5(res['area_mm2'] / 100))}, which is the area in square centimetres." 
def alt_agrees(inp, res):
    return abs(res["area_cm2"] - res["area_mm2"] / 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"area {_fmt(res['area_mm2'])}", f"area in square centimetres {_fmt(res['area_cm2'])}", f"perimeter {_fmt(res['perimeter_mm'])}", f"total copper {_fmt(res['total_copper_mm2'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['length_mm'] = rng.randrange(int(1 * 100), int(1000 * 100) + 1) / 100.0
        d['width_mm'] = rng.randrange(int(1 * 100), int(1000 * 100) + 1) / 100.0
        d['layers'] = rng.randrange(1, 64 + 1)
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['area_mm2'] > 8000.0:
            over += 1
    return f'100 seeded printed circuit board: {over} with area over {_fmt(8000.0)} and {100 - over} at or under it.'

inputs = {'length_mm': 100, 'width_mm': 80, 'layers': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

