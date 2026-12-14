"""Demo program for the Portfolio Optimization Calculator Database (portfolio-optimization-calculator-signature).
Run: python3 demo-portfolio-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# portfolio-optimization-calculator-signature record 1: What A Portfolio Optimization Calculator Is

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
    ra = inp.get("ret_a")
    rb = inp.get("ret_b")
    sa = inp.get("sd_a")
    sb = inp.get("sd_b")
    cp = inp.get("corr_pct")
    for k, v, lo, hi in (("expected return A", ra, 0, 30), ("expected return B", rb, 0, 30), ("risk A", sa, 1, 50), ("risk B", sb, 1, 50)):
        if not _is_num(v) or v < lo or v > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    if not _is_whole(cp) or cp < -90 or cp > 90:
        return {"error": "The correlation percent must be a whole number from minus ninety to ninety."}
    c = cp / 100
    va = _r5(sa * sa)
    vb = _r5(sb * sb)
    cov = _r5(c * sa * sb)
    den = _r5(va + vb - 2 * cov)
    raw = (vb - cov) / den
    wa = _r5(min(1, max(0, raw)))
    wb = _r5(1 - wa)
    pr = _r5(wa * ra + wb * rb)
    risk = _r5(math.sqrt(max(0, wa * wa * va + wb * wb * vb + 2 * wa * wb * cov)))
    return {"ret_a": ra, "ret_b": rb, "sd_a": sa, "sd_b": sb, "corr_pct": cp,
            "weight_a": wa, "weight_b": wb, "port_return": pr, "port_risk": risk}
def _inputs_phrase(inp):
    return f"returns {_fmt(inp.get('ret_a'))} and {_fmt(inp.get('ret_b'))} with risks {_fmt(inp.get('sd_a'))} and {_fmt(inp.get('sd_b'))} and correlation {_fmt(inp.get('corr_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The weight on the first holding is the second risk squared less the joint move over the sum of the risks squared less twice the joint move, which is {_fmt(res['weight_a'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The first risk squared is {_fmt(_r5(res['sd_a'] * res['sd_a']))}, and the second risk squared is {_fmt(_r5(res['sd_b'] * res['sd_b']))}." , f"The weight on the first holding is {_fmt(res['weight_a'])}, and the weight on the second holding is {_fmt(res['weight_b'])}." , f"The mix return is {_fmt(res['port_return'])}, and the mix risk is {_fmt(res['port_risk'])}." ]
def alt_line(inp, res):
    return f"Check the weights the other way: the two weights added are {_fmt(_r5(res['weight_a'] + res['weight_b']))}, which is one." 
def alt_agrees(inp, res):
    return abs(_r5(res["weight_a"] + res["weight_b"]) - 1) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"weight A {_fmt(res['weight_a'])}", f"weight B {_fmt(res['weight_b'])}", f"mix return {_fmt(res['port_return'])}", f"mix risk {_fmt(res['port_risk'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sa = rng.randrange(100, 5001) / 100
        sb = rng.randrange(100, 5001) / 100
        c = rng.randrange(-90, 91) / 100
        va = sa * sa
        vb = sb * sb
        cov = c * sa * sb
        den = va + vb - 2 * cov
        wa = min(1, max(0, (vb - cov) / den))
        if wa > 0.5:
            over += 1
    return f'100 seeded mixes: {over} put the larger weight on the first holding and {100 - over} put it on the second.'

inputs = {'ret_a': 8, 'ret_b': 12, 'sd_a': 10, 'sd_b': 16, 'corr_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

