"""Demo program for the Calculator-to-Patent Specification Database (calculator-to-patent-specification-signature).
Run: python3 demo-calculator-to-patent-specification-signature.py
The calculator computes from the numbers given.
"""
# calculator-to-patent-specification-signature record 1: What A Calculator-to-Patent Specification Is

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
    claims = inp.get("claims")
    pages = inp.get("pages")
    figures = inp.get("figures")
    days = inp.get("days")
    if not _is_whole(inp.get("claims")) or inp.get("claims") < 1 or inp.get("claims") > 500:
        return {"error": "The claim count must be a whole number from one to five hundred."}
    if not _is_whole(inp.get("pages")) or inp.get("pages") < 1 or inp.get("pages") > 1000:
        return {"error": "The page count must be a whole number from one to one thousand."}
    if not _is_whole(inp.get("figures")) or inp.get("figures") < 1 or inp.get("figures") > 500:
        return {"error": "The figure count must be a whole number from one to five hundred."}
    if not _is_whole(inp.get("days")) or inp.get("days") < 1 or inp.get("days") > 365:
        return {"error": "The day count must be a whole number from one to three hundred and sixty-five."}
    total = _r5(claims * pages)
    per_c = _r5(total / figures)
    per_d = _r5(total / days)
    combined = _r5(figures * days)
    return {"claims": claims, "pages": pages, "figures": figures, "days": days, "total": total, "per_c": per_c, "per_d": per_d, "combined": combined}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('claims'))}, {_fmt(inp.get('pages'))}, {_fmt(inp.get('figures'))}, and {_fmt(inp.get('days'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The claim pages per figure is {_fmt(res['per_c'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('claims'))} times {_fmt(inp.get('pages'))}, which is {_fmt(res['total'])}." , f"The claim pages per figure is the total over {_fmt(inp.get('figures'))}, which is {_fmt(res['per_c'])}." , f"The claim pages per day is the total over {_fmt(inp.get('days'))}, which is {_fmt(res['per_d'])}." ]
def alt_line(inp, res):
    return f"Check the claim pages per figure the other way: the total over {_fmt(inp.get('figures'))} is {_fmt(_r5(res['total'] / inp.get('figures')))}, which is the claim pages per figure." 
def alt_agrees(inp, res):
    return abs(res["per_c"] - res["total"] / res["figures"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"claim pages {_fmt(res['total'])}", f"claim pages per figure {_fmt(res['per_c'])}", f"claim pages per day {_fmt(res['per_d'])}", f"figure days {_fmt(res['combined'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"claims": rng.randrange(1, 501), "pages": rng.randrange(1, 1001), "figures": rng.randrange(1, 501), "days": rng.randrange(1, 366)}
        res = calc_compute(inp)
        if res["total"] > 1000:
            over += 1
    return f'100 seeded calculator-to-patent specifications: {over} over one thousand in total and {100 - over} at or under one thousand in total.'

inputs = {'claims': 10, 'pages': 4, 'figures': 8, 'days': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

