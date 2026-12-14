"""Demo program for the Confusion Matrix Calculator Database (confusion-matrix-calculator-signature).
Run: python3 demo-confusion-matrix-calculator-signature.py
The calculator computes from the numbers given.
"""
# confusion-matrix-calculator-signature record 1: What A Confusion Matrix Calculator Is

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
    return {"true_positives": tp, "false_positives": fp, "true_negatives": tn, "false_negatives": fn,
            "total": total, "matrix": [[tp, fn], [fp, tn]],
            "actual_positives": tp + fn, "actual_negatives": fp + tn,
            "predicted_positives": tp + fp, "predicted_negatives": fn + tn,
            "accuracy": _r5((tp + tn) / total)}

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
    tn = inp.get("true_negatives")
    fn = inp.get("false_negatives")
    return (f"the matrix is row one {_fmt(tp)} and {_fmt(fn)}, row two {_fmt(fp)} and {_fmt(tn)}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    tp = inp.get("true_positives")
    fp = inp.get("false_positives")
    tn = inp.get("true_negatives")
    fn = inp.get("false_negatives")
    return [f"The first row holds the truly positive examples: {_fmt(tp)} found and {_fmt(fn)} missed.",
            f"The second row holds the truly negative examples: {_fmt(fp)} called positive and {_fmt(tn)} found.",
            f"The truly positive examples are {_fmt(tp)} plus {_fmt(fn)}, which is {_fmt(res['actual_positives'])}.",
            f"The called positives are {_fmt(tp)} plus {_fmt(fp)}, which is {_fmt(res['predicted_positives'])}.",
            f"The accuracy is {_fmt(tp + tn)} correct over {_fmt(res['total'])}, which is {_fmt(res['accuracy'])}."]

def alt_line(inp, res):
    tp = inp.get("true_positives")
    fp = inp.get("false_positives")
    tn = inp.get("true_negatives")
    fn = inp.get("false_negatives")
    return (f"Work it from the rows: {_fmt(tp)} plus {_fmt(fn)} is {_fmt(tp + fn)} truly positive, "
            f"and {_fmt(fp)} plus {_fmt(tn)} is {_fmt(fp + tn)} truly negative, which together "
            f"make {_fmt(res['total'])}.")

def alt_agrees(inp, res):
    return res["actual_positives"] + res["actual_negatives"] == res["total"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total {_fmt(res['total'])} examples",
            f"accuracy {_fmt(res['accuracy'])}",
            f"actual positives {_fmt(res['actual_positives'])}",
            f"predicted positives {_fmt(res['predicted_positives'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tp = rng.randrange(0, 101)
        fp = rng.randrange(0, 51)
        tn = rng.randrange(0, 101)
        fn = rng.randrange(0, 51)
        if (tp + tn) / (tp + fp + tn + fn) > 0.8:
            over += 1
    return f"100 seeded test sets: {over} with accuracy over 0.8 and {100 - over} at or under it."

inputs = {'true_positives': 80, 'false_positives': 20, 'true_negatives': 70, 'false_negatives': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

