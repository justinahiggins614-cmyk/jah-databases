"""Demo program for the Bibliometric Analysis Calculator Database (bibliometric-analysis-calculator-signature).
Run: python3 demo-bibliometric-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# bibliometric-analysis-calculator-signature record 1: What A Bibliometric Analysis Calculator Is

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
    cites = inp.get("citations")
    papers = inp.get("papers")
    authors = inp.get("authors")
    single = inp.get("single_author_papers")
    if not _is_whole(cites) or cites < 0 or cites > 1000000:
        return {"error": "The citations must be a whole number from zero to one million."}
    if not _is_whole(papers) or papers < 1 or papers > 10000:
        return {"error": "The papers must be a whole number from one to ten thousand."}
    if not _is_whole(authors) or authors < 1 or authors > 100000:
        return {"error": "The authors must be a whole number from one to one hundred thousand."}
    if not _is_whole(single) or single < 0 or single > 10000 or single > papers:
        return {"error": "The single-author papers must be a whole number from zero to the papers."}
    cpp = _r5(cites / papers)
    app = _r5(authors / papers)
    ss = _r5(single / papers * 100)
    return {"citations": int(cites), "papers": int(papers), "authors": int(authors),
            "single_author_papers": int(single),
            "citations_per_paper": cpp, "authors_per_paper": app, "single_author_share": ss}
def _inputs_phrase(inp):
    return f"a field with {_fmt(inp.get('citations'))} citations across {_fmt(inp.get('papers'))} papers by {_fmt(inp.get('authors'))} authors, {_fmt(inp.get('single_author_papers'))} of them single-author papers" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The citations per paper are the citations over the papers, which is {_fmt(res['citations_per_paper'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The citations per paper are the citations {_fmt(inp.get('citations'))} over the papers {_fmt(inp.get('papers'))}, which is {_fmt(res['citations_per_paper'])}." , f"The authors per paper are the authors {_fmt(inp.get('authors'))} over the papers {_fmt(inp.get('papers'))}, which is {_fmt(res['authors_per_paper'])}." , f"The single-author share is the single-author papers {_fmt(inp.get('single_author_papers'))} over the papers {_fmt(inp.get('papers'))}, times one hundred, which is {_fmt(res['single_author_share'])}." ]
def alt_line(inp, res):
    return f"Check the single-author share the other way: the single-author papers times one hundred over the share is {_fmt(_r5(res['single_author_papers'] * 100 / res['single_author_share']))}, which is the papers." 
def alt_agrees(inp, res):
    return abs(res["papers"] - _r5(res["single_author_papers"] * 100 / res["single_author_share"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"citations per paper {_fmt(res['citations_per_paper'])}", f"authors per paper {_fmt(res['authors_per_paper'])}", f"single-author share {_fmt(res['single_author_share'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cites = rng.randrange(0, 1000001)
        papers = rng.randrange(1, 10001)
        authors = rng.randrange(1, 100001)
        single = rng.randrange(0, papers + 1)
        if _r5(cites / papers) > 20:
            over += 1
    return f'100 seeded fields: {over} with over twenty citations per paper and {100 - over} at or under it.'

inputs = {'citations': 800, 'papers': 40, 'authors': 120, 'single_author_papers': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

