"""Demo program for the Calculator Archive Database (calculator-archive-signature).
Run: python3 demo-calculator-archive-signature.py
The calculator computes from the numbers given.
"""
# calculator-archive-signature record 1: What A Calculator Archive Is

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
    records = inp.get("records")
    shelves = inp.get("shelves")
    years = inp.get("years")
    boxes = inp.get("boxes")
    if not _is_whole(inp.get("records")) or inp.get("records") < 1 or inp.get("records") > 1000000:
        return {"error": "The record count must be a whole number from one to one million."}
    if not _is_whole(inp.get("shelves")) or inp.get("shelves") < 1 or inp.get("shelves") > 1000:
        return {"error": "The shelf count must be a whole number from one to one thousand."}
    if not _is_whole(inp.get("years")) or inp.get("years") < 1 or inp.get("years") > 500:
        return {"error": "The year count must be a whole number from one to five hundred."}
    if not _is_whole(inp.get("boxes")) or inp.get("boxes") < 1 or inp.get("boxes") > 10000:
        return {"error": "The box count must be a whole number from one to ten thousand."}
    total = _r5(records * shelves)
    per_c = _r5(total / years)
    per_d = _r5(total / boxes)
    combined = _r5(years * boxes)
    return {"records": records, "shelves": shelves, "years": years, "boxes": boxes, "total": total, "per_c": per_c, "per_d": per_d, "combined": combined}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('records'))}, {_fmt(inp.get('shelves'))}, {_fmt(inp.get('years'))}, and {_fmt(inp.get('boxes'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The shelf records per year is {_fmt(res['per_c'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('records'))} times {_fmt(inp.get('shelves'))}, which is {_fmt(res['total'])}." , f"The shelf records per year is the total over {_fmt(inp.get('years'))}, which is {_fmt(res['per_c'])}." , f"The shelf records per box is the total over {_fmt(inp.get('boxes'))}, which is {_fmt(res['per_d'])}." ]
def alt_line(inp, res):
    return f"Check the shelf records per year the other way: the total over {_fmt(inp.get('years'))} is {_fmt(_r5(res['total'] / inp.get('years')))}, which is the shelf records per year." 
def alt_agrees(inp, res):
    return abs(res["per_c"] - res["total"] / res["years"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"shelf records {_fmt(res['total'])}", f"shelf records per year {_fmt(res['per_c'])}", f"shelf records per box {_fmt(res['per_d'])}", f"box years {_fmt(res['combined'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"records": rng.randrange(1, 1000001), "shelves": rng.randrange(1, 1001), "years": rng.randrange(1, 501), "boxes": rng.randrange(1, 10001)}
        res = calc_compute(inp)
        if res["total"] > 1000:
            over += 1
    return f'100 seeded calculator archives: {over} over one thousand in total and {100 - over} at or under one thousand in total.'

inputs = {'records': 100, 'shelves': 4, 'years': 8, 'boxes': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

