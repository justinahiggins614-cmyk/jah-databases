"""Demo program for the Event Tree Analysis Calculator Database (event-tree-analysis-calculator-signature).
Run: python3 demo-event-tree-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# event-tree-analysis-calculator-signature record 1: What An Event Tree Analysis Calculator Is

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
    initiating_probability = inp.get("initiating_probability")
    if not _is_num(initiating_probability) or initiating_probability < 0 or initiating_probability > 1:
        return {"error": "The initiating probability must be a number from zero to one."}
    branch1_success = inp.get("branch1_success")
    if not _is_num(branch1_success) or branch1_success < 0 or branch1_success > 1:
        return {"error": "The branch one success must be a number from zero to one."}
    branch2_success = inp.get("branch2_success")
    if not _is_num(branch2_success) or branch2_success < 0 or branch2_success > 1:
        return {"error": "The branch two success must be a number from zero to one."}
    success_path = _r5(initiating_probability * branch1_success * branch2_success)
    failure_path = _r5(initiating_probability * (1 - branch1_success * branch2_success))
    overall_success = _r5((1 - initiating_probability) + success_path)
    overall_failure = _r5(1 - overall_success)
    return {"initiating_probability": initiating_probability, "branch1_success": branch1_success, "branch2_success": branch2_success, "success_path": success_path, "failure_path": failure_path, "overall_success": overall_success, "overall_failure": overall_failure}
def _inputs_phrase(inp):
    return f"an event tree with an initiating probability of {_fmt(inp.get('initiating_probability'))} and branch successes of {_fmt(inp.get('branch1_success'))} and {_fmt(inp.get('branch2_success'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The success path is {_fmt(inp.get('initiating_probability'))} times {_fmt(inp.get('branch1_success'))} times {_fmt(inp.get('branch2_success'))}, which is {_fmt(res['success_path'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The success path is {_fmt(inp.get('initiating_probability'))} times {_fmt(inp.get('branch1_success'))} times {_fmt(inp.get('branch2_success'))}, which is {_fmt(res['success_path'])}." , f"The failure path is {_fmt(inp.get('initiating_probability'))} times one minus the branch successes, which is {_fmt(res['failure_path'])}." , f"The overall success is one minus {_fmt(inp.get('initiating_probability'))} plus {_fmt(res['success_path'])}, which is {_fmt(res['overall_success'])}." ]
def alt_line(inp, res):
    return f"Check the overall success the other way: one minus the overall failure is {_fmt(_r5(1 - res['overall_failure']))}, which is the overall success." 
def alt_agrees(inp, res):
    return abs(res["overall_success"] - _r5(1 - res["overall_failure"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"success path {_fmt(res['success_path'])}", f"failure path {_fmt(res['failure_path'])}", f"overall success {_fmt(res['overall_success'])}", f"overall failure {_fmt(res['overall_failure'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'initiating_probability': 0.1, 'branch1_success': 0.4, 'branch2_success': 0.4}
        inp2['initiating_probability'] = rng.randrange(0, 100 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['success_path'] > 0.016:
            over += 1
    return f'100 seeded event tree analysis calculators: {over} above the textbook success path and {100 - over} at or under it.'

inputs = {'initiating_probability': 0.1, 'branch1_success': 0.4, 'branch2_success': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

