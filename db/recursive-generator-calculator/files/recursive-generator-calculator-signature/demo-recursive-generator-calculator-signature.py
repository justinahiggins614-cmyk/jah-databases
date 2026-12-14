"""Demo program for the Recursive Generator Calculator Database (recursive-generator-calculator-signature).
Run: python3 demo-recursive-generator-calculator-signature.py
The calculator computes from the numbers given.
"""
# recursive-generator-calculator-signature record 1: What A Recursive Generator Calculator Is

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

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def calc_compute(inp):
    branching = inp.get("branching")
    depth = inp.get("depth")
    work = inp.get("work_per_call")
    if not _is_whole(branching) or branching < 1 or branching > 10:
        return {"error": "The branching must be a whole number from one to ten."}
    if not _is_whole(depth) or depth < 0 or depth > 20:
        return {"error": "The depth must be a whole number from zero to twenty."}
    if not _is_num(work) or work < 0:
        return {"error": "The work per call must be a number that is not negative."}
    b = int(branching)
    d = int(depth)
    if b == 1:
        calls = d + 1
    else:
        calls = (b ** (d + 1) - 1) // (b - 1)
    leaves = b ** d
    total_work = _r5(calls * work)
    return {"branching": b, "depth": d, "work_per_call": work,
            "total_calls": calls, "leaves": leaves,
            "total_work": total_work, "stack_depth": d + 1,
            "internal_calls": calls - leaves,
            "work_per_leaf": _r5(total_work / leaves)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('branching'))} branching over {_fmt(inp.get('depth'))} depth")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('branching'))} branching over {_fmt(inp.get('depth'))} depth "
            f"gives {_fmt(res['total_calls'])} total calls and {_fmt(res['leaves'])} leaves.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total calls are the geometric sum over {_fmt(inp.get('depth'))} depth, which is {_fmt(res['total_calls'])}.",
            f"The leaves are {_fmt(inp.get('branching'))} to the depth, which is {_fmt(res['leaves'])}.",
            f"The total work is {_fmt(res['total_calls'])} calls times {_fmt(inp.get('work_per_call'))} work per call, which is {_fmt(res['total_work'])}."]

def alt_line(inp, res):
    return (f"Count the calls again level by level: {_fmt(res['internal_calls'])} internal calls plus "
            f"{_fmt(res['leaves'])} leaves give the same total of {_fmt(res['total_calls'])} calls.")

def alt_agrees(inp, res):
    b = int(inp.get("branching"))
    d = int(inp.get("depth"))
    if b == 1:
        calls = d + 1
    else:
        calls = (b ** (d + 1) - 1) // (b - 1)
    return calls == res["total_calls"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total calls {_fmt(res['total_calls'])}",
            f"leaves {_fmt(res['leaves'])}",
            f"total work {_fmt(res['total_work'])}",
            f"stack depth {_fmt(res['stack_depth'])}",
            f"internal calls {_fmt(res['internal_calls'])}",
            f"work per leaf {_fmt(res['work_per_leaf'])}"]

def seeded_hundred():
    rng = random.Random(716)
    over = 0
    for _ in range(100):
        b = rng.randrange(1, 5)
        d = rng.randrange(0, 6)
        if b ** d > 10:
            over += 1
    return f"100 seeded recursions: {over} with more than ten leaves and {100 - over} at or under it."

inputs = {'branching': 2, 'depth': 4, 'work_per_call': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

