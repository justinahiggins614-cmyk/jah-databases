"""Demo program for the Counterfactual Calculator Database (counterfactual-calculator-signature).
Run: python3 demo-counterfactual-calculator-signature.py
The calculator computes from the numbers given.
"""
# counterfactual-calculator-signature record 1: What A Counterfactual Calculator Is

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

def calc_compute(inp):
    y = inp.get("observed")
    t = inp.get("treated")
    c = inp.get("control")
    if not _is_num(y):
        return {"error": "The observed outcome must be a number."}
    if not _is_num(t):
        return {"error": "The treated mean must be a number."}
    if not _is_num(c):
        return {"error": "The control mean must be a number."}
    effect = _r5(t - c)
    return {"observed": y, "treated": t, "control": c,
            "effect": effect,
            "counterfactual": _r5(y - effect),
            "treated_gap": _r5(y - t)}

def _inputs_phrase(inp):
    return (f"observed {_fmt(inp.get('observed'))}, treated {_fmt(inp.get('treated'))}, "
            f"control {_fmt(inp.get('control'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} give {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The counterfactual outcome is {_fmt(inp.get('observed'))} minus "
            f"{_fmt(res['effect'])}, which is {_fmt(res['counterfactual'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    y = inp.get("observed")
    t = inp.get("treated")
    c = inp.get("control")
    return [f"The effect is {_fmt(t)} minus {_fmt(c)}, which is {_fmt(res['effect'])}.",
            f"The counterfactual outcome is {_fmt(y)} minus {_fmt(res['effect'])}, which is {_fmt(res['counterfactual'])}.",
            f"The treated gap is {_fmt(y)} minus {_fmt(t)}, which is {_fmt(res['treated_gap'])}."]

def alt_line(inp, res):
    return (f"Work it from the counterfactual: {_fmt(res['counterfactual'])} plus "
            f"{_fmt(res['effect'])} is {_fmt(inp.get('observed'))}, the observed outcome.")

def alt_agrees(inp, res):
    return abs(res["counterfactual"] + res["effect"] - inp.get("observed")) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"effect {_fmt(res['effect'])}",
            f"counterfactual {_fmt(res['counterfactual'])}",
            f"treated gap {_fmt(res['treated_gap'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        y = rng.randrange(0, 201)
        t = rng.randrange(0, 201)
        c = rng.randrange(0, 201)
        if y - (t - c) > 50:
            over += 1
    return f"100 seeded counterfactuals: {over} with a counterfactual outcome over 50 and {100 - over} at or under it."

inputs = {'observed': 90, 'treated': 80, 'control': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

