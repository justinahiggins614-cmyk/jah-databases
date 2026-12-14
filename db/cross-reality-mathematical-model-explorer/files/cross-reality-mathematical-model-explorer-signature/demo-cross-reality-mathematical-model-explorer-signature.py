"""Demo program for the Cross-Reality Mathematical Model Explorer Database (cross-reality-mathematical-model-explorer-signature).
Run: python3 demo-cross-reality-mathematical-model-explorer-signature.py
The calculator computes from the numbers given.
"""
# cross-reality-mathematical-model-explorer-signature record 1: What A Cross-Reality Mathematical Model Explorer Is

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
    mod = inp.get("models")
    rea = inp.get("realities")
    var = inp.get("variables")
    if not _is_whole(mod) or mod < 5 or mod > 100:
        return {"error": "The models must be a whole number from five to one hundred."}
    if not _is_whole(rea) or rea < 2 or rea > 10:
        return {"error": "The realities must be a whole number from two to ten."}
    if not _is_whole(var) or var < 10 or var > 200:
        return {"error": "The variables must be a whole number from ten to two hundred."}
    per_reality = _r5(mod / rea)
    per_model = _r5(var / mod)
    total = mod * rea
    combos = mod * var
    return {"models": mod, "realities": rea, "variables": var,
            "models_per_reality": per_reality, "variables_per_model": per_model,
            "total_configurations": total, "combinations": combos}
def _inputs_phrase(inp):
    return f"an exploration of {_fmt(inp.get('models'))} models across {_fmt(inp.get('realities'))} realities with {_fmt(inp.get('variables'))} variables" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The models per reality are {_fmt(inp.get('models'))} over {_fmt(inp.get('realities'))}, which is {_fmt(res['models_per_reality'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The models per reality are {_fmt(inp.get('models'))} over {_fmt(inp.get('realities'))}, which is {_fmt(res['models_per_reality'])}." , f"The variables per model are {_fmt(inp.get('variables'))} over {_fmt(inp.get('models'))}, which is {_fmt(res['variables_per_model'])}." , f"The total configurations are {_fmt(inp.get('models'))} times {_fmt(inp.get('realities'))}, which is {_fmt(res['total_configurations'])}." ]
def alt_line(inp, res):
    return f"Check the variables the other way: the variables per model times the models are {_fmt(_r5(res['variables_per_model'] * res['models']))}, which is the variables." 
def alt_agrees(inp, res):
    return abs(res["variables"] - res["variables_per_model"] * res["models"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"models per reality {_fmt(res['models_per_reality'])}", f"variables per model {_fmt(res['variables_per_model'])}", f"total configurations {_fmt(res['total_configurations'])}", f"combinations {_fmt(res['combinations'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"models": rng.randrange(5, 101), "realities": rng.randrange(2, 11), "variables": rng.randrange(10, 201)}
        res = calc_compute(inp)
        if res["combinations"] > 1000:
            over += 1
    return f'100 seeded cross-reality mathematical model explorers: {over} over one thousand combinations in total and {100 - over} at or under one thousand combinations in total.'

inputs = {'models': 20, 'realities': 4, 'variables': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

