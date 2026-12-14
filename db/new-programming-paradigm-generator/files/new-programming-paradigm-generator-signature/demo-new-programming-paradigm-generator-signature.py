"""Demo program for the New Programming Paradigm Generator Database (new-programming-paradigm-generator-signature).
Run: python3 demo-new-programming-paradigm-generator-signature.py
The calculator computes from the numbers given.
"""
# new-programming-paradigm-generator-signature record 1: What A New Programming Paradigm Generator Is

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
    paradigms = inp.get("paradigms")
    constructs = inp.get("constructs")
    programs = inp.get("programs")
    features = inp.get("features")
    if not _is_whole(paradigms) or paradigms < 2 or paradigms > 100:
        return {"error": "The paradigm count must be a whole number from two to one hundred."}
    if not _is_whole(constructs) or constructs < 2 or constructs > 10000:
        return {"error": "The construct count must be a whole number from two to ten thousand."}
    if not _is_whole(programs) or programs < 2 or programs > 100000:
        return {"error": "The program count must be a whole number from two to one hundred thousand."}
    if not _is_whole(features) or features < 2 or features > 10000:
        return {"error": "The feature count must be a whole number from two to ten thousand."}
    constructs_per_paradigm = _r5(inp.get("constructs") / inp.get("paradigms") if inp.get("paradigms") > 0 else 0)
    programs_per_paradigm = _r5(inp.get("programs") / inp.get("paradigms") if inp.get("paradigms") > 0 else 0)
    features_per_program = _r5(inp.get("features") / inp.get("programs") if inp.get("programs") > 0 else 0)
    total_forms = _r5(inp.get("constructs") + inp.get("programs"))
    return {"paradigms": paradigms, "constructs": constructs, "programs": programs, "features": features, "constructs_per_paradigm": constructs_per_paradigm, "programs_per_paradigm": programs_per_paradigm, "features_per_program": features_per_program, "total_forms": total_forms}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('paradigms'))}, {_fmt(inp.get('constructs'))}, {_fmt(inp.get('programs'))}, and {_fmt(inp.get('features'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The constructs per paradigm is {_fmt(res['constructs_per_paradigm'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The constructs per paradigm are the constructs over the paradigms, which is {_fmt(res['constructs_per_paradigm'])}." , f"The programs per paradigm are the programs over the paradigms, which is {_fmt(res['programs_per_paradigm'])}." , f"The features per program are the features over the programs, which is {_fmt(res['features_per_program'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the constructs per paradigm times the paradigms gives {_fmt(_r5(res['constructs_per_paradigm'] * (inp.get('paradigms'))))} which is the construct count." 
def alt_agrees(inp, res):
    return abs(_r5(res['constructs_per_paradigm'] * (inp.get('paradigms'))) - (inp.get('constructs'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"constructs per paradigm {_fmt(res['constructs_per_paradigm'])}", f"programs per paradigm {_fmt(res['programs_per_paradigm'])}", f"features per program {_fmt(res['features_per_program'])}", f"total forms {_fmt(res['total_forms'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'paradigms': rng.randrange(2, 101), 'constructs': rng.randrange(2, 10001), 'programs': rng.randrange(2, 100001), 'features': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["constructs_per_paradigm"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a constructs per paradigm above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'paradigms': 4, 'constructs': 80, 'programs': 200, 'features': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

