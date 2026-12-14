"""Demo program for the Calculator Discovery Engine Database (calculator-discovery-engine-signature).
Run: python3 demo-calculator-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# calculator-discovery-engine-signature record 1: What A Calculator Discovery Engine Is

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
    candidates = inp.get("candidates")
    searches = inp.get("searches")
    days = inp.get("days")
    findings = inp.get("findings")
    if not _is_whole(inp.get("candidates")) or inp.get("candidates") < 1 or inp.get("candidates") > 10000:
        return {"error": "The candidate count must be a whole number from one to ten thousand."}
    if not _is_whole(inp.get("searches")) or inp.get("searches") < 1 or inp.get("searches") > 5000:
        return {"error": "The search count must be a whole number from one to five thousand."}
    if not _is_whole(inp.get("days")) or inp.get("days") < 1 or inp.get("days") > 365:
        return {"error": "The day count must be a whole number from one to three hundred and sixty-five."}
    if not _is_whole(inp.get("findings")) or inp.get("findings") < 1 or inp.get("findings") > 1000:
        return {"error": "The finding count must be a whole number from one to one thousand."}
    total = _r5(candidates * searches)
    per_c = _r5(total / days)
    per_d = _r5(total / findings)
    combined = _r5(days * findings)
    return {"candidates": candidates, "searches": searches, "days": days, "findings": findings, "total": total, "per_c": per_c, "per_d": per_d, "combined": combined}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('candidates'))}, {_fmt(inp.get('searches'))}, {_fmt(inp.get('days'))}, and {_fmt(inp.get('findings'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The search candidates per day is {_fmt(res['per_c'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('candidates'))} times {_fmt(inp.get('searches'))}, which is {_fmt(res['total'])}." , f"The search candidates per day is the total over {_fmt(inp.get('days'))}, which is {_fmt(res['per_c'])}." , f"The search candidates per finding is the total over {_fmt(inp.get('findings'))}, which is {_fmt(res['per_d'])}." ]
def alt_line(inp, res):
    return f"Check the search candidates per day the other way: the total over {_fmt(inp.get('days'))} is {_fmt(_r5(res['total'] / inp.get('days')))}, which is the search candidates per day." 
def alt_agrees(inp, res):
    return abs(res["per_c"] - res["total"] / res["days"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"search candidates {_fmt(res['total'])}", f"search candidates per day {_fmt(res['per_c'])}", f"search candidates per finding {_fmt(res['per_d'])}", f"finding days {_fmt(res['combined'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"candidates": rng.randrange(1, 10001), "searches": rng.randrange(1, 5001), "days": rng.randrange(1, 366), "findings": rng.randrange(1, 1001)}
        res = calc_compute(inp)
        if res["total"] > 1000:
            over += 1
    return f'100 seeded calculator discovery engines: {over} over one thousand in total and {100 - over} at or under one thousand in total.'

inputs = {'candidates': 10, 'searches': 4, 'days': 8, 'findings': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

