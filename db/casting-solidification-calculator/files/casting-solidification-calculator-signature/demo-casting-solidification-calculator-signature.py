"""Demo program for the Casting Solidification Calculator Database (casting-solidification-calculator-signature).
Run: python3 demo-casting-solidification-calculator-signature.py
The calculator computes from the numbers given.
"""
# casting-solidification-calculator-signature record 1: What A Casting Solidification Calculator Is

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
    vol = inp.get("volume_cm3")
    area = inp.get("area_cm2")
    c = inp.get("mold_constant")
    if not _is_num(vol) or vol < 1 or vol > 1000000:
        return {"error": "The volume must be a number from one to one million."}
    if not _is_num(area) or area < 1 or area > 100000:
        return {"error": "The area must be a number from one to one hundred thousand."}
    if not _is_num(c) or c < 0.1 or c > 100:
        return {"error": "The mold constant must be a number from one tenth to one hundred."}
    mod = _r5(vol / area)
    t = _r5(c * mod * mod)
    hrs = _r5(t / 60)
    return {"volume_cm3": vol, "area_cm2": area, "mold_constant": c,
            "modulus": mod, "solidification_time": t, "solidification_hours": hrs}
def _inputs_phrase(inp):
    return f"a casting of {_fmt(inp.get('volume_cm3'))} cubic centimetres with {_fmt(inp.get('area_cm2'))} square centimetres of cooling area and mold constant {_fmt(inp.get('mold_constant'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The modulus is the volume over the area, which is {_fmt(res['modulus'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The modulus is the volume {_fmt(inp.get('volume_cm3'))} over the area {_fmt(inp.get('area_cm2'))}, which is {_fmt(res['modulus'])}." , f"The solidification time is the mold constant {_fmt(inp.get('mold_constant'))} times the modulus {_fmt(res['modulus'])} squared, which is {_fmt(res['solidification_time'])}." , f"The solidification hours are the solidification time {_fmt(res['solidification_time'])} over sixty, which is {_fmt(res['solidification_hours'])}." ]
def alt_line(inp, res):
    return f"Check the mold constant the other way: the solidification time over the modulus squared is {_fmt(_r5(res['solidification_time'] / (res['modulus'] * res['modulus'])))}, which is the mold constant." 
def alt_agrees(inp, res):
    return abs(res["mold_constant"] - _r5(res["solidification_time"] / (res["modulus"] * res["modulus"]))) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"modulus {_fmt(res['modulus'])}", f"solidification time {_fmt(res['solidification_time'])}", f"solidification hours {_fmt(res['solidification_hours'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vol = rng.randrange(100, 100000001) / 100
        area = rng.randrange(100, 10000001) / 100
        c = rng.randrange(10, 10001) / 100
        mod = _r5(vol / area)
        if mod > 2:
            over += 1
    return f'100 seeded samples: {over} over two modulus and {100 - over} at or under two.'

inputs = {'volume_cm3': 1000, 'area_cm2': 600, 'mold_constant': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

