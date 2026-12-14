"""Demo program for the Calculator Builder Database (calculator-builder-signature).
Run: python3 demo-calculator-builder-signature.py
The calculator computes from the numbers given.
"""
# calculator-builder-signature record 1: What A Calculator Builder Is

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
    designs = inp.get("designs")
    modules = inp.get("modules")
    days = inp.get("days")
    builders = inp.get("builders")
    if not _is_whole(inp.get("designs")) or inp.get("designs") < 1 or inp.get("designs") > 200:
        return {"error": "The design count must be a whole number from one to two hundred."}
    if not _is_whole(inp.get("modules")) or inp.get("modules") < 1 or inp.get("modules") > 100:
        return {"error": "The module count must be a whole number from one to one hundred."}
    if not _is_whole(inp.get("days")) or inp.get("days") < 1 or inp.get("days") > 365:
        return {"error": "The day count must be a whole number from one to three hundred and sixty-five."}
    if not _is_whole(inp.get("builders")) or inp.get("builders") < 1 or inp.get("builders") > 50:
        return {"error": "The builder count must be a whole number from one to fifty."}
    total = _r5(designs * modules)
    per_c = _r5(total / days)
    per_d = _r5(total / builders)
    combined = _r5(days * builders)
    return {"designs": designs, "modules": modules, "days": days, "builders": builders, "total": total, "per_c": per_c, "per_d": per_d, "combined": combined}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('designs'))}, {_fmt(inp.get('modules'))}, {_fmt(inp.get('days'))}, and {_fmt(inp.get('builders'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The assembled calculators per day is {_fmt(res['per_c'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('designs'))} times {_fmt(inp.get('modules'))}, which is {_fmt(res['total'])}." , f"The assembled calculators per day is the total over {_fmt(inp.get('days'))}, which is {_fmt(res['per_c'])}." , f"The assembled calculators per builder is the total over {_fmt(inp.get('builders'))}, which is {_fmt(res['per_d'])}." ]
def alt_line(inp, res):
    return f"Check the assembled calculators per day the other way: the total over {_fmt(inp.get('days'))} is {_fmt(_r5(res['total'] / inp.get('days')))}, which is the assembled calculators per day." 
def alt_agrees(inp, res):
    return abs(res["per_c"] - res["total"] / res["days"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"assembled calculators {_fmt(res['total'])}", f"assembled calculators per day {_fmt(res['per_c'])}", f"assembled calculators per builder {_fmt(res['per_d'])}", f"builder days {_fmt(res['combined'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"designs": rng.randrange(1, 201), "modules": rng.randrange(1, 101), "days": rng.randrange(1, 366), "builders": rng.randrange(1, 51)}
        res = calc_compute(inp)
        if res["total"] > 1000:
            over += 1
    return f'100 seeded calculator builders: {over} over one thousand in total and {100 - over} at or under one thousand in total.'

inputs = {'designs': 10, 'modules': 4, 'days': 8, 'builders': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

