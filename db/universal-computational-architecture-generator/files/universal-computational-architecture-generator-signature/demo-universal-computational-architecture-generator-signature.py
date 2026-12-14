"""Demo program for the Universal Computational Architecture Generator Database (universal-computational-architecture-generator-signature).
Run: python3 demo-universal-computational-architecture-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-computational-architecture-generator-signature record 1: What An Universal Computational Architecture Generator Is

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
    cores = inp.get("cores")
    units = inp.get("units")
    buses = inp.get("buses")
    caches = inp.get("caches")
    if not _is_whole(cores) or cores < 2 or cores > 1000:
        return {"error": "The core count must be a whole number from two to one thousand."}
    if not _is_whole(units) or units < 2 or units > 100000:
        return {"error": "The unit count must be a whole number from two to one hundred thousand."}
    if not _is_whole(buses) or buses < 2 or buses > 1000:
        return {"error": "The bus count must be a whole number from two to one thousand."}
    if not _is_whole(caches) or caches < 2 or caches > 10000:
        return {"error": "The cache count must be a whole number from two to ten thousand."}
    units_per_core = _r5(inp.get("units") / inp.get("cores") if inp.get("cores") > 0 else 0)
    caches_per_core = _r5(inp.get("caches") / inp.get("cores") if inp.get("cores") > 0 else 0)
    buses_per_core = _r5(inp.get("buses") / inp.get("cores") if inp.get("cores") > 0 else 0)
    total_components = _r5(inp.get("units") + inp.get("caches"))
    return {"cores": cores, "units": units, "buses": buses, "caches": caches, "units_per_core": units_per_core, "caches_per_core": caches_per_core, "buses_per_core": buses_per_core, "total_components": total_components}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('cores'))}, {_fmt(inp.get('units'))}, {_fmt(inp.get('buses'))}, and {_fmt(inp.get('caches'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The units per core is {_fmt(res['units_per_core'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The units per core are the units over the cores, which is {_fmt(res['units_per_core'])}." , f"The caches per core are the caches over the cores, which is {_fmt(res['caches_per_core'])}." , f"The buses per core are the buses over the cores, which is {_fmt(res['buses_per_core'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the units per core times the cores gives {_fmt(_r5(res['units_per_core'] * (inp.get('cores'))))} which is the unit count." 
def alt_agrees(inp, res):
    return abs(_r5(res['units_per_core'] * (inp.get('cores'))) - (inp.get('units'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"units per core {_fmt(res['units_per_core'])}", f"caches per core {_fmt(res['caches_per_core'])}", f"buses per core {_fmt(res['buses_per_core'])}", f"total components {_fmt(res['total_components'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'cores': rng.randrange(2, 1001), 'units': rng.randrange(2, 100001), 'buses': rng.randrange(2, 1001), 'caches': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["units_per_core"] > 8.0:
            over += 1
    return f'100 seeded sets: {over} have a units per core above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'cores': 16, 'units': 128, 'buses': 8, 'caches': 32}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

