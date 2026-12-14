"""Demo program for the Space Habitat Ecosystem Calculator Database (space-habitat-ecosystem-calculator-signature).
Run: python3 demo-space-habitat-ecosystem-calculator-signature.py
The calculator computes from the numbers given.
"""
# space-habitat-ecosystem-calculator-signature record 1: What A Space Habitat Ecosystem Calculator Is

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
    residents = inp.get("residents")
    farms = inp.get("farms")
    air = inp.get("air")
    if not _is_whole(habitats) or habitats < 2 or habitats > 1000:
        return {"error": "The habitat count must be a whole number from two to one thousand."}
    if not _is_whole(residents) or residents < 2 or residents > 100000:
        return {"error": "The resident count must be a whole number from two to one hundred thousand."}
    if not _is_whole(farms) or farms < 2 or farms > 1000:
        return {"error": "The farm count must be a whole number from two to one thousand."}
    if not _is_whole(air) or air < 2 or air > 1000000:
        return {"error": "The air count must be a whole number from two to one million."}
    residents_per_habitat = _r5(inp.get("residents") / inp.get("habitats") if inp.get("habitats") > 0 else 0)
    farms_per_habitat = _r5(inp.get("farms") / inp.get("habitats") if inp.get("habitats") > 0 else 0)
    air_per_resident = _r5(inp.get("air") / inp.get("residents") if inp.get("residents") > 0 else 0)
    total_life = _r5(inp.get("residents") + inp.get("farms"))
    return {"habitats": habitats, "residents": residents, "farms": farms, "air": air, "residents_per_habitat": residents_per_habitat, "farms_per_habitat": farms_per_habitat, "air_per_resident": air_per_resident, "total_life": total_life}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('habitats'))}, {_fmt(inp.get('residents'))}, {_fmt(inp.get('farms'))}, and {_fmt(inp.get('air'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The residents per habitat is {_fmt(res['residents_per_habitat'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The residents per habitat are the residents over the habitats, which is {_fmt(res['residents_per_habitat'])}." , f"The farms per habitat are the farms over the habitats, which is {_fmt(res['farms_per_habitat'])}." , f"The air per resident are the air over the residents, which is {_fmt(res['air_per_resident'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the residents per habitat times the habitats gives {_fmt(_r5(res['residents_per_habitat'] * (inp.get('habitats'))))} which is the resident count." 
def alt_agrees(inp, res):
    return abs(_r5(res['residents_per_habitat'] * (inp.get('habitats'))) - (inp.get('residents'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"residents per habitat {_fmt(res['residents_per_habitat'])}", f"farms per habitat {_fmt(res['farms_per_habitat'])}", f"air per resident {_fmt(res['air_per_resident'])}", f"total life {_fmt(res['total_life'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'habitats': rng.randrange(2, 1001), 'residents': rng.randrange(2, 100001), 'farms': rng.randrange(2, 1001), 'air': rng.randrange(2, 1000001)}
        res = calc_compute(vs)
        if "error" not in res and res["residents_per_habitat"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a residents per habitat above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'habitats': 10, 'residents': 1000, 'farms': 20, 'air': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

