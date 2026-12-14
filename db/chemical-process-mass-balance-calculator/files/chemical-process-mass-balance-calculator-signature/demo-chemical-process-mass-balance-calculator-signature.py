"""Demo program for the Chemical Process Mass Balance Calculator Database (chemical-process-mass-balance-calculator-signature).
Run: python3 demo-chemical-process-mass-balance-calculator-signature.py
The calculator computes from the numbers given.
"""
# chemical-process-mass-balance-calculator-signature record 1: What A Chemical Process Mass Balance Calculator Is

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
    feed = inp.get("feed_kg")
    fc = inp.get("feed_conc")
    pc = inp.get("product_conc")
    rr = inp.get("recycle_ratio")
    if not _is_num(feed) or feed < 1 or feed > 1000:
        return {"error": "The feed must be a number from one to one thousand."}
    if not _is_num(fc) or fc < 0.01 or fc > 0.99:
        return {"error": "The feed concentration must be a number from one hundredth to ninety-nine hundredths."}
    if not _is_num(pc) or pc < 0.01 or pc > 1:
        return {"error": "The product concentration must be a number from one hundredth to one."}
    if not _is_num(rr) or rr < 0 or rr > 0.9:
        return {"error": "The recycle ratio must be a number from zero to nine tenths."}
    if pc < fc:
        return {"error": "The product concentration must be at least the feed concentration."}
    product = _r5(feed * fc / pc)
    waste = _r5(feed - product)
    recycle = _r5(waste * rr)
    purge = _r5(waste - recycle)
    return {"feed_kg": feed, "feed_conc": fc, "product_conc": pc,
            "recycle_ratio": rr, "product_kg": product, "waste_kg": waste,
            "recycle_kg": recycle, "purge_kg": purge}
def _inputs_phrase(inp):
    return f"a feed of {_fmt(inp.get('feed_kg'))} kilograms, a feed concentration of {_fmt(inp.get('feed_conc'))}, a product concentration of {_fmt(inp.get('product_conc'))}, and a recycle ratio of {_fmt(inp.get('recycle_ratio'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The product is {_fmt(res['product_kg'])} kilograms." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The product is the feed times the feed concentration over the product concentration, which is {_fmt(res['product_kg'])} kilograms." , f"The waste is the feed minus the product, which is {_fmt(res['waste_kg'])} kilograms." , f"The recycle is {_fmt(res['recycle_kg'])} kilograms, and the purge is {_fmt(res['purge_kg'])} kilograms." ]
def alt_line(inp, res):
    return f"Check the waste the other way: the feed minus the product is {_fmt(_r5(inp.get('feed_kg') - res['product_kg']))}, which is the waste." 
def alt_agrees(inp, res):
    return abs(res["waste_kg"] - (inp.get("feed_kg") - res["product_kg"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"product {_fmt(res['product_kg'])}", f"waste {_fmt(res['waste_kg'])}", f"recycle {_fmt(res['recycle_kg'])}", f"purge {_fmt(res['purge_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        feed = rng.randrange(1, 1001)
        fc = rng.randrange(1, 100) / 100
        pc = rng.randrange(1, 101) / 100
        if pc < fc:
            continue
        product = feed * fc / pc
        if product > feed / 2:
            over += 1
    return f'100 seeded balances: {over} recover more than half the feed as product and {100 - over} recover less.'

inputs = {'feed_kg': 100, 'feed_conc': 0.2, 'product_conc': 0.4, 'recycle_ratio': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

