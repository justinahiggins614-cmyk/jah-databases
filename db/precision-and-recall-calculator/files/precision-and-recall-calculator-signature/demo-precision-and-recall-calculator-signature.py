"""Demo program for the Precision and Recall Calculator Database (precision-and-recall-calculator-signature).
Run: python3 demo-precision-and-recall-calculator-signature.py
The calculator computes from the numbers given.
"""
# precision-and-recall-calculator-signature record 1: What A Precision and Recall Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries.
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

def _sigmoid(z):
    if z >= 0:
        return 1.0 / (1.0 + math.exp(-z))
    ez = math.exp(z)
    return ez / (1.0 + ez)

def calc_compute(inp):
    tp = inp.get("true_positives")
    fp = inp.get("false_positives")
    tn = inp.get("true_negatives")
    fn = inp.get("false_negatives")
    for _v in (tp, fp, tn, fn):
        if not _is_whole(_v) or _v < 0:
            return {"error": "Each count must be a whole number that is not negative."}
    total = tp + fp + tn + fn
    if total == 0:
        return {"error": "At least one example must be given."}
    if tp + fp == 0:
        return {"error": "No examples were called positive, so precision has no value."}
    if tp + fn == 0:
        return {"error": "No examples truly are positive, so recall has no value."}
    return {"true_positives": tp, "false_positives": fp, "true_negatives": tn, "false_negatives": fn,
            "total": total, "precision": _r5(tp / (tp + fp)), "recall": _r5(tp / (tp + fn))}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('true_positives'))} true positives, "
            f"{_fmt(inp.get('false_positives'))} false positives, "
            f"{_fmt(inp.get('true_negatives'))} true negatives, and "
            f"{_fmt(inp.get('false_negatives'))} false negatives")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    tp = inp.get("true_positives")
    fp = inp.get("false_positives")
    fn = inp.get("false_negatives")
    return (f"precision is {_fmt(tp)} true positives over {_fmt(tp + fp)} called positive, "
            f"which is {_fmt(res['precision'])}, and recall is {_fmt(tp)} true positives over "
            f"{_fmt(tp + fn)} truly positive, which is {_fmt(res['recall'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    tp = inp.get("true_positives")
    fp = inp.get("false_positives")
    tn = inp.get("true_negatives")
    fn = inp.get("false_negatives")
    return [f"The total is {_fmt(tp)} plus {_fmt(fp)} plus {_fmt(tn)} plus {_fmt(fn)}, which is {_fmt(res['total'])} examples.",
            f"The called positives are {_fmt(tp)} plus {_fmt(fp)}, which is {_fmt(tp + fp)}.",
            f"The precision is {_fmt(tp)} over {_fmt(tp + fp)}, which is {_fmt(res['precision'])}.",
            f"The truly positives are {_fmt(tp)} plus {_fmt(fn)}, which is {_fmt(tp + fn)}.",
            f"The recall is {_fmt(tp)} over {_fmt(tp + fn)}, which is {_fmt(res['recall'])}."]

def alt_line(inp, res):
    tp = inp.get("true_positives")
    fn = inp.get("false_negatives")
    return (f"Work it from the misses: {_fmt(fn)} missed positives over {_fmt(tp + fn)} truly "
            f"positive is {_fmt(_r5(fn / (tp + fn)))}, so the recall is one less "
            f"{_fmt(_r5(fn / (tp + fn)))}, which is {_fmt(res['recall'])}.")

def alt_agrees(inp, res):
    tp = inp.get("true_positives")
    fn = inp.get("false_negatives")
    return abs((1.0 - _r5(fn / (tp + fn))) - res["recall"]) <= 0.00002

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total {_fmt(res['total'])} examples",
            f"precision {_fmt(res['precision'])}",
            f"recall {_fmt(res['recall'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tp = rng.randrange(0, 101)
        fp = rng.randrange(0, 51)
        fn = rng.randrange(0, 51)
        if tp + fp > 0 and tp + fn > 0 and tp / (tp + fp) > 0.8:
            over += 1
    return f"100 seeded test sets: {over} with precision over 0.8 and {100 - over} at or under it."

inputs = {'true_positives': 80, 'false_positives': 20, 'true_negatives': 70, 'false_negatives': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

