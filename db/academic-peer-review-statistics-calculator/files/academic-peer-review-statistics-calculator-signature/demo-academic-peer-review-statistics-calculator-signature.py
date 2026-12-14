"""Demo program for the Academic Peer Review Statistics Calculator Database (academic-peer-review-statistics-calculator-signature).
Run: python3 demo-academic-peer-review-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# academic-peer-review-statistics-calculator-signature record 1: What An Academic Peer Review Statistics Calculator Is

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
    sub = inp.get("submitted")
    acc = inp.get("accepted")
    days = inp.get("total_review_days")
    rev = inp.get("reviews")
    if not _is_whole(sub) or sub < 1 or sub > 100000:
        return {"error": "The submitted papers must be a whole number from one to one hundred thousand."}
    if not _is_whole(acc) or acc < 0 or acc > 100000 or acc > sub:
        return {"error": "The accepted papers must be a whole number from zero to the submitted papers."}
    if not _is_whole(days) or days < 0 or days > 1000000:
        return {"error": "The total review days must be a whole number from zero to one million."}
    if not _is_whole(rev) or rev < 1 or rev > 100000:
        return {"error": "The reviews must be a whole number from one to one hundred thousand."}
    ap = _r5(acc / sub * 100)
    rj = _r5(100 - ap)
    ad = _r5(days / rev)
    return {"submitted": int(sub), "accepted": int(acc), "total_review_days": int(days),
            "reviews": int(rev), "acceptance_pct": ap, "rejection_pct": rj,
            "avg_review_days": ad}
def _inputs_phrase(inp):
    return f"a journal with {_fmt(inp.get('submitted'))} submitted papers, {_fmt(inp.get('accepted'))} accepted, {_fmt(inp.get('total_review_days'))} review days, and {_fmt(inp.get('reviews'))} reviews" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The acceptance percent is the accepted papers over the submitted papers, times one hundred, which is {_fmt(res['acceptance_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The acceptance percent is the accepted papers {_fmt(inp.get('accepted'))} over the submitted papers {_fmt(inp.get('submitted'))}, times one hundred, which is {_fmt(res['acceptance_pct'])}." , f"The rejection percent is one hundred minus the acceptance percent {_fmt(res['acceptance_pct'])}, which is {_fmt(res['rejection_pct'])}." , f"The average review days are the total review days {_fmt(inp.get('total_review_days'))} over the reviews {_fmt(inp.get('reviews'))}, which is {_fmt(res['avg_review_days'])}." ]
def alt_line(inp, res):
    return f"Check the acceptance the other way: the acceptance plus the rejection is {_fmt(_r5(res['acceptance_pct'] + res['rejection_pct']))}, which is one hundred." 
def alt_agrees(inp, res):
    return abs(100 - _r5(res["acceptance_pct"] + res["rejection_pct"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"acceptance percent {_fmt(res['acceptance_pct'])}", f"rejection percent {_fmt(res['rejection_pct'])}", f"average review days {_fmt(res['avg_review_days'])}"]
def seeded_hundred():
    rng = random.Random(7)
    under = 0
    for _ in range(100):
        sub = rng.randrange(1, 100001)
        acc = rng.randrange(0, sub + 1)
        days = rng.randrange(0, 1000001)
        rev = rng.randrange(1, 100001)
        ap = _r5(acc / sub * 100)
        if ap < 30:
            under += 1
    return f'100 seeded samples: {under} under thirty percent accepted and {100 - under} at or over thirty.'

inputs = {'submitted': 200, 'accepted': 60, 'total_review_days': 900, 'reviews': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

