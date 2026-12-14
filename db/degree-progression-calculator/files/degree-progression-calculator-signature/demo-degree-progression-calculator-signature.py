"""Demo program for the Degree Progression Calculator Database (degree-progression-calculator-signature).
Run: python3 demo-degree-progression-calculator-signature.py
The calculator computes from the numbers given.
"""
# degree-progression-calculator-signature record 1: What A Degree Progression Calculator Is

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
    earned = inp.get("credits_earned")
    total = inp.get("credits_total")
    per = inp.get("credits_per_semester")
    if not _is_num(earned) or earned < 0 or earned > 1000 or earned > total:
        return {"error": "The earned credits must be a number from zero to the total credits."}
    if not _is_num(total) or total < 1 or total > 1000:
        return {"error": "The total credits must be a number from one to one thousand."}
    if not _is_num(per) or per < 1 or per > 100:
        return {"error": "The credits per semester must be a number from one to one hundred."}
    prog = _r5(earned / total * 100)
    rem = _r5(total - earned)
    sem = _r5(rem / per)
    return {"credits_earned": earned, "credits_total": total, "credits_per_semester": per,
            "progress_pct": prog, "credits_remaining": rem, "semesters_left": sem}
def _inputs_phrase(inp):
    return f"a degree with {_fmt(inp.get('credits_earned'))} credits earned out of {_fmt(inp.get('credits_total'))} at {_fmt(inp.get('credits_per_semester'))} credits per semester" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The progress is the earned credits over the total credits, times one hundred, which is {_fmt(res['progress_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The progress is the earned credits {_fmt(inp.get('credits_earned'))} over the total credits {_fmt(inp.get('credits_total'))}, times one hundred, which is {_fmt(res['progress_pct'])}." , f"The remaining credits are the total credits {_fmt(inp.get('credits_total'))} minus the earned credits {_fmt(inp.get('credits_earned'))}, which is {_fmt(res['credits_remaining'])}." , f"The semesters left are the remaining credits {_fmt(res['credits_remaining'])} over the credits per semester {_fmt(inp.get('credits_per_semester'))}, which is {_fmt(res['semesters_left'])}." ]
def alt_line(inp, res):
    return f"Check the progress the other way: the earned credits plus the remaining credits is {_fmt(_r5(res['credits_earned'] + res['credits_remaining']))}, which is the total credits." 
def alt_agrees(inp, res):
    return abs(res["credits_total"] - _r5(res["credits_earned"] + res["credits_remaining"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"progress {_fmt(res['progress_pct'])}", f"credits remaining {_fmt(res['credits_remaining'])}", f"semesters left {_fmt(res['semesters_left'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total = rng.randrange(100, 100001) / 100
        earned = total * rng.randrange(0, 101) / 100
        per = rng.randrange(100, 10001) / 100
        if _r5(earned / total * 100) >= 50:
            over += 1
    return f'100 seeded degrees: {over} halfway or further and {100 - over} below halfway.'

inputs = {'credits_earned': 90, 'credits_total': 120, 'credits_per_semester': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

