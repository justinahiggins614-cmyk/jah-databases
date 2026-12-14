"""Demo program for the Recommender System Calculator Database (recommender-system-calculator-signature).
Run: python3 demo-recommender-system-calculator-signature.py
The calculator computes from the numbers given.
"""
# recommender-system-calculator-signature record 1: What A Recommender System Calculator Is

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
    users = inp.get("users")
    if not _is_whole(users) or users < 1 or users > 100000:
        return {"error": "The users must be a whole number from one to one hundred thousand."}
    users = int(users)
    catalog_items = inp.get("catalog_items")
    if not _is_whole(catalog_items) or catalog_items < 1 or catalog_items > 10000:
        return {"error": "The catalog items must be a whole number from one to ten thousand."}
    catalog_items = int(catalog_items)
    match_pct = inp.get("match_pct")
    if not _is_num(match_pct) or match_pct < 0 or match_pct > 100:
        return {"error": "The match share must be a number from zero to one hundred."}
    pairs = _r5(users * catalog_items)
    recommendations = _r5(pairs * match_pct / 100)
    per_user = _r5(recommendations / users)
    catalog_share = _r5(recommendations / catalog_items)
    return {"users": users, "catalog_items": catalog_items, "match_pct": match_pct, "pairs": pairs, "recommendations": recommendations, "per_user": per_user, "catalog_share": catalog_share}
def _inputs_phrase(inp):
    return f"a recommender system calculator of {_fmt(inp.get('users'))} users, {_fmt(inp.get('catalog_items'))} items, and {_fmt(inp.get('match_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The possible pairs are {_fmt(inp.get('users'))} times {_fmt(inp.get('catalog_items'))}, which is {_fmt(res['pairs'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The possible pairs are {_fmt(inp.get('users'))} times {_fmt(inp.get('catalog_items'))}, which is {_fmt(res['pairs'])}." , f"The recommendations are {_fmt(res['pairs'])} times {_fmt(inp.get('match_pct'))} over one hundred, which is {_fmt(res['recommendations'])}." , f"The recommendations per user are {_fmt(res['recommendations'])} over {_fmt(inp.get('users'))}, which is {_fmt(res['per_user'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the recommendations per user times the users is {_fmt(_r5(res['per_user'] * res['users']))}, which is the recommendations." 
def alt_agrees(inp, res):
    return abs(res["per_user"] * res["users"] - res["recommendations"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"possible pairs {_fmt(res['pairs'])}", f"recommendations {_fmt(res['recommendations'])}", f"recommendations per user {_fmt(res['per_user'])}", f"recommendations per item {_fmt(res['catalog_share'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        users = rng.randrange(1, 100001)
        catalog_items = rng.randrange(1, 10001)
        match_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"users": users, "catalog_items": catalog_items, "match_pct": match_pct})
        if "error" not in res and res["pairs"] > 100000.0:
            over += 1
    return f'100 seeded recommender system calculators: {over} with possible pairs over 100000 and {100 - over} at or under it.'

inputs = {'users': 1000, 'catalog_items': 100, 'match_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

