"""Demo program for the Genome Comparison Calculator Database (genome-comparison-calculator-signature).
Run: python3 demo-genome-comparison-calculator-signature.py
The calculator computes from the numbers given.
"""
# genome-comparison-calculator-signature record 1: What A Genome Comparison Calculator Is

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

def calc_compute(inp):
    a = inp.get("genome_a_genes")
    b = inp.get("genome_b_genes")
    s = inp.get("shared_genes")
    for key, val in (("genome_a_genes", a), ("genome_b_genes", b)):
        if not _is_whole(val) or val < 0 or val > 100000:
            return {"error": "Each genome size must be a whole number from zero to one hundred thousand."}
    a, b = int(a), int(b)
    if not _is_whole(s) or s < 0 or s > min(a, b):
        return {"error": "The shared genes must be a whole number no greater than the smaller genome."}
    s = int(s)
    union = a + b - s
    return {"genome_a_genes": a, "genome_b_genes": b, "shared_genes": s,
            "union": union,
            "jaccard": _r5(s / union) if union > 0 else 0.0,
            "unique_a": a - s, "unique_b": b - s}

def _inputs_phrase(inp):
    return (f"Genomes of {_fmt(inp.get('genome_a_genes'))} and {_fmt(inp.get('genome_b_genes'))} genes "
            f"sharing {_fmt(inp.get('shared_genes'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The union is {_fmt(inp.get('genome_a_genes'))} plus {_fmt(inp.get('genome_b_genes'))} "
            f"minus {_fmt(inp.get('shared_genes'))}, which is {_fmt(res['union'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The union is {_fmt(inp.get('genome_a_genes'))} plus {_fmt(inp.get('genome_b_genes'))} minus {_fmt(inp.get('shared_genes'))}, which is {_fmt(res['union'])}.",
            f"The similarity is {_fmt(inp.get('shared_genes'))} over {_fmt(res['union'])}, which is {_fmt(res['jaccard'])}.",
            f"The genes unique to the first genome are {_fmt(inp.get('genome_a_genes'))} minus {_fmt(inp.get('shared_genes'))}, which is {_fmt(res['unique_a'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the unique genes plus the shared genes are "
            f"{_fmt(res['unique_a'])} plus {_fmt(res['unique_b'])} plus {_fmt(inp.get('shared_genes'))}, which is "
            f"{_fmt(res['unique_a'] + res['unique_b'] + inp.get('shared_genes'))}, the union.")

def alt_agrees(inp, res):
    return res["unique_a"] + res["unique_b"] + inp.get("shared_genes") == res["union"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"union {_fmt(res['union'])}",
            f"similarity {_fmt(res['jaccard'])}",
            f"unique A genes {_fmt(res['unique_a'])}",
            f"unique B genes {_fmt(res['unique_b'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(50, 250)
        b = rng.randrange(50, 250)
        s = rng.randrange(0, min(a, b) + 1)
        if a + b - s == 0:
            continue
        if s / (a + b - s) > 0.25:
            over += 1
    return f"100 seeded comparisons: {over} with a similarity above one quarter and {100 - over} at or under it."

inputs = {'genome_a_genes': 100, 'genome_b_genes': 80, 'shared_genes': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

