"""Demo program for the Universal Knowledge Discovery Engine Database (universal-knowledge-discovery-engine-signature).
Run: python3 demo-universal-knowledge-discovery-engine-signature.py
The calculator computes from the numbers given.
"""
# universal-knowledge-discovery-engine-signature record 1: What A Universal Knowledge Discovery Engine Is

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
    doc = inp.get("documents")
    pat = inp.get("patterns")
    rul = inp.get("rules")
    if not _is_whole(doc) or doc < 100 or doc > 100000:
        return {"error": "The documents must be a whole number from one hundred to one hundred thousand."}
    if not _is_whole(pat) or pat < 10 or pat > 1000:
        return {"error": "The patterns must be a whole number from ten to one thousand."}
    if not _is_whole(rul) or rul < 1 or rul > 100:
        return {"error": "The rules must be a whole number from one to one hundred."}
    coverage = _r5(pat / doc * 100)
    per_pattern = _r5(rul / pat)
    total = pat * rul
    per_doc = _r5(total / doc)
    return {"documents": doc, "patterns": pat, "rules": rul,
            "coverage_pct": coverage, "rules_per_pattern": per_pattern,
            "total_findings": total, "findings_per_document": per_doc}
def _inputs_phrase(inp):
    return f"a collection of {_fmt(inp.get('documents'))} documents with {_fmt(inp.get('patterns'))} patterns and {_fmt(inp.get('rules'))} rules" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The coverage is {_fmt(inp.get('patterns'))} over {_fmt(inp.get('documents'))} times one hundred, which is {_fmt(res['coverage_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The coverage is {_fmt(inp.get('patterns'))} over {_fmt(inp.get('documents'))} times one hundred, which is {_fmt(res['coverage_pct'])}." , f"The rules per pattern are {_fmt(inp.get('rules'))} over {_fmt(inp.get('patterns'))}, which is {_fmt(res['rules_per_pattern'])}." , f"The total findings are {_fmt(inp.get('patterns'))} times {_fmt(inp.get('rules'))}, which is {_fmt(res['total_findings'])}." ]
def alt_line(inp, res):
    return f"Check the total findings the other way: the findings per document times the documents are {_fmt(_r5(res['findings_per_document'] * res['documents']))}, which is the total findings." 
def alt_agrees(inp, res):
    return abs(res["total_findings"] - res["findings_per_document"] * res["documents"]) <= 50
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"coverage {_fmt(res['coverage_pct'])}", f"rules per pattern {_fmt(res['rules_per_pattern'])}", f"total findings {_fmt(res['total_findings'])}", f"findings per document {_fmt(res['findings_per_document'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"documents": rng.randrange(100, 100001), "patterns": rng.randrange(10, 1001), "rules": rng.randrange(1, 101)}
        res = calc_compute(inp)
        if res["total_findings"] > 1000:
            over += 1
    return f'100 seeded universal knowledge discovery engines: {over} over one thousand findings in total and {100 - over} at or under one thousand findings in total.'

inputs = {'documents': 1000, 'patterns': 100, 'rules': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

