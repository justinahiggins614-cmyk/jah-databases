"""Demo program for the Amino Acid Calculator Database (amino-acid-calculator-signature).
Run: python3 demo-amino-acid-calculator-signature.py
The calculator computes from the numbers given.
"""
# amino-acid-calculator-signature record 1: What An Amino Acid Calculator Is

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
    h = inp.get("hydrophobic")
    p = inp.get("polar")
    c = inp.get("charged")
    for key, val in (("hydrophobic", h), ("polar", p), ("charged", c)):
        if not _is_whole(val) or val < 0 or val > 10000:
            return {"error": "Each amino acid count must be a whole number from zero to ten thousand."}
    h, p, c = int(h), int(p), int(c)
    total = h + p + c
    if total == 0:
        return {"error": "The three counts must add to more than zero."}
    return {"hydrophobic": h, "polar": p, "charged": c, "total": total,
            "hydrophobic_fraction": _r5(h / total),
            "polar_fraction": _r5(p / total),
            "charged_fraction": _r5(c / total)}

def _inputs_phrase(inp):
    return (f"Counts of {_fmt(inp.get('hydrophobic'))} hydrophobic, {_fmt(inp.get('polar'))} polar, "
            f"and {_fmt(inp.get('charged'))} charged")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The hydrophobic fraction is {_fmt(inp.get('hydrophobic'))} over "
            f"{_fmt(res['total'])}, which is {_fmt(res['hydrophobic_fraction'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('hydrophobic'))} plus {_fmt(inp.get('polar'))} plus {_fmt(inp.get('charged'))}, which is {_fmt(res['total'])}.",
            f"The hydrophobic fraction is {_fmt(inp.get('hydrophobic'))} over {_fmt(res['total'])}, which is {_fmt(res['hydrophobic_fraction'])}.",
            f"The polar fraction is {_fmt(inp.get('polar'))} over {_fmt(res['total'])}, which is {_fmt(res['polar_fraction'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the three fractions add to "
            f"{_fmt(res['hydrophobic_fraction'])} plus {_fmt(res['polar_fraction'])} plus {_fmt(res['charged_fraction'])}, "
            f"which is {_fmt(_r5(res['hydrophobic_fraction'] + res['polar_fraction'] + res['charged_fraction']))}, as they must.")

def alt_agrees(inp, res):
    return _r5(res["hydrophobic_fraction"] + res["polar_fraction"] + res["charged_fraction"]) == 1.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total {_fmt(res['total'])}",
            f"hydrophobic fraction {_fmt(res['hydrophobic_fraction'])}",
            f"polar fraction {_fmt(res['polar_fraction'])}",
            f"charged fraction {_fmt(res['charged_fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        h = rng.randrange(0, 50)
        p = rng.randrange(0, 50)
        c = rng.randrange(0, 50)
        if h + p + c == 0:
            continue
        if h / (h + p + c) > 0.4:
            over += 1
    return f"100 seeded compositions: {over} with a hydrophobic fraction above four tenths and {100 - over} at or under it."

inputs = {'hydrophobic': 40, 'polar': 40, 'charged': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

