"""Demo program for the Factorial Experiment Calculator Database (factorial-experiment-calculator-signature).
Run: python3 demo-factorial-experiment-calculator-signature.py
The calculator computes from the numbers given.
"""
# factorial-experiment-calculator-signature record 1: What A Factorial Experiment Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    factors = inp.get("factors")
    levels = inp.get("levels")
    reps = inp.get("replicates")
    center = inp.get("center_points")
    if not _is_whole(factors) or factors < 1 or factors > 12:
        return {"error": "The factors must be a whole number from one to twelve."}
    if not _is_whole(levels) or levels < 2 or levels > 8:
        return {"error": "The levels must be a whole number from two to eight."}
    if not _is_whole(reps) or reps < 1 or reps > 100:
        return {"error": "The replicates must be a whole number from one to one hundred."}
    if not _is_whole(center) or center < 0 or center > 100:
        return {"error": "The center points must be a whole number from zero to one hundred."}
    fr = levels ** factors
    total = fr * reps + center
    rpf = _r5(total / factors)
    cs = _r5(center / total * 100)
    return {"factors": int(factors), "levels": int(levels),
            "replicates": int(reps), "center_points": int(center),
            "factorial_runs": _r5(fr), "total_runs": _r5(total),
            "runs_per_factor": rpf, "center_share_pct": cs}
def _inputs_phrase(inp):
    return f"a factorial experiment of {_fmt(inp.get('factors'))} factors at {_fmt(inp.get('levels'))} levels with {_fmt(inp.get('replicates'))} replicates and {_fmt(inp.get('center_points'))} center points" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The factorial runs are {_fmt(inp.get('levels'))} to the power of {_fmt(inp.get('factors'))}, which is {_fmt(res['factorial_runs'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The factorial runs are {_fmt(inp.get('levels'))} to the power of {_fmt(inp.get('factors'))}, which is {_fmt(res['factorial_runs'])}." , f"The total runs are {_fmt(res['factorial_runs'])} times {_fmt(inp.get('replicates'))} plus {_fmt(inp.get('center_points'))}, which is {_fmt(res['total_runs'])}." , f"The runs per factor are {_fmt(res['total_runs'])} over {_fmt(inp.get('factors'))}, which is {_fmt(res['runs_per_factor'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the total runs minus the center points over the replicates is {_fmt(_r5((res['total_runs'] - res['center_points']) / res['replicates']))}, which is the factorial runs." 
def alt_agrees(inp, res):
    return abs(_r5((res["total_runs"] - res["center_points"]) / res["replicates"]) - res["factorial_runs"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"factorial runs {_fmt(res['factorial_runs'])}", f"total runs {_fmt(res['total_runs'])}", f"runs per factor {_fmt(res['runs_per_factor'])}", f"center share {_fmt(res['center_share_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(1, 13)
        l = rng.randrange(2, 9)
        if l ** f > 1000:
            over += 1
    return f'100 seeded experiments: {over} with more than one thousand factorial runs and {100 - over} at or under it.'

inputs = {'factors': 2, 'levels': 4, 'replicates': 2, 'center_points': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

