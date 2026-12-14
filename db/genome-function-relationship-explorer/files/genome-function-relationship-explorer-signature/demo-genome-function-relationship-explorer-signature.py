"""Demo program for the Genome Function Relationship Explorer Database (genome-function-relationship-explorer-signature).
Run: python3 demo-genome-function-relationship-explorer-signature.py
The calculator computes from the numbers given.
"""
# genome-function-relationship-explorer-signature record 1: What A Genome Function Relationship Explorer Is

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
    genes = inp.get("genes")
    traits = inp.get("traits")
    variants = inp.get("variants")
    links = inp.get("links")
    if not _is_whole(genes) or genes < 2 or genes > 10000:
        return {"error": "The gene count must be a whole number from two to ten thousand."}
    if not _is_whole(traits) or traits < 2 or traits > 10000:
        return {"error": "The trait count must be a whole number from two to ten thousand."}
    if not _is_whole(variants) or variants < 2 or variants > 100000:
        return {"error": "The variant count must be a whole number from two to one hundred thousand."}
    if not _is_whole(links) or links < 2 or links > 100000:
        return {"error": "The link count must be a whole number from two to one hundred thousand."}
    traits_per_gene = _r5(inp.get("traits") / inp.get("genes") if inp.get("genes") > 0 else 0)
    variants_per_gene = _r5(inp.get("variants") / inp.get("genes") if inp.get("genes") > 0 else 0)
    links_per_trait = _r5(inp.get("links") / inp.get("traits") if inp.get("traits") > 0 else 0)
    total_marks = _r5(inp.get("variants") + inp.get("links"))
    return {"genes": genes, "traits": traits, "variants": variants, "links": links, "traits_per_gene": traits_per_gene, "variants_per_gene": variants_per_gene, "links_per_trait": links_per_trait, "total_marks": total_marks}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('genes'))}, {_fmt(inp.get('traits'))}, {_fmt(inp.get('variants'))}, and {_fmt(inp.get('links'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The traits per gene is {_fmt(res['traits_per_gene'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The traits per gene are the traits over the genes, which is {_fmt(res['traits_per_gene'])}." , f"The variants per gene are the variants over the genes, which is {_fmt(res['variants_per_gene'])}." , f"The links per trait are the links over the traits, which is {_fmt(res['links_per_trait'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the traits per gene times the genes gives {_fmt(_r5(res['traits_per_gene'] * (inp.get('genes'))))} which is the trait count." 
def alt_agrees(inp, res):
    return abs(_r5(res['traits_per_gene'] * (inp.get('genes'))) - (inp.get('traits'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"traits per gene {_fmt(res['traits_per_gene'])}", f"variants per gene {_fmt(res['variants_per_gene'])}", f"links per trait {_fmt(res['links_per_trait'])}", f"total marks {_fmt(res['total_marks'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'genes': rng.randrange(2, 10001), 'traits': rng.randrange(2, 10001), 'variants': rng.randrange(2, 100001), 'links': rng.randrange(2, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["traits_per_gene"] > 2.0:
            over += 1
    return f'100 seeded sets: {over} have a traits per gene above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'genes': 20, 'traits': 40, 'variants': 200, 'links': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

