"""Demo program for the Mineral Resource Estimation Calculator Database (mineral-resource-estimation-calculator-signature).
Run: python3 demo-mineral-resource-estimation-calculator-signature.py
The calculator computes from the numbers given.
"""
# mineral-resource-estimation-calculator-signature record 1: What A Mineral Resource Estimation Calculator Is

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
    area_m2 = inp.get("area_m2")
    thickness_m = inp.get("thickness_m")
    density = inp.get("density")
    grade_pct = inp.get("grade_pct")
    if not _is_num(area_m2) or area_m2 <= 0 or area_m2 > 10000000:
        return {"error": "The area must be a number greater than zero and no more than ten million."}
    if not _is_num(thickness_m) or thickness_m <= 0 or thickness_m > 500:
        return {"error": "The thickness must be a number greater than zero and no more than five hundred."}
    if not _is_num(density) or density <= 0 or density > 5:
        return {"error": "The density must be a number greater than zero and no more than five."}
    if not _is_num(grade_pct) or grade_pct <= 0 or grade_pct > 50:
        return {"error": "The grade must be a number greater than zero and no more than fifty."}
    volume_m3 = _r5(area_m2 * thickness_m)
    tonnage_t = _r5(volume_m3 * density)
    metal_t = _r5(tonnage_t * grade_pct / 100)
    waste_t = _r5(tonnage_t - metal_t)
    return {"area_m2": area_m2, "thickness_m": thickness_m, "density": density, "grade_pct": grade_pct, "volume_m3": volume_m3, "tonnage_t": tonnage_t, "metal_t": metal_t, "waste_t": waste_t}
def _inputs_phrase(inp):
    return f"a mineral resource estimation with {_fmt(inp.get('area_m2'))} square metres, {_fmt(inp.get('thickness_m'))} metres, {_fmt(inp.get('density'))} tonnes per cubic metre and {_fmt(inp.get('grade_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The volume is the area times the thickness, which is {_fmt(res['volume_m3'])}" 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The volume is the area times the thickness, which is {_fmt(res['volume_m3'])}" , f"The tonnage is the volume times the density, which is {_fmt(res['tonnage_t'])}" , f"The metal is the tonnage times the grade over a hundred, which is {_fmt(res['metal_t'])}" ]
def alt_line(inp, res):
    return f"Check the metal the other way: the tonnage times the grade over a hundred is {_fmt(_r5(res['tonnage_t'] * res['grade_pct'] / 100))}, which is the metal." 
def alt_agrees(inp, res):
    return abs(res["metal_t"] - res["tonnage_t"] * res["grade_pct"] / 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"volume {_fmt(res['volume_m3'])}", f"tonnage {_fmt(res['tonnage_t'])}", f"metal {_fmt(res['metal_t'])}", f"waste {_fmt(res['waste_t'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {}
        d['area_m2'] = rng.randrange(int(100 * 100), int(10000000 * 100) + 1) / 100.0
        d['thickness_m'] = rng.randrange(int(0.1 * 100), int(500 * 100) + 1) / 100.0
        d['density'] = rng.randrange(int(1 * 100), int(5 * 100) + 1) / 100.0
        d['grade_pct'] = rng.randrange(int(0.01 * 100), int(50 * 100) + 1) / 100.0
        r = calc_compute(d)
        if 'error' in r:
            continue
        if r['volume_m3'] > 1000000.0:
            over += 1
    return f'100 seeded mineral resource estimation: {over} with volume over {_fmt(1000000.0)} and {100 - over} at or under it.'

inputs = {'area_m2': 100000, 'thickness_m': 10, 'density': 2, 'grade_pct': 1.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

