"""Demo program for the Semantic Search Calculator Database (semantic-search-calculator-signature).
Run: python3 demo-semantic-search-calculator-signature.py
The calculator computes from the numbers given.
"""
# semantic-search-calculator-signature record 1: What A Semantic Search Calculator Is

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
    query_terms = inp.get("query_terms")
    if not _is_whole(query_terms) or query_terms < 1 or query_terms > 100:
        return {"error": "The query terms must be a whole number from one to one hundred."}
    query_terms = int(query_terms)
    documents = inp.get("documents")
    if not _is_whole(documents) or documents < 1 or documents > 100000:
        return {"error": "The documents must be a whole number from one to one hundred thousand."}
    documents = int(documents)
    threshold_pct = inp.get("threshold_pct")
    if not _is_num(threshold_pct) or threshold_pct < 0 or threshold_pct > 100:
        return {"error": "The threshold share must be a number from zero to one hundred."}
    comparisons = _r5(query_terms * documents)
    matches = _r5(comparisons * threshold_pct / 100)
    per_term = _r5(matches / query_terms)
    unmatched = _r5(comparisons - matches)
    return {"query_terms": query_terms, "documents": documents, "threshold_pct": threshold_pct, "comparisons": comparisons, "matches": matches, "per_term": per_term, "unmatched": unmatched}
def _inputs_phrase(inp):
    return f"a semantic search calculator of {_fmt(inp.get('query_terms'))} terms, {_fmt(inp.get('documents'))} documents, and {_fmt(inp.get('threshold_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The comparisons are {_fmt(inp.get('query_terms'))} times {_fmt(inp.get('documents'))}, which is {_fmt(res['comparisons'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The comparisons are {_fmt(inp.get('query_terms'))} times {_fmt(inp.get('documents'))}, which is {_fmt(res['comparisons'])}." , f"The matches are {_fmt(res['comparisons'])} times {_fmt(inp.get('threshold_pct'))} over one hundred, which is {_fmt(res['matches'])}." , f"The matches per term are {_fmt(res['matches'])} over {_fmt(inp.get('query_terms'))}, which is {_fmt(res['per_term'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the matches plus the unmatched is {_fmt(_r5(res['matches'] + res['unmatched']))}, which is the comparisons." 
def alt_agrees(inp, res):
    return abs(res["matches"] + res["unmatched"] - res["comparisons"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"comparisons {_fmt(res['comparisons'])}", f"matches {_fmt(res['matches'])}", f"matches per term {_fmt(res['per_term'])}", f"unmatched comparisons {_fmt(res['unmatched'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        query_terms = rng.randrange(1, 101)
        documents = rng.randrange(1, 100001)
        threshold_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"query_terms": query_terms, "documents": documents, "threshold_pct": threshold_pct})
        if "error" not in res and res["comparisons"] > 10000.0:
            over += 1
    return f'100 seeded semantic search calculators: {over} with comparisons over 10000 and {100 - over} at or under it.'

inputs = {'query_terms': 10, 'documents': 1000, 'threshold_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

