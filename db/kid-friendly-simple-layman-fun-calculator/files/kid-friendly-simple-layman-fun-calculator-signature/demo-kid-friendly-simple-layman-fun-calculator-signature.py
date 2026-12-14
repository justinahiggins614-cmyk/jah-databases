"""Demo program for the Kid Friendly Simple Layman Fun Calculator Database (kid-friendly-simple-layman-fun-calculator-signature).
Run: python3 demo-kid-friendly-simple-layman-fun-calculator-signature.py
The calculator computes from the numbers given.
"""
# kid-friendly-simple-layman-fun-calculator-signature record 1: What A Kid Friendly Simple Layman Fun Calculator Is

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
    toy = inp.get("toys")
    fri = inp.get("friends")
    tre = inp.get("treats")
    if not _is_whole(toy) or toy < 1 or toy > 100:
        return {"error": "The toys must be a whole number from one to one hundred."}
    if not _is_whole(fri) or fri < 1 or fri > 20:
        return {"error": "The friends must be a whole number from one to twenty."}
    if not _is_whole(tre) or tre < 1 or tre > 100:
        return {"error": "The treats must be a whole number from one to one hundred."}
    per_friend = _r5(toy / fri)
    total = toy + tre
    share = _r5(tre / fri)
    fun = _r5(total / fri)
    return {"toys": toy, "friends": fri, "treats": tre,
            "per_friend": per_friend, "total": total,
            "share": share, "fun_score": fun}
def _inputs_phrase(inp):
    return f"a party with {_fmt(inp.get('toys'))} toys and {_fmt(inp.get('treats'))} treats shared among {_fmt(inp.get('friends'))} friends" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The per friend is {_fmt(inp.get('toys'))} over {_fmt(inp.get('friends'))}, which is {_fmt(res['per_friend'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The per friend is {_fmt(inp.get('toys'))} over {_fmt(inp.get('friends'))}, which is {_fmt(res['per_friend'])}." , f"The total is {_fmt(inp.get('toys'))} plus {_fmt(inp.get('treats'))}, which is {_fmt(res['total'])}." , f"The fun score is {_fmt(res['total'])} over {_fmt(inp.get('friends'))}, which is {_fmt(res['fun_score'])}." ]
def alt_line(inp, res):
    return f"Check the toys the other way: the per friend times the friends is {_fmt(_r5(res['per_friend'] * res['friends']))}, which is the toys." 
def alt_agrees(inp, res):
    return abs(res["toys"] - res["per_friend"] * res["friends"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"per friend {_fmt(res['per_friend'])}", f"total {_fmt(res['total'])}", f"share {_fmt(res['share'])}", f"fun score {_fmt(res['fun_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"toys": rng.randrange(1, 101), "friends": rng.randrange(1, 21), "treats": rng.randrange(1, 101)}
        res = calc_compute(inp)
        if res["total"] > 20:
            over += 1
    return f'100 seeded kid friendly simple layman fun calculators: {over} over twenty items in total and {100 - over} at or under twenty items in total.'

inputs = {'toys': 20, 'friends': 4, 'treats': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

