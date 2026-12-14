"""Demo program for the Model Checking Calculator Database (model-checking-calculator-signature).
Run: python3 demo-model-checking-calculator-signature.py
The calculator computes from the numbers given.
"""
# model-checking-calculator-signature record 1: What A Model Checking Calculator Is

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

def _binent(p1):
    # Binary entropy in bits of a chance p1 (and its complement).
    t = 0.0
    for p in (p1, 1.0 - p1):
        if p > 0:
            t -= p * math.log2(p)
    return t

def _entropy_list(ps, base):
    tot = 0.0
    lb = math.log(base)
    for p in ps:
        if p > 0:
            tot -= p * math.log(p) / lb
    return tot

def _runs_of(text):
    # Count maximal runs of identical characters, by code point.
    chars = list(text)
    if not chars:
        return 0
    runs = 1
    for i in range(1, len(chars)):
        if chars[i] != chars[i - 1]:
            runs += 1
    return runs

def calc_compute(inp):
    v = inp.get("variables")
    t = inp.get("transitions")
    p = inp.get("properties")
    passed = inp.get("passed")
    if not _is_whole(v) or v < 0 or v > 10:
        return {"error": "The variable count must be a whole number from zero to ten."}
    if not _is_whole(t) or t < 0:
        return {"error": "The transition count must be a whole number that is not negative."}
    if not _is_whole(p) or p < 0:
        return {"error": "The property count must be a whole number that is not negative."}
    if not _is_whole(passed) or passed < 0:
        return {"error": "The passed count must be a whole number that is not negative."}
    if passed > p:
        return {"error": "The passed count cannot be more than the property count."}
    space = 2 ** int(v)
    reach = min(space, 1 + int(t))
    rate = 0.0 if p == 0 else _r5(passed / p)
    return {"variables": int(v), "transitions": int(t), "properties": int(p),
            "passed": int(passed), "state_space": space, "reachable": reach,
            "pass_rate": rate}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('variables'))} variables, {_fmt(inp.get('transitions'))} transitions, "
            f"{_fmt(inp.get('properties'))} properties with {_fmt(inp.get('passed'))} passed")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(res['state_space'])} states from two to the power of "
            f"{_fmt(inp.get('variables'))} variables, with {_fmt(res['reachable'])} reachable.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    v = inp.get("variables")
    t = inp.get("transitions")
    p = inp.get("properties")
    passed = inp.get("passed")
    return [f"The state space is two to the power of {_fmt(v)}, which is {_fmt(res['state_space'])}.",
            f"One start state plus {_fmt(t)} transitions can reach at most {_fmt(1 + t)} states, and the space holds {_fmt(res['state_space'])}, so {_fmt(res['reachable'])} are reachable.",
            f"The pass rate is {_fmt(passed)} passed over {_fmt(p)} properties, which is {_fmt(res['pass_rate'])}."]

def alt_line(inp, res):
    return (f"Work it back: {_fmt(res['pass_rate'])} times {_fmt(inp.get('properties'))} properties "
            f"is {_fmt(_r5(res['pass_rate'] * inp.get('properties')))} passed.")

def alt_agrees(inp, res):
    p = inp.get("properties")
    if p == 0:
        return res["pass_rate"] == 0
    return abs(res["pass_rate"] * p - inp.get("passed")) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"state space {_fmt(res['state_space'])}",
            f"reachable states {_fmt(res['reachable'])}",
            f"pass rate {_fmt(res['pass_rate'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(1, 7)
        t = rng.randrange(0, 51)
        p = rng.randrange(1, 9)
        passed = rng.randrange(0, p + 1)
        res = calc_compute({"variables": v, "transitions": t, "properties": p, "passed": passed})
        if "error" not in res and res["pass_rate"] > 0.8:
            over += 1
    return f"100 seeded model checks: {over} with a pass rate over 0.8 and {100 - over} at or under it."

inputs = {'variables': 4, 'transitions': 20, 'properties': 8, 'passed': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

