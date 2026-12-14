"""Demo program for the F1 Score Calculator Database (f1-score-calculator-signature).
Run: python3 demo-f1-score-calculator-signature.py
The calculator computes from the numbers given.
"""
# f1-score-calculator-signature record 1: What An F1 Score Calculator Is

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
    prec = tp / (tp + fp)
    rec = tp / (tp + fn)
    acc = (tp + tn) / total
    f1 = 0.0 if (prec + rec) == 0 else (2.0 * prec * rec) / (prec + rec)
    return {"true_positives": tp, "false_positives": fp, "true_negatives": tn, "false_negatives": fn,
            "total": total, "accuracy": _r5(acc), "precision": _r5(prec), "recall": _r5(rec),
            "f1": _r5(f1)}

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
    return (f"the combined score is twice {_fmt(res['precision'])} times {_fmt(res['recall'])} "
            f"over {_fmt(res['precision'])} plus {_fmt(res['recall'])}, which is {_fmt(res['f1'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    tp = inp.get("true_positives")
    fp = inp.get("false_positives")
    tn = inp.get("true_negatives")
    fn = inp.get("false_negatives")
    return [f"The total is {_fmt(tp)} plus {_fmt(fp)} plus {_fmt(tn)} plus {_fmt(fn)}, which is {_fmt(res['total'])} examples.",
            f"The precision is {_fmt(tp)} over {_fmt(tp + fp)}, which is {_fmt(res['precision'])}.",
            f"The recall is {_fmt(tp)} over {_fmt(tp + fn)}, which is {_fmt(res['recall'])}.",
            f"The accuracy is {_fmt(tp + tn)} correct over {_fmt(res['total'])}, which is {_fmt(res['accuracy'])}.",
            f"The combined score is twice {_fmt(res['precision'])} times {_fmt(res['recall'])} over their sum, which is {_fmt(res['f1'])}."]

def alt_line(inp, res):
    tp = inp.get("true_positives")
    fp = inp.get("false_positives")
    fn = inp.get("false_negatives")
    return (f"Work it from the counts: twice {_fmt(tp)} over twice {_fmt(tp)} plus {_fmt(fp)} "
            f"plus {_fmt(fn)} is {_fmt(res['f1'])}, the same combined score.")

def alt_agrees(inp, res):
    tp = inp.get("true_positives")
    fp = inp.get("false_positives")
    fn = inp.get("false_negatives")
    return abs(_r5((2.0 * tp) / (2.0 * tp + fp + fn)) - res["f1"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total {_fmt(res['total'])} examples",
            f"accuracy {_fmt(res['accuracy'])}",
            f"precision {_fmt(res['precision'])}",
            f"recall {_fmt(res['recall'])}",
            f"combined score {_fmt(res['f1'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tp = rng.randrange(0, 101)
        fp = rng.randrange(0, 51)
        fn = rng.randrange(0, 51)
        if tp + fp > 0 and tp + fn > 0:
            prec = tp / (tp + fp)
            rec = tp / (tp + fn)
            f1 = 0.0 if (prec + rec) == 0 else (2.0 * prec * rec) / (prec + rec)
            if f1 > 0.8:
                over += 1
    return f"100 seeded test sets: {over} with a combined score over 0.8 and {100 - over} at or under it."

inputs = {'true_positives': 80, 'false_positives': 20, 'true_negatives': 70, 'false_negatives': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

