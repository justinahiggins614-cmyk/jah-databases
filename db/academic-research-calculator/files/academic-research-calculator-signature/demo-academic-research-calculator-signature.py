"""Demo program for the Academic Research Calculator Database (academic-research-calculator-signature).
Run: python3 demo-academic-research-calculator-signature.py
The calculator computes from the numbers given.
"""
# academic-research-calculator-signature record 1: What A Academic Research Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def calc_compute(inp):
    papers_read = inp.get("papers_read")
    if not _is_whole(papers_read) or papers_read < 0 or papers_read > 1000:
        return {"error": "The papers read must be a whole number from zero to one thousand."}
    papers_read = int(papers_read)
    total_papers = inp.get("total_papers")
    if not _is_whole(total_papers) or total_papers < 1 or total_papers > 1000:
        return {"error": "The total papers must be a whole number from one to one thousand."}
    total_papers = int(total_papers)
    citations = inp.get("citations")
    if not _is_whole(citations) or citations < 0 or citations > 100000:
        return {"error": "The citations found must be a whole number from zero to one hundred thousand."}
    citations = int(citations)
    if papers_read > total_papers:
        return {"error": "The papers read cannot be more than the total papers."}
    reading_percent = _r5(100 * papers_read / total_papers)
    papers_remaining = total_papers - papers_read
    citations_per_paper = _r5(citations / papers_read) if papers_read > 0 else 0.0
    papers_per_citation = _r5(papers_read / citations) if citations > 0 else 0.0
    return {"papers_read": papers_read, "total_papers": total_papers, "citations": citations, "reading_percent": reading_percent, "papers_remaining": papers_remaining, "citations_per_paper": citations_per_paper, "papers_per_citation": papers_per_citation}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('papers_read'))} of {_fmt(inp.get('total_papers'))} papers with {_fmt(inp.get('citations'))} citations found"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The reading is {_fmt(inp.get('papers_read'))} of {_fmt(inp.get('total_papers'))}, which is {_fmt(res['reading_percent'])} percent."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The reading is {_fmt(inp.get('papers_read'))} of {_fmt(inp.get('total_papers'))}, which is {_fmt(res['reading_percent'])} percent.",
            f"The papers remaining are {_fmt(inp.get('total_papers'))} minus {_fmt(inp.get('papers_read'))}, which is {_fmt(res['papers_remaining'])}.",
            f"The citations per paper are {_fmt(inp.get('citations'))} over {_fmt(inp.get('papers_read'))}, which is {_fmt(res['citations_per_paper'])}."]

def alt_line(inp, res):
    return f"Add them back: the papers read plus the papers remaining are {_fmt(inp.get('total_papers'))} papers in all."

def alt_agrees(inp, res):
    return int(inp.get("papers_read")) + res["papers_remaining"] == int(inp.get("total_papers"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"reading percent {_fmt(res['reading_percent'])}",
            f"papers remaining {_fmt(res['papers_remaining'])}",
            f"citations per paper {_fmt(res['citations_per_paper'])}",
            f"papers per citation {_fmt(res['papers_per_citation'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(0, 41)
        t = rng.randrange(40, 81)
        if r * 100 // t > 75:
            over += 1
    return f"100 seeded reading lists: {over} over seventy-five percent and {100 - over} at or under it."

inputs = {'papers_read': 30, 'total_papers': 40, 'citations': 90}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

