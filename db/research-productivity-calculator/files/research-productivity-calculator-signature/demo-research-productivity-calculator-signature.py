"""Demo program for the Research Productivity Calculator Database (research-productivity-calculator-signature).
Run: python3 demo-research-productivity-calculator-signature.py
The calculator computes from the numbers given.
"""
# research-productivity-calculator-signature record 1: What A Research Productivity Calculator Is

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
    papers = inp.get("papers")
    years = inp.get("years")
    cites = inp.get("citations")
    authors = inp.get("authors")
    if not _is_whole(papers) or papers < 0 or papers > 100000:
        return {"error": "The papers must be a whole number from zero to one hundred thousand."}
    if not _is_whole(years) or years < 1 or years > 100:
        return {"error": "The years must be a whole number from one to one hundred."}
    if not _is_whole(cites) or cites < 0 or cites > 1000000:
        return {"error": "The citations must be a whole number from zero to one million."}
    if not _is_whole(authors) or authors < 1 or authors > 100000:
        return {"error": "The authors must be a whole number from one to one hundred thousand."}
    ppy = _r5(papers / years)
    cpy = _r5(cites / years)
    cpp = _r5(cites / papers) if papers > 0 else 0.0
    ppa = _r5(papers / authors)
    return {"papers": int(papers), "years": int(years), "citations": int(cites), "authors": int(authors),
            "papers_per_year": ppy, "citations_per_year": cpy,
            "citations_per_paper": cpp, "papers_per_author": ppa}
def _inputs_phrase(inp):
    return f"a group with {_fmt(inp.get('papers'))} papers over {_fmt(inp.get('years'))} years, {_fmt(inp.get('citations'))} citations, and {_fmt(inp.get('authors'))} authors" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The papers per year are the papers over the years, which is {_fmt(res['papers_per_year'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The papers per year are the papers {_fmt(inp.get('papers'))} over the years {_fmt(inp.get('years'))}, which is {_fmt(res['papers_per_year'])}." , f"The citations per year are the citations {_fmt(inp.get('citations'))} over the years {_fmt(inp.get('years'))}, which is {_fmt(res['citations_per_year'])}." , f"The citations per paper are the citations {_fmt(inp.get('citations'))} over the papers {_fmt(inp.get('papers'))}, which is {_fmt(res['citations_per_paper'])}. The papers per author are {_fmt(res['papers_per_author'])}." ]
def alt_line(inp, res):
    return f"Check the papers the other way: the papers per year times the years is {_fmt(_r5(res['papers_per_year'] * res['years']))}, which is the papers." 
def alt_agrees(inp, res):
    return abs(res["papers"] - _r5(res["papers_per_year"] * res["years"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"papers per year {_fmt(res['papers_per_year'])}", f"citations per year {_fmt(res['citations_per_year'])}", f"citations per paper {_fmt(res['citations_per_paper'])}", f"papers per author {_fmt(res['papers_per_author'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        papers = rng.randrange(0, 100001)
        years = rng.randrange(1, 101)
        cites = rng.randrange(0, 1000001)
        authors = rng.randrange(1, 100001)
        if _r5(papers / years) > 5:
            over += 1
    return f'100 seeded groups: {over} with over five papers per year and {100 - over} at or under it.'

inputs = {'papers': 30, 'years': 5, 'citations': 600, 'authors': 3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

