"""Demo program for the Chromatography Calculator Database (chromatography-calculator-signature).
Run: python3 demo-chromatography-calculator-signature.py
The calculator computes from the numbers given.
"""
# chromatography-calculator-signature record 1: What A Chromatography Calculator Is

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

def calc_compute(inp):
    rt = inp.get("retention_time")
    t0 = inp.get("void_time")
    w = inp.get("peak_width")
    l = inp.get("column_length")
    if not _is_num(rt) or rt < 0 or rt > 1000000:
        return {"error": "The retention time must be a number from zero to one million."}
    if not _is_num(t0) or t0 < 0 or t0 > 1000000:
        return {"error": "The void time must be a number from zero to one million."}
    if t0 > rt:
        return {"error": "The void time must not exceed the retention time."}
    if not _is_num(w) or w < 0 or w > 1000000:
        return {"error": "The peak width must be a number from zero to one million."}
    if not _is_num(l) or l <= 0 or l > 1000000:
        return {"error": "The column length must be a number greater than zero and no more than one million."}
    cf = _r5((rt - t0) / t0) if t0 != 0 else 0.0
    plates = _r5(16 * (rt / w) ** 2) if w != 0 else 0.0
    hetp = _r5(l / plates) if plates != 0 else 0.0
    ppcm = _r5(plates / l)
    return {"retention_time": rt, "void_time": t0,
            "peak_width": w, "column_length": l,
            "capacity_factor": cf, "plates": plates,
            "plate_height": hetp, "plates_per_cm": ppcm}
def _inputs_phrase(inp):
    return f"a chromatography of retention {_fmt(inp.get('retention_time'))} and void {_fmt(inp.get('void_time'))} with peak width {_fmt(inp.get('peak_width'))} on a column of {_fmt(inp.get('column_length'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The capacity factor is {_fmt(inp.get('retention_time'))} minus {_fmt(inp.get('void_time'))} over {_fmt(inp.get('void_time'))}, which is {_fmt(res['capacity_factor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The capacity factor is {_fmt(inp.get('retention_time'))} minus {_fmt(inp.get('void_time'))} over {_fmt(inp.get('void_time'))}, which is {_fmt(res['capacity_factor'])}." , f"The plates are sixteen times {_fmt(inp.get('retention_time'))} over {_fmt(inp.get('peak_width'))} squared, which is {_fmt(res['plates'])}." , f"The plate height is {_fmt(inp.get('column_length'))} over {_fmt(res['plates'])}, which is {_fmt(res['plate_height'])}." ]
def alt_line(inp, res):
    return f"Check the plates the other way: the plates per centimetre times the column length is {_fmt(_r5(res['plates_per_cm'] * res['column_length']))}, which is the plates." 
def alt_agrees(inp, res):
    return abs(_r5(res["plates_per_cm"] * res["column_length"]) - res["plates"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"capacity factor {_fmt(res['capacity_factor'])}", f"plates {_fmt(res['plates'])}", f"plate height {_fmt(res['plate_height'])}", f"plates per centimetre {_fmt(res['plates_per_cm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rt = rng.randrange(0, 100000001) / 100
        w = rng.randrange(1, 100000001) / 100
        if 16 * (rt / w) ** 2 > 1000:
            over += 1
    return f'100 seeded runs: {over} with more than one thousand plates and {100 - over} at or under it.'

inputs = {'retention_time': 10, 'void_time': 2, 'peak_width': 0.5, 'column_length': 25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

