"""Demo program for the Computational Complexity Frontier Explorer Database (computational-complexity-frontier-explorer-signature).
Run: python3 demo-computational-complexity-frontier-explorer-signature.py
The calculator computes from the numbers given.
"""
# computational-complexity-frontier-explorer-signature record 1: What A Computational Complexity Frontier Explorer Is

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
    problems = inp.get("problems")
    classes = inp.get("classes")
    reductions = inp.get("reductions")
    bounds = inp.get("bounds")
    if not _is_whole(problems) or problems < 2 or problems > 10000:
        return {"error": "The problem count must be a whole number from two to ten thousand."}
    if not _is_whole(classes) or classes < 2 or classes > 1000:
        return {"error": "The class count must be a whole number from two to one thousand."}
    if not _is_whole(reductions) or reductions < 2 or reductions > 100000:
        return {"error": "The reduction count must be a whole number from two to one hundred thousand."}
    if not _is_whole(bounds) or bounds < 2 or bounds > 10000:
        return {"error": "The bound count must be a whole number from two to ten thousand."}
    problems_per_class = _r5(inp.get("problems") / inp.get("classes") if inp.get("classes") > 0 else 0)
    reductions_per_problem = _r5(inp.get("reductions") / inp.get("problems") if inp.get("problems") > 0 else 0)
    bounds_per_class = _r5(inp.get("bounds") / inp.get("classes") if inp.get("classes") > 0 else 0)
    total_items = _r5(inp.get("problems") + inp.get("reductions"))
    return {"problems": problems, "classes": classes, "reductions": reductions, "bounds": bounds, "problems_per_class": problems_per_class, "reductions_per_problem": reductions_per_problem, "bounds_per_class": bounds_per_class, "total_items": total_items}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('problems'))}, {_fmt(inp.get('classes'))}, {_fmt(inp.get('reductions'))}, and {_fmt(inp.get('bounds'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The problems per class is {_fmt(res['problems_per_class'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The problems per class are the problems over the classes, which is {_fmt(res['problems_per_class'])}." , f"The reductions per problem are the reductions over the problems, which is {_fmt(res['reductions_per_problem'])}." , f"The bounds per class are the bounds over the classes, which is {_fmt(res['bounds_per_class'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the problems per class times the classes gives {_fmt(_r5(res['problems_per_class'] * (inp.get('classes'))))} which is the problem count." 
def alt_agrees(inp, res):
    return abs(_r5(res['problems_per_class'] * (inp.get('classes'))) - (inp.get('problems'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"problems per class {_fmt(res['problems_per_class'])}", f"reductions per problem {_fmt(res['reductions_per_problem'])}", f"bounds per class {_fmt(res['bounds_per_class'])}", f"total items {_fmt(res['total_items'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'problems': rng.randrange(2, 10001), 'classes': rng.randrange(2, 1001), 'reductions': rng.randrange(2, 100001), 'bounds': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["problems_per_class"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a problems per class above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'problems': 100, 'classes': 10, 'reductions': 200, 'bounds': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

