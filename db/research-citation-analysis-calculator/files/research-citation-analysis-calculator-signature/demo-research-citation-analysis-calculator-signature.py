"""Demo program for the Research Citation Analysis Calculator Database (research-citation-analysis-calculator-signature).
Run: python3 demo-research-citation-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# research-citation-analysis-calculator-signature record 1: What A Research Citation Analysis Calculator Is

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
    selfc = inp.get("self_citations")
    if not _is_whole(total) or total < 0 or total > 1000000:
        return {"error": "The total citations must be a whole number from zero to one million."}
    if not _is_whole(papers) or papers < 1 or papers > 10000:
        return {"error": "The papers must be a whole number from one to ten thousand."}
    if not _is_whole(selfc) or selfc < 0 or selfc > 1000000 or selfc > total:
        return {"error": "The self citations must be a whole number from zero to the total citations."}
    cpp = _r5(total / papers)
    sr = _r5(selfc / total * 100) if total > 0 else 0.0
    ns = _r5(total - selfc)
    return {"total_citations": int(total), "papers": int(papers), "self_citations": int(selfc),
            "citations_per_paper": cpp, "self_citation_rate": sr, "non_self_citations": ns}
def _inputs_phrase(inp):
    return f"a body of work with {_fmt(inp.get('total_citations'))} citations across {_fmt(inp.get('papers'))} papers, {_fmt(inp.get('self_citations'))} of them self citations" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The citations per paper are the total citations over the papers, which is {_fmt(res['citations_per_paper'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The citations per paper are the total citations {_fmt(inp.get('total_citations'))} over the papers {_fmt(inp.get('papers'))}, which is {_fmt(res['citations_per_paper'])}." , f"The self-citation rate is the self citations {_fmt(inp.get('self_citations'))} over the total citations {_fmt(inp.get('total_citations'))}, times one hundred, which is {_fmt(res['self_citation_rate'])}." , f"The non-self citations are the total citations {_fmt(inp.get('total_citations'))} minus the self citations {_fmt(inp.get('self_citations'))}, which is {_fmt(res['non_self_citations'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the self citations plus the non-self citations is {_fmt(_r5(res['self_citations'] + res['non_self_citations']))}, which is the total citations." 
def alt_agrees(inp, res):
    return abs(res["total_citations"] - _r5(res["self_citations"] + res["non_self_citations"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"citations per paper {_fmt(res['citations_per_paper'])}", f"self-citation rate {_fmt(res['self_citation_rate'])}", f"non-self citations {_fmt(res['non_self_citations'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total = rng.randrange(0, 1000001)
        papers = rng.randrange(1, 10001)
        selfc = rng.randrange(0, total + 1)
        if total > 0 and _r5(selfc / total * 100) > 10:
            over += 1
    return f'100 seeded bodies of work: {over} with a self-citation rate over ten percent and {100 - over} at or under it.'

inputs = {'total_citations': 500, 'papers': 20, 'self_citations': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

