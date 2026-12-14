"""Demo program for the Graduate Research Workload Calculator Database (graduate-research-workload-calculator-signature).
Run: python3 demo-graduate-research-workload-calculator-signature.py
The calculator computes from the numbers given.
"""
# graduate-research-workload-calculator-signature record 1: What A Graduate Research Workload Calculator Is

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
    hours = inp.get("total_hours")
    weeks = inp.get("weeks")
    credits = inp.get("credits")
    if not _is_whole(hours) or hours < 1 or hours > 10000:
        return {"error": "The total hours must be a whole number from one to ten thousand."}
    if not _is_whole(weeks) or weeks < 1 or weeks > 52:
        return {"error": "The weeks must be a whole number from one to fifty-two."}
    if not _is_whole(credits) or credits < 1 or credits > 30:
        return {"error": "The credits must be a whole number from one to thirty."}
    hpw = _r5(hours / weeks)
    hpc = _r5(hours / credits)
    days = _r5(hours / 8)
    return {"total_hours": int(hours), "weeks": int(weeks), "credits": int(credits),
            "hours_per_week": hpw, "hours_per_credit": hpc, "work_days": days}
def _inputs_phrase(inp):
    return f"a term of {_fmt(inp.get('total_hours'))} hours over {_fmt(inp.get('weeks'))} weeks for {_fmt(inp.get('credits'))} credits" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The hours per week are the total hours over the weeks, which is {_fmt(res['hours_per_week'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The hours per week are the total hours {_fmt(inp.get('total_hours'))} over the weeks {_fmt(inp.get('weeks'))}, which is {_fmt(res['hours_per_week'])}." , f"The hours per credit are the total hours {_fmt(inp.get('total_hours'))} over the credits {_fmt(inp.get('credits'))}, which is {_fmt(res['hours_per_credit'])}." , f"The work days are the total hours {_fmt(inp.get('total_hours'))} over eight, which is {_fmt(res['work_days'])}." ]
def alt_line(inp, res):
    return f"Check the hours per week the other way: the hours per week times the weeks is {_fmt(_r5(res['hours_per_week'] * res['weeks']))}, which is the total hours." 
def alt_agrees(inp, res):
    return abs(res["total_hours"] - _r5(res["hours_per_week"] * res["weeks"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"hours per week {_fmt(res['hours_per_week'])}", f"hours per credit {_fmt(res['hours_per_credit'])}", f"work days {_fmt(res['work_days'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        hours = rng.randrange(1, 10001)
        weeks = rng.randrange(1, 53)
        credits = rng.randrange(1, 31)
        hpw = _r5(hours / weeks)
        if hpw > 40:
            over += 1
    return f'100 seeded samples: {over} over forty hours per week and {100 - over} at or under forty.'

inputs = {'total_hours': 600, 'weeks': 16, 'credits': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

