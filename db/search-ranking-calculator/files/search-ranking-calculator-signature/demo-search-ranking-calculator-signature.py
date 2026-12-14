"""Demo program for the Search Ranking Calculator Database (search-ranking-calculator-signature).
Run: python3 demo-search-ranking-calculator-signature.py
The calculator computes from the numbers given.
"""
# search-ranking-calculator-signature record 1: What A Search Ranking Calculator Is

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
    retrieved = inp.get("retrieved")
    if not _is_whole(retrieved) or retrieved < 1 or retrieved > 100000:
        return {"error": "The retrieved count must be a whole number from one to one hundred thousand."}
    retrieved = int(retrieved)
    relevance_pct = inp.get("relevance_pct")
    if not _is_num(relevance_pct) or relevance_pct < 0 or relevance_pct > 100:
        return {"error": "The relevance share must be a number from zero to one hundred."}
    mean_rank = inp.get("mean_rank")
    if not _is_num(mean_rank) or mean_rank < 1 or mean_rank > 100:
        return {"error": "The mean rank must be a number from one to one hundred."}
    relevant = _r5(retrieved * relevance_pct / 100)
    missed = _r5(retrieved - relevant)
    rank_score = _r5(100 / mean_rank)
    quality = _r5(relevant * rank_score / 100)
    return {"retrieved": retrieved, "relevance_pct": relevance_pct, "mean_rank": mean_rank, "relevant": relevant, "missed": missed, "rank_score": rank_score, "quality": quality}
def _inputs_phrase(inp):
    return f"a search ranking calculator of {_fmt(inp.get('retrieved'))} documents, {_fmt(inp.get('relevance_pct'))} percent, and {_fmt(inp.get('mean_rank'))} places"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The relevant count is {_fmt(inp.get('retrieved'))} times {_fmt(inp.get('relevance_pct'))} over one hundred, which is {_fmt(res['relevant'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The relevant count is {_fmt(inp.get('retrieved'))} times {_fmt(inp.get('relevance_pct'))} over one hundred, which is {_fmt(res['relevant'])}." , f"The missed count is {_fmt(inp.get('retrieved'))} minus {_fmt(res['relevant'])}, which is {_fmt(res['missed'])}." , f"The rank score is one hundred over {_fmt(inp.get('mean_rank'))}, which is {_fmt(res['rank_score'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the relevant plus the missed is {_fmt(_r5(res['relevant'] + res['missed']))}, which is the retrieved count." 
def alt_agrees(inp, res):
    return abs(res["relevant"] + res["missed"] - res["retrieved"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"relevant count {_fmt(res['relevant'])}", f"missed count {_fmt(res['missed'])}", f"rank score {_fmt(res['rank_score'])}", f"quality score {_fmt(res['quality'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        retrieved = rng.randrange(1, 100001)
        relevance_pct = rng.randrange(0, 10001) / 100
        mean_rank = rng.randrange(100, 10001) / 100
        res = calc_compute({"retrieved": retrieved, "relevance_pct": relevance_pct, "mean_rank": mean_rank})
        if "error" not in res and res["relevant"] > 400.0:
            over += 1
    return f'100 seeded search ranking calculators: {over} with relevant count over 400 and {100 - over} at or under it.'

inputs = {'retrieved': 1000, 'relevance_pct': 40, 'mean_rank': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

