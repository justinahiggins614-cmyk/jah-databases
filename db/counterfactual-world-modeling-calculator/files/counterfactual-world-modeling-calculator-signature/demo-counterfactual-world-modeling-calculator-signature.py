"""Demo program for the Counterfactual World Modeling Calculator Database (counterfactual-world-modeling-calculator-signature).
Run: python3 demo-counterfactual-world-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# counterfactual-world-modeling-calculator-signature record 1: What A Counterfactual World Modeling Calculator Is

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
    worlds = inp.get("worlds")
    changes = inp.get("changes")
    effects = inp.get("effects")
    timelines = inp.get("timelines")
    if not _is_whole(worlds) or worlds < 2 or worlds > 1000:
        return {"error": "The world count must be a whole number from two to one thousand."}
    if not _is_whole(changes) or changes < 2 or changes > 100000:
        return {"error": "The change count must be a whole number from two to one hundred thousand."}
    if not _is_whole(effects) or effects < 2 or effects > 100000:
        return {"error": "The effect count must be a whole number from two to one hundred thousand."}
    if not _is_whole(timelines) or timelines < 2 or timelines > 100:
        return {"error": "The timeline count must be a whole number from two to one hundred."}
    changes_per_world = _r5(inp.get("changes") / inp.get("worlds") if inp.get("worlds") > 0 else 0)
    effects_per_change = _r5(inp.get("effects") / inp.get("changes") if inp.get("changes") > 0 else 0)
    timelines_per_world = _r5(inp.get("timelines") / inp.get("worlds") if inp.get("worlds") > 0 else 0)
    total_events = _r5(inp.get("changes") + inp.get("effects"))
    return {"worlds": worlds, "changes": changes, "effects": effects, "timelines": timelines, "changes_per_world": changes_per_world, "effects_per_change": effects_per_change, "timelines_per_world": timelines_per_world, "total_events": total_events}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('worlds'))}, {_fmt(inp.get('changes'))}, {_fmt(inp.get('effects'))}, and {_fmt(inp.get('timelines'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The changes per world is {_fmt(res['changes_per_world'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The changes per world are the changes over the worlds, which is {_fmt(res['changes_per_world'])}." , f"The effects per change are the effects over the changes, which is {_fmt(res['effects_per_change'])}." , f"The timelines per world are the timelines over the worlds, which is {_fmt(res['timelines_per_world'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the changes per world times the worlds gives {_fmt(_r5(res['changes_per_world'] * (inp.get('worlds'))))} which is the change count." 
def alt_agrees(inp, res):
    return abs(_r5(res['changes_per_world'] * (inp.get('worlds'))) - (inp.get('changes'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"changes per world {_fmt(res['changes_per_world'])}", f"effects per change {_fmt(res['effects_per_change'])}", f"timelines per world {_fmt(res['timelines_per_world'])}", f"total events {_fmt(res['total_events'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'worlds': rng.randrange(2, 1001), 'changes': rng.randrange(2, 100001), 'effects': rng.randrange(2, 100001), 'timelines': rng.randrange(2, 101)}
        res = calc_compute(vs)
        if "error" not in res and res["changes_per_world"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a changes per world above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'worlds': 10, 'changes': 200, 'effects': 1000, 'timelines': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

