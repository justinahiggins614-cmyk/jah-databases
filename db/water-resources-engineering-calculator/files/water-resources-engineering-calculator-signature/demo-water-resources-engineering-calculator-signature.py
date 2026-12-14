"""Demo program for the Water Resources Engineering Calculator Database (water-resources-engineering-calculator-signature).
Run: python3 demo-water-resources-engineering-calculator-signature.py
The calculator computes from the numbers given.
"""
# water-resources-engineering-calculator-signature record 1: What A Water Resources Engineering Calculator Is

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
    area = inp.get("area")
    rain = inp.get("rainfall")
    coeff = inp.get("runoff_coeff")
    if not _is_num(area) or area < 1 or area > 10000:
        return {"error": "The area must be a number from one to ten thousand."}
    if not _is_num(rain) or rain < 100 or rain > 3000:
        return {"error": "The rainfall must be a number from one hundred to three thousand."}
    if not _is_num(coeff) or coeff < 0.05 or coeff > 0.95:
        return {"error": "The runoff coefficient must be a number from five hundredths to ninety-five hundredths."}
    vol = _r5(area * rain * coeff / 1000)
    depth = _r5(rain * coeff)
    infil = _r5(rain * (1 - coeff))
    storage = _r5(area * rain * (1 - coeff) / 1000)
    return {"area": area, "rainfall": rain, "runoff_coeff": coeff,
            "runoff_volume": vol, "runoff_depth": depth,
            "infiltration": infil, "storage_volume": storage}
def _inputs_phrase(inp):
    return f"a catchment of {_fmt(inp.get('area'))} square kilometres with {_fmt(inp.get('rainfall'))} millimetres of rain and a runoff coefficient of {_fmt(inp.get('runoff_coeff'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The runoff volume is {_fmt(inp.get('area'))} times {_fmt(inp.get('rainfall'))} times {_fmt(inp.get('runoff_coeff'))} over one thousand, which is {_fmt(res['runoff_volume'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The runoff volume is {_fmt(inp.get('area'))} times {_fmt(inp.get('rainfall'))} times {_fmt(inp.get('runoff_coeff'))} over one thousand, which is {_fmt(res['runoff_volume'])}." , f"The runoff depth is {_fmt(inp.get('rainfall'))} times {_fmt(inp.get('runoff_coeff'))}, which is {_fmt(res['runoff_depth'])}." , f"The infiltration is {_fmt(inp.get('rainfall'))} times one minus {_fmt(inp.get('runoff_coeff'))}, which is {_fmt(res['infiltration'])}." ]
def alt_line(inp, res):
    return f"Check the runoff volume the other way: the runoff plus the storage is {_fmt(_r5(res['runoff_volume'] + res['storage_volume']))}, which is close to the area times the rainfall over one thousand." 
def alt_agrees(inp, res):
    return abs(res["runoff_volume"] + res["storage_volume"] - res["area"] * res["rainfall"] / 1000) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"runoff volume {_fmt(res['runoff_volume'])}", f"runoff depth {_fmt(res['runoff_depth'])}", f"infiltration {_fmt(res['infiltration'])}", f"storage volume {_fmt(res['storage_volume'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"area": rng.randrange(100, 1000001) / 100, "rainfall": rng.randrange(10000, 300001) / 100, "runoff_coeff": rng.randrange(5, 96) / 100}
        res = calc_compute(inp)
        if res["runoff_volume"] > 1000:
            over += 1
    return f'100 seeded water resources engineering calculators: {over} over one thousand million cubic metres of runoff and {100 - over} at or under one thousand million cubic metres of runoff.'

inputs = {'area': 500, 'rainfall': 1200, 'runoff_coeff': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

