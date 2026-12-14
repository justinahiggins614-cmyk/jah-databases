"""Demo program for the Model Pruning Calculator Database (model-pruning-calculator-signature).
Run: python3 demo-model-pruning-calculator-signature.py
The calculator computes from the numbers given.
"""
# model-pruning-calculator-signature record 1: What A Model Pruning Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    parameters = inp.get("parameters")
    if not _is_whole(parameters) or parameters < 0 or parameters > 1000000000:
        return {"error": "The parameters must be a whole number from zero to one billion."}
    parameters = int(parameters)
    prune_percent = inp.get("prune_percent")
    if not _is_whole(prune_percent) or prune_percent < 0 or prune_percent > 90:
        return {"error": "The prune percent must be a whole number from zero to ninety."}
    prune_percent = int(prune_percent)
    accuracy_before = inp.get("accuracy_before")
    if not _is_whole(accuracy_before) or accuracy_before < 0 or accuracy_before > 100:
        return {"error": "The accuracy before must be a whole number from zero to one hundred."}
    accuracy_before = int(accuracy_before)
    remaining_parameters = _r5(parameters * (100 - prune_percent) / 100)
    pruned_parameters = parameters - remaining_parameters
    remaining_percent = 100 - prune_percent
    accuracy_after = _r5(accuracy_before * (100 - prune_percent) / 100)
    return {"parameters": parameters, "prune_percent": prune_percent, "accuracy_before": accuracy_before, "remaining_parameters": remaining_parameters, "pruned_parameters": pruned_parameters, "remaining_percent": remaining_percent, "accuracy_after": accuracy_after}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('parameters'))} parameters, prune {_fmt(inp.get('prune_percent'))} percent, accuracy {_fmt(inp.get('accuracy_before'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The remaining parameters are {_fmt(inp.get('parameters'))} times one hundred minus {_fmt(inp.get('prune_percent'))} over one hundred, which is {_fmt(res['remaining_parameters'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The remaining parameters are {_fmt(inp.get('parameters'))} times one hundred minus {_fmt(inp.get('prune_percent'))} over one hundred, which is {_fmt(res['remaining_parameters'])}.",
            f"The pruned parameters are {_fmt(inp.get('parameters'))} minus the remaining, which is {_fmt(res['pruned_parameters'])}.",
            f"The remaining percent is one hundred minus {_fmt(inp.get('prune_percent'))}, which is {_fmt(res['remaining_percent'])}."]

def alt_line(inp, res):
    return f"Add them back: the remaining parameters plus the pruned parameters are {_fmt(inp.get('parameters'))} parameters in all."

def alt_agrees(inp, res):
    return res["remaining_parameters"] + res["pruned_parameters"] == int(inp.get("parameters"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"remaining parameters {_fmt(res['remaining_parameters'])}",
            f"pruned parameters {_fmt(res['pruned_parameters'])}",
            f"remaining percent {_fmt(res['remaining_percent'])}",
            f"accuracy after {_fmt(res['accuracy_after'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1000, 1000001)
        q = rng.randrange(0, 91)
        if p * (100 - q) // 100 > 500000:
            over += 1
    return f"100 seeded models: {over} over five hundred thousand remaining and {100 - over} at or under it."

inputs = {'parameters': 1000000, 'prune_percent': 30, 'accuracy_before': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

