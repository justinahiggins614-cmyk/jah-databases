"""Demo program for the Any-Engineering Calculation Engine Database (any-engineering-calculation-engine-signature).
Run: python3 demo-any-engineering-calculation-engine-signature.py
The calculator computes from the numbers given.
"""
# any-engineering-calculation-engine-signature record 1: What An Any-Engineering Calculation Engine Is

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
    projects = inp.get("projects")
    drawings = inp.get("drawings")
    calculations = inp.get("calculations")
    engineers = inp.get("engineers")
    if not _is_whole(projects) or projects < 1 or projects > 100000:
        return {"error": "The projects must be a whole number from one to one hundred thousand."}
    if not _is_whole(drawings) or drawings < 1 or drawings > 100000:
        return {"error": "The drawings must be a whole number from one to one hundred thousand."}
    if not _is_whole(calculations) or calculations < 1 or calculations > 100000:
        return {"error": "The calculations must be a whole number from one to one hundred thousand."}
    if not _is_whole(engineers) or engineers < 1 or engineers > 1000:
        return {"error": "The engineers must be a whole number from one to one thousand."}
    total = projects + drawings + calculations + engineers
    combined = (projects + drawings) * calculations
    share = _r5(drawings / (projects + drawings) * 100)
    per = _r5(combined / engineers)
    return {"projects": int(projects), "drawings": int(drawings), "calculations": int(calculations), "engineers": int(engineers),
            "total": total, "combined": combined, "share_pct": share, "per_unit": per}
def _inputs_phrase(inp):
    return f"a any-engineering calculation engine of {_fmt(inp.get('projects'))} projects, {_fmt(inp.get('drawings'))} drawings, {_fmt(inp.get('calculations'))} calculations, and {_fmt(inp.get('engineers'))} engineers"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total is the projects plus the drawings plus the calculations plus the engineers, which is {_fmt(res['total'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is the projects plus the drawings plus the calculations plus the engineers, which is {_fmt(res['total'])}.", f"The combined work is the projects plus the drawings times the calculations, which is {_fmt(res['combined'])}.", f"The second share is the drawings over the projects plus the drawings times one hundred, which is {_fmt(res['share_pct'])}."]
def alt_line(inp, res):
    return f"Check the second share the other way: one hundred minus the projects over the projects plus the drawings times one hundred is {_fmt(_r5(100 - res['projects'] / (res['projects'] + res['drawings']) * 100))}, which is the second share."
def alt_agrees(inp, res):
    return abs(res["share_pct"] - (100 - res["projects"] / (res["projects"] + res["drawings"]) * 100)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total {_fmt(res['total'])}", f"combined work {_fmt(res['combined'])}", f"second share {_fmt(res['share_pct'])}", f"work each engineer {_fmt(res['per_unit'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 100001)
        b = rng.randrange(1, 100001)
        if b / (a + b) * 100 > 50:
            over += 1
    return f'100 seeded any-engineering calculation engine sets: {over} with a second share over fifty percent and {100 - over} at or under it.'

inputs = {'projects': 120, 'drawings': 60, 'calculations': 48, 'engineers': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

