"""Demo program for the Mars Settlement Systems Calculator Database (mars-settlement-systems-calculator-signature).
Run: python3 demo-mars-settlement-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# mars-settlement-systems-calculator-signature record 1: What A Mars Settlement Systems Calculator Is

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
    habitats = inp.get("habitats")
    settlers = inp.get("settlers")
    greenhouses = inp.get("greenhouses")
    water = inp.get("water")
    if not _is_whole(habitats) or habitats < 2 or habitats > 1000:
        return {"error": "The habitat count must be a whole number from two to one thousand."}
    if not _is_whole(settlers) or settlers < 2 or settlers > 100000:
        return {"error": "The settler count must be a whole number from two to one hundred thousand."}
    if not _is_whole(greenhouses) or greenhouses < 2 or greenhouses > 1000:
        return {"error": "The greenhouse count must be a whole number from two to one thousand."}
    if not _is_whole(water) or water < 2 or water > 1000000:
        return {"error": "The water count must be a whole number from two to one million."}
    settlers_per_habitat = _r5(inp.get("settlers") / inp.get("habitats") if inp.get("habitats") > 0 else 0)
    greenhouses_per_habitat = _r5(inp.get("greenhouses") / inp.get("habitats") if inp.get("habitats") > 0 else 0)
    water_per_settler = _r5(inp.get("water") / inp.get("settlers") if inp.get("settlers") > 0 else 0)
    total_support = _r5(inp.get("settlers") + inp.get("water"))
    return {"habitats": habitats, "settlers": settlers, "greenhouses": greenhouses, "water": water, "settlers_per_habitat": settlers_per_habitat, "greenhouses_per_habitat": greenhouses_per_habitat, "water_per_settler": water_per_settler, "total_support": total_support}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('habitats'))}, {_fmt(inp.get('settlers'))}, {_fmt(inp.get('greenhouses'))}, and {_fmt(inp.get('water'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The settlers per habitat is {_fmt(res['settlers_per_habitat'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The settlers per habitat are the settlers over the habitats, which is {_fmt(res['settlers_per_habitat'])}." , f"The greenhouses per habitat are the greenhouses over the habitats, which is {_fmt(res['greenhouses_per_habitat'])}." , f"The water per settler are the water over the settlers, which is {_fmt(res['water_per_settler'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the settlers per habitat times the habitats gives {_fmt(_r5(res['settlers_per_habitat'] * (inp.get('habitats'))))} which is the settler count." 
def alt_agrees(inp, res):
    return abs(_r5(res['settlers_per_habitat'] * (inp.get('habitats'))) - (inp.get('settlers'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"settlers per habitat {_fmt(res['settlers_per_habitat'])}", f"greenhouses per habitat {_fmt(res['greenhouses_per_habitat'])}", f"water per settler {_fmt(res['water_per_settler'])}", f"total support {_fmt(res['total_support'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'habitats': rng.randrange(2, 1001), 'settlers': rng.randrange(2, 100001), 'greenhouses': rng.randrange(2, 1001), 'water': rng.randrange(2, 1000001)}
        res = calc_compute(vs)
        if "error" not in res and res["settlers_per_habitat"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a settlers per habitat above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'habitats': 10, 'settlers': 1000, 'greenhouses': 20, 'water': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

