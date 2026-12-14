"""Demo program for the Crop Water Stress Calculator Database (crop-water-stress-calculator-signature).
Run: python3 demo-crop-water-stress-calculator-signature.py
The calculator computes from the numbers given.
"""
# crop-water-stress-calculator-signature record 1: What A Crop Water Stress Calculator Is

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
    sm = inp.get("soil_moisture_pct")
    fc = inp.get("field_capacity_pct")
    wp = inp.get("wilting_point_pct")
    if not _is_num(sm) or sm < 0 or sm > 100:
        return {"error": "The soil moisture must be a number from zero to one hundred."}
    if not _is_num(fc) or fc < 10 or fc > 100:
        return {"error": "The field capacity must be a number from ten to one hundred."}
    if not _is_num(wp) or wp < 0 or wp > 50:
        return {"error": "The wilting point must be a number from zero to fifty."}
    if fc <= wp:
        return {"error": "The field capacity must be greater than the wilting point."}
    avail = _r5(fc - wp)
    stress = _r5(max(0.0, min(1.0, (fc - sm) / avail)))
    pct = _r5(stress * 100)
    deficit = _r5(max(0.0, fc - sm) / 100 * 400)
    return {"soil_moisture_pct": sm, "field_capacity_pct": fc, "wilting_point_pct": wp,
            "available_water_pct": avail, "stress_index": stress,
            "stress_pct": pct, "deficit_mm": deficit}
def _inputs_phrase(inp):
    return f"soil at {_fmt(inp.get('soil_moisture_pct'))} percent with a field capacity of {_fmt(inp.get('field_capacity_pct'))} and a wilting point of {_fmt(inp.get('wilting_point_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The stress is the field capacity minus the soil moisture over the available water, which is {_fmt(res['stress_index'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The available water is {_fmt(inp.get('field_capacity_pct'))} minus {_fmt(inp.get('wilting_point_pct'))}, which is {_fmt(res['available_water_pct'])}." , f"The stress is {_fmt(inp.get('field_capacity_pct'))} minus {_fmt(inp.get('soil_moisture_pct'))} over {_fmt(res['available_water_pct'])}, which is {_fmt(res['stress_index'])}." , f"The deficit is {_fmt(inp.get('field_capacity_pct'))} minus {_fmt(inp.get('soil_moisture_pct'))} over one hundred times four hundred, which is {_fmt(res['deficit_mm'])}." ]
def alt_line(inp, res):
    return f"Check the stress the other way: the stress times one hundred is {_fmt(_r5(res['stress_index'] * 100))}, which is the stress percent." 
def alt_agrees(inp, res):
    return abs(res["stress_pct"] - res["stress_index"] * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"available water {_fmt(res['available_water_pct'])}", f"stress index {_fmt(res['stress_index'])}", f"stress percent {_fmt(res['stress_pct'])}", f"deficit {_fmt(res['deficit_mm'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sm = rng.randrange(0, 1001) / 10
        fc = rng.randrange(310, 1001) / 10
        wp = rng.randrange(0, 300) / 10
        if (fc - sm) / (fc - wp) > 0.5:
            over += 1
    return f'100 seeded fields: {over} with a stress over one half and {100 - over} at or under it.'

inputs = {'soil_moisture_pct': 30, 'field_capacity_pct': 40, 'wilting_point_pct': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

