"""Demo program for the Interplanetary Civilization Resource Calculator Database (interplanetary-civilization-resource-calculator-signature).
Run: python3 demo-interplanetary-civilization-resource-calculator-signature.py
The calculator computes from the numbers given.
"""
# interplanetary-civilization-resource-calculator-signature record 1: What An Interplanetary Civilization Resource Calculator Is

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
    colonies = inp.get("colonies")
    resources = inp.get("resources")
    settlers = inp.get("settlers")
    units = inp.get("units")
    if not _is_whole(colonies) or colonies < 2 or colonies > 1000:
        return {"error": "The colony count must be a whole number from two to one thousand."}
    if not _is_whole(resources) or resources < 2 or resources > 10000:
        return {"error": "The resource count must be a whole number from two to ten thousand."}
    if not _is_whole(settlers) or settlers < 2 or settlers > 1000000:
        return {"error": "The settler count must be a whole number from two to one million."}
    if not _is_whole(units) or units < 2 or units > 100000:
        return {"error": "The unit count must be a whole number from two to one hundred thousand."}
    settlers_per_colony = _r5(inp.get("settlers") / inp.get("colonies") if inp.get("colonies") > 0 else 0)
    resources_per_colony = _r5(inp.get("resources") / inp.get("colonies") if inp.get("colonies") > 0 else 0)
    units_per_settler = _r5(inp.get("units") / inp.get("settlers") if inp.get("settlers") > 0 else 0)
    total_people = _r5(inp.get("settlers") + inp.get("resources"))
    return {"colonies": colonies, "resources": resources, "settlers": settlers, "units": units, "settlers_per_colony": settlers_per_colony, "resources_per_colony": resources_per_colony, "units_per_settler": units_per_settler, "total_people": total_people}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('colonies'))}, {_fmt(inp.get('resources'))}, {_fmt(inp.get('settlers'))}, and {_fmt(inp.get('units'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The settlers per colony is {_fmt(res['settlers_per_colony'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The settlers per colony are the settlers over the colonies, which is {_fmt(res['settlers_per_colony'])}." , f"The resources per colony are the resources over the colonies, which is {_fmt(res['resources_per_colony'])}." , f"The units per settler are the units over the settlers, which is {_fmt(res['units_per_settler'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the settlers per colony times the colonies gives {_fmt(_r5(res['settlers_per_colony'] * (inp.get('colonies'))))} which is the settler count." 
def alt_agrees(inp, res):
    return abs(_r5(res['settlers_per_colony'] * (inp.get('colonies'))) - (inp.get('settlers'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"settlers per colony {_fmt(res['settlers_per_colony'])}", f"resources per colony {_fmt(res['resources_per_colony'])}", f"units per settler {_fmt(res['units_per_settler'])}", f"total people {_fmt(res['total_people'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'colonies': rng.randrange(2, 1001), 'resources': rng.randrange(2, 10001), 'settlers': rng.randrange(2, 1000001), 'units': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["settlers_per_colony"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a settlers per colony above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'colonies': 10, 'resources': 100, 'settlers': 1000, 'units': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

