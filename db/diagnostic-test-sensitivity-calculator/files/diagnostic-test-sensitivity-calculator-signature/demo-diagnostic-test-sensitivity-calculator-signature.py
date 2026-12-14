"""Demo program for the Diagnostic Test Sensitivity Calculator Database (diagnostic-test-sensitivity-calculator-signature).
Run: python3 demo-diagnostic-test-sensitivity-calculator-signature.py
The calculator computes from the numbers given.
"""
# diagnostic-test-sensitivity-calculator-signature record 1: What A Diagnostic Test Sensitivity Calculator Is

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
    tp = inp.get("true_positives")
    fn = inp.get("false_negatives")
    if not _is_whole(tp) or tp < 0 or tp > 1000000:
        return {"error": "The true positives must be a whole number from zero to one million."}
    if not _is_whole(fn) or fn < 0 or fn > 1000000:
        return {"error": "The false negatives must be a whole number from zero to one million."}
    if tp + fn < 1:
        return {"error": "There must be at least one positive case."}
    sens = _r5(tp / (tp + fn) * 100)
    fnr = _r5(100 - sens)
    return {"true_positives": int(tp), "false_negatives": int(fn),
            "sensitivity_pct": sens, "false_negative_rate_pct": fnr,
            "total_positives": tp + fn, "missed_cases": int(fn)}
def _inputs_phrase(inp):
    return f"a test with {_fmt(inp.get('true_positives'))} true positives and {_fmt(inp.get('false_negatives'))} false negatives" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sensitivity is {_fmt(inp.get('true_positives'))} over {_fmt(res['total_positives'])} times one hundred, which is {_fmt(res['sensitivity_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sensitivity is {_fmt(inp.get('true_positives'))} over {_fmt(res['total_positives'])} times one hundred, which is {_fmt(res['sensitivity_pct'])}." , f"The false negative rate is one hundred minus {_fmt(res['sensitivity_pct'])}, which is {_fmt(res['false_negative_rate_pct'])}." , f"The total positives are {_fmt(inp.get('true_positives'))} plus {_fmt(inp.get('false_negatives'))}, which is {_fmt(res['total_positives'])}." ]
def alt_line(inp, res):
    return f"Check the sensitivity the other way: the sensitivity plus the false negative rate is {_fmt(_r5(res['sensitivity_pct'] + res['false_negative_rate_pct']))}, which is one hundred." 
def alt_agrees(inp, res):
    return abs((res["sensitivity_pct"] + res["false_negative_rate_pct"]) - 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sensitivity {_fmt(res['sensitivity_pct'])}", f"false negative rate {_fmt(res['false_negative_rate_pct'])}", f"total positives {_fmt(res['total_positives'])}", f"missed cases {_fmt(res['missed_cases'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tp = rng.randrange(0, 1000001)
        fn = rng.randrange(0, 1000001)
        if tp + fn > 0 and tp / (tp + fn) > 0.9:
            over += 1
    return f'100 seeded tests: {over} with a sensitivity over ninety and {100 - over} at or under it.'

inputs = {'true_positives': 90, 'false_negatives': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

