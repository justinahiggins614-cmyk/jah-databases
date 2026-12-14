"""Demo program for the Universal Research to Production Generator Database (universal-research-to-production-generator-signature).
Run: python3 demo-universal-research-to-production-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-research-to-production-generator-signature record 1: What A Universal Research to Production Generator Is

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
    pap = inp.get("papers")
    pro = inp.get("prototypes")
    prd = inp.get("products")
    if not _is_whole(pap) or pap < 10 or pap > 500:
        return {"error": "The papers must be a whole number from ten to five hundred."}
    if not _is_whole(pro) or pro < 1 or pro > 50:
        return {"error": "The prototypes must be a whole number from one to fifty."}
    if not _is_whole(prd) or prd < 1 or prd > 20:
        return {"error": "The products must be a whole number from one to twenty."}
    per_paper = _r5(pro / pap)
    per_proto = _r5(prd / pro)
    conv = _r5(prd / pap * 100)
    total = pap + pro + prd
    return {"papers": pap, "prototypes": pro, "products": prd,
            "prototypes_per_paper": per_paper, "products_per_prototype": per_proto,
            "conversion_pct": conv, "total_artifacts": total}
def _inputs_phrase(inp):
    return f"a pipeline of {_fmt(inp.get('papers'))} papers with {_fmt(inp.get('prototypes'))} prototypes and {_fmt(inp.get('products'))} products" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The prototypes per paper are {_fmt(inp.get('prototypes'))} over {_fmt(inp.get('papers'))}, which is {_fmt(res['prototypes_per_paper'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The prototypes per paper are {_fmt(inp.get('prototypes'))} over {_fmt(inp.get('papers'))}, which is {_fmt(res['prototypes_per_paper'])}." , f"The products per prototype are {_fmt(inp.get('products'))} over {_fmt(inp.get('prototypes'))}, which is {_fmt(res['products_per_prototype'])}." , f"The total artifacts are {_fmt(inp.get('papers'))} plus {_fmt(inp.get('prototypes'))} plus {_fmt(inp.get('products'))}, which is {_fmt(res['total_artifacts'])}." ]
def alt_line(inp, res):
    return f"Check the products the other way: the products per prototype times the prototypes are {_fmt(_r5(res['products_per_prototype'] * res['prototypes']))}, which is the products." 
def alt_agrees(inp, res):
    return abs(res["products"] - res["products_per_prototype"] * res["prototypes"]) <= 0.05
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"prototypes per paper {_fmt(res['prototypes_per_paper'])}", f"products per prototype {_fmt(res['products_per_prototype'])}", f"conversion {_fmt(res['conversion_pct'])}", f"total artifacts {_fmt(res['total_artifacts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"papers": rng.randrange(10, 501), "prototypes": rng.randrange(1, 51), "products": rng.randrange(1, 21)}
        res = calc_compute(inp)
        if res["total_artifacts"] > 100:
            over += 1
    return f'100 seeded universal research to production generators: {over} over one hundred artifacts in total and {100 - over} at or under one hundred artifacts in total.'

inputs = {'papers': 100, 'prototypes': 10, 'products': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

