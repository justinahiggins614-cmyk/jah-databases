"""Demo program for the Forestry Yield Calculator Database (forestry-yield-calculator-signature).
Run: python3 demo-forestry-yield-calculator-signature.py
The calculator computes from the numbers given.
"""
# forestry-yield-calculator-signature record 1: What A Forestry Yield Calculator Is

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
    area = inp.get("area_ha")
    vol = inp.get("volume_per_ha")
    rot = inp.get("rotation_years")
    price = inp.get("price_per_m3")
    if not _is_num(area) or area < 1 or area > 1000000:
        return {"error": "The area must be a number from one to one million."}
    if not _is_num(vol) or vol < 1 or vol > 10000:
        return {"error": "The volume per hectare must be a number from one to ten thousand."}
    if not _is_whole(rot) or rot < 1 or rot > 200:
        return {"error": "The rotation must be a whole number from one to two hundred."}
    if not _is_num(price) or price < 1 or price > 10000:
        return {"error": "The price per cubic metre must be a number from one to ten thousand."}
    total = _r5(area * vol)
    mai = _r5(total / rot)
    annual_rev = _r5(mai * price)
    total_rev = _r5(total * price)
    return {"area_ha": area, "volume_per_ha": vol, "rotation_years": int(rot),
            "price_per_m3": price, "total_volume_m3": total,
            "mai_m3_per_year": mai, "annual_revenue": annual_rev,
            "total_revenue": total_rev}
def _inputs_phrase(inp):
    return f"a forest of {_fmt(inp.get('area_ha'))} hectares holding {_fmt(inp.get('volume_per_ha'))} cubic metres per hectare over {_fmt(inp.get('rotation_years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total volume is {_fmt(inp.get('area_ha'))} times {_fmt(inp.get('volume_per_ha'))}, which is {_fmt(res['total_volume_m3'])} cubic metres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total volume is {_fmt(inp.get('area_ha'))} times {_fmt(inp.get('volume_per_ha'))}, which is {_fmt(res['total_volume_m3'])} cubic metres." , f"The mean annual increment is {_fmt(res['total_volume_m3'])} over {_fmt(inp.get('rotation_years'))}, which is {_fmt(res['mai_m3_per_year'])} cubic metres a year." , f"The total revenue is {_fmt(res['total_volume_m3'])} times {_fmt(inp.get('price_per_m3'))}, which is {_fmt(res['total_revenue'])}." ]
def alt_line(inp, res):
    return f"Check the mean annual increment the other way: the increment times the rotation is {_fmt(_r5(res['mai_m3_per_year'] * res['rotation_years']))}, which is the total volume." 
def alt_agrees(inp, res):
    return abs(res["mai_m3_per_year"] * res["rotation_years"] - res["total_volume_m3"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total volume {_fmt(res['total_volume_m3'])}", f"mean annual increment {_fmt(res['mai_m3_per_year'])}", f"annual revenue {_fmt(res['annual_revenue'])}", f"total revenue {_fmt(res['total_revenue'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 1000001)
        if a > 100:
            over += 1
    return f'100 seeded forests: {over} over one hundred hectares and {100 - over} at or under it.'

inputs = {'area_ha': 100, 'volume_per_ha': 300, 'rotation_years': 40, 'price_per_m3': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

