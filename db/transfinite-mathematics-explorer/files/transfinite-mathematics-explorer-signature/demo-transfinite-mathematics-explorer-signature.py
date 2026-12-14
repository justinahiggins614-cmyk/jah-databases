"""Demo program for the Transfinite Mathematics Explorer Database (transfinite-mathematics-explorer-signature).
Run: python3 demo-transfinite-mathematics-explorer-signature.py
The calculator computes from the numbers given.
"""
# transfinite-mathematics-explorer-signature record 1: What A Transfinite Mathematics Explorer Is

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
    ordinals = inp.get("ordinals")
    cardinals = inp.get("cardinals")
    levels = inp.get("levels")
    steps = inp.get("steps")
    if not _is_whole(ordinals) or ordinals < 1 or ordinals > 1000:
        return {"error": "The ordinal count must be a whole number from one to one thousand."}
    if not _is_whole(cardinals) or cardinals < 1 or cardinals > 1000:
        return {"error": "The cardinal count must be a whole number from one to one thousand."}
    if not _is_whole(levels) or levels < 1 or levels > 100:
        return {"error": "The level count must be a whole number from one to one hundred."}
    if not _is_whole(steps) or steps < 1 or steps > 10000:
        return {"error": "The step count must be a whole number from one to ten thousand."}
    ordinals_per_level = _r5(inp.get("ordinals") / inp.get("levels") if inp.get("levels") > 0 else 0)
    cardinals_per_level = _r5(inp.get("cardinals") / inp.get("levels") if inp.get("levels") > 0 else 0)
    total_objects = _r5(inp.get("ordinals") + inp.get("cardinals"))
    steps_per_level = _r5(inp.get("steps") / inp.get("levels") if inp.get("levels") > 0 else 0)
    return {"ordinals": ordinals, "cardinals": cardinals, "levels": levels, "steps": steps, "ordinals_per_level": ordinals_per_level, "cardinals_per_level": cardinals_per_level, "total_objects": total_objects, "steps_per_level": steps_per_level}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('ordinals'))}, {_fmt(inp.get('cardinals'))}, {_fmt(inp.get('levels'))}, and {_fmt(inp.get('steps'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The ordinals per level is {_fmt(res['ordinals_per_level'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The ordinals per level are the ordinals over the levels, which is {_fmt(res['ordinals_per_level'])}." , f"The cardinals per level are the cardinals over the levels, which is {_fmt(res['cardinals_per_level'])}." , f"The total objects are the ordinals plus the cardinals, which is {_fmt(res['total_objects'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the ordinals per level times the levels gives {_fmt(_r5(res['ordinals_per_level'] * (inp.get('levels'))))} which is the ordinal count." 
def alt_agrees(inp, res):
    return abs(_r5(res['ordinals_per_level'] * (inp.get('levels'))) - (inp.get('ordinals'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"ordinals per level {_fmt(res['ordinals_per_level'])}", f"cardinals per level {_fmt(res['cardinals_per_level'])}", f"total objects {_fmt(res['total_objects'])}", f"steps per level {_fmt(res['steps_per_level'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'ordinals': rng.randrange(1, 1001), 'cardinals': rng.randrange(1, 1001), 'levels': rng.randrange(1, 101), 'steps': rng.randrange(1, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["ordinals_per_level"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a ordinals per level above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'ordinals': 100, 'cardinals': 50, 'levels': 10, 'steps': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

