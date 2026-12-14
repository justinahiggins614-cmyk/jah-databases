"""Demo program for the H-Index Calculator Database (h-index-calculator-signature).
Run: python3 demo-h-index-calculator-signature.py
The calculator computes from the numbers given.
"""
# h-index-calculator-signature record 1: What An H-Index Calculator Is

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
    total = inp.get("total_citations")
    papers = inp.get("papers")
    maxc = inp.get("max_citations")
    if not _is_whole(total) or total < 0 or total > 1000000:
        return {"error": "The total citations must be a whole number from zero to one million."}
    if not _is_whole(papers) or papers < 1 or papers > 10000:
        return {"error": "The papers must be a whole number from one to ten thousand."}
    if not _is_whole(maxc) or maxc < 0 or maxc > 1000000:
        return {"error": "The most citations must be a whole number from zero to one million."}
    h = math.isqrt(total)
    h = min(h, papers)
    cpp = _r5(total / papers)
    return {"total_citations": int(total), "papers": int(papers), "max_citations": int(maxc),
            "h_index_estimate": h, "h_index_ceiling": min(papers, math.isqrt(total)),
            "citations_per_paper": cpp}
def _inputs_phrase(inp):
    return f"a researcher with {_fmt(inp.get('total_citations'))} citations across {_fmt(inp.get('papers'))} papers, the most cited at {_fmt(inp.get('max_citations'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The h-index estimate is the square root of the total citations, rounded down, which is {_fmt(res['h_index_estimate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The h-index estimate is the square root of the total citations {_fmt(inp.get('total_citations'))}, rounded down and capped at the papers {_fmt(inp.get('papers'))}, which is {_fmt(res['h_index_estimate'])}." , f"The ceiling is the smaller of the papers {_fmt(inp.get('papers'))} and the square root estimate, which is {_fmt(res['h_index_ceiling'])}." , f"The citations per paper are the total citations {_fmt(inp.get('total_citations'))} over the papers {_fmt(inp.get('papers'))}, which is {_fmt(res['citations_per_paper'])}." ]
def alt_line(inp, res):
    return f"Check the estimate the other way: the estimate squared is {_fmt(_r5(res['h_index_estimate'] * res['h_index_estimate']))}, which sits under the total citations." 
def alt_agrees(inp, res):
    return res["h_index_estimate"] * res["h_index_estimate"] <= res["total_citations"]
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"h-index estimate {_fmt(res['h_index_estimate'])}", f"h-index ceiling {_fmt(res['h_index_ceiling'])}", f"citations per paper {_fmt(res['citations_per_paper'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total = rng.randrange(0, 1000001)
        papers = rng.randrange(1, 10001)
        maxc = rng.randrange(0, 1000001)
        if min(math.isqrt(total), papers) >= 20:
            over += 1
    return f'100 seeded researchers: {over} with an h-index estimate of twenty or more and {100 - over} below it.'

inputs = {'total_citations': 400, 'papers': 25, 'max_citations': 60}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

