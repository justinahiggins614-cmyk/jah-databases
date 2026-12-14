"""Demo program for the Textile Engineering Calculator Database (textile-engineering-calculator-signature).
Run: python3 demo-textile-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# textile-engineering-calculator-signature record 1: What A Textile Engineering Calculator Is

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
    ends = inp.get("ends")
    picks = inp.get("picks")
    wid = inp.get("width")
    leng = inp.get("length")
    if not _is_whole(ends) or ends < 10 or ends > 200:
        return {"error": "The ends per inch must be a whole number from ten to two hundred."}
    if not _is_whole(picks) or picks < 10 or picks > 200:
        return {"error": "The picks per inch must be a whole number from ten to two hundred."}
    if not _is_num(wid) or wid < 10 or wid > 120:
        return {"error": "The width must be a number from ten to one hundred and twenty."}
    if not _is_num(leng) or leng < 1 or leng > 500:
        return {"error": "The length must be a number from one to five hundred."}
    warp = _r5(ends * wid)
    weft = _r5(picks * leng * 36)
    total = _r5(warp + weft)
    area = _r5(wid / 36 * leng)
    return {"ends": ends, "picks": picks, "width": wid, "length": leng,
            "warp_threads": warp, "weft_threads": weft,
            "total_threads": total, "area_sqyd": area}
def _inputs_phrase(inp):
    return f"a cloth {_fmt(inp.get('width'))} inches wide and {_fmt(inp.get('length'))} yards long with {_fmt(inp.get('ends'))} ends and {_fmt(inp.get('picks'))} picks per inch" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The warp threads are {_fmt(inp.get('ends'))} times {_fmt(inp.get('width'))}, which is {_fmt(res['warp_threads'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The warp threads are {_fmt(inp.get('ends'))} times {_fmt(inp.get('width'))}, which is {_fmt(res['warp_threads'])}." , f"The weft threads are {_fmt(inp.get('picks'))} times {_fmt(inp.get('length'))} times thirty-six, which is {_fmt(res['weft_threads'])}." , f"The total threads are {_fmt(res['warp_threads'])} plus {_fmt(res['weft_threads'])}, which is {_fmt(res['total_threads'])}." ]
def alt_line(inp, res):
    return f"Check the total threads the other way: the warp threads plus the weft threads are {_fmt(_r5(res['warp_threads'] + res['weft_threads']))}, which is the total threads." 
def alt_agrees(inp, res):
    return abs(res["total_threads"] - (res["warp_threads"] + res["weft_threads"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"warp threads {_fmt(res['warp_threads'])}", f"weft threads {_fmt(res['weft_threads'])}", f"total threads {_fmt(res['total_threads'])}", f"area in square yards {_fmt(res['area_sqyd'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"ends": rng.randrange(10, 201), "picks": rng.randrange(10, 201), "width": rng.randrange(1000, 12001) / 100, "length": rng.randrange(100, 50001) / 100}
        res = calc_compute(inp)
        if res["total_threads"] > 100000:
            over += 1
    return f'100 seeded textile engineering calculators: {over} over one hundred thousand threads and {100 - over} at or under one hundred thousand threads.'

inputs = {'ends': 60, 'picks': 50, 'width': 60, 'length': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

