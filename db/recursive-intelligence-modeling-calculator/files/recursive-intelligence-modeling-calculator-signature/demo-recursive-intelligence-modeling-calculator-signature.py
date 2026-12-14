"""Demo program for the Recursive Intelligence Modeling Calculator Database (recursive-intelligence-modeling-calculator-signature).
Run: python3 demo-recursive-intelligence-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# recursive-intelligence-modeling-calculator-signature record 1: What A Recursive Intelligence Modeling Calculator Is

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
    minds = inp.get("minds")
    levels = inp.get("levels")
    models = inp.get("models")
    loops = inp.get("loops")
    if not _is_whole(minds) or minds < 2 or minds > 100:
        return {"error": "The mind count must be a whole number from two to one hundred."}
    if not _is_whole(levels) or levels < 2 or levels > 1000:
        return {"error": "The level count must be a whole number from two to one thousand."}
    if not _is_whole(models) or models < 0 or models > 100000:
        return {"error": "The model count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(loops) or loops < 0 or loops > 10000:
        return {"error": "The loop count must be a whole number from zero to ten thousand."}
    levels_per_mind = _r5(inp.get("levels") / inp.get("minds") if inp.get("minds") > 0 else 0)
    models_per_level = _r5(inp.get("models") / inp.get("levels") if inp.get("levels") > 0 else 0)
    loops_per_model = _r5(inp.get("loops") / inp.get("models") if inp.get("models") > 0 else 0)
    total_units = _r5(inp.get("minds") + inp.get("levels"))
    return {"minds": minds, "levels": levels, "models": models, "loops": loops, "levels_per_mind": levels_per_mind, "models_per_level": models_per_level, "loops_per_model": loops_per_model, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('minds'))}, {_fmt(inp.get('levels'))}, {_fmt(inp.get('models'))}, and {_fmt(inp.get('loops'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The levels per mind is {_fmt(res['levels_per_mind'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The levels per mind are the levels over the minds, which is {_fmt(res['levels_per_mind'])}." , f"The models per level are the models over the levels, which is {_fmt(res['models_per_level'])}." , f"The loops per model are the loops over the models, which is {_fmt(res['loops_per_model'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the levels per mind times the minds gives {_fmt(_r5(res['levels_per_mind'] * (inp.get('minds'))))} which is the level count." 
def alt_agrees(inp, res):
    return abs(_r5(res['levels_per_mind'] * (inp.get('minds'))) - (inp.get('levels'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"levels per mind {_fmt(res['levels_per_mind'])}", f"models per level {_fmt(res['models_per_level'])}", f"loops per model {_fmt(res['loops_per_model'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'minds': rng.randrange(2, 101), 'levels': rng.randrange(2, 1001), 'models': rng.randrange(0, 100001), 'loops': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["levels_per_mind"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a levels per mind above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'minds': 10, 'levels': 100, 'models': 10000, 'loops': 5000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

