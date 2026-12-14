"""Demo program for the Immunology Calculator Database (immunology-calculator-signature).
Run: python3 demo-immunology-calculator-signature.py
The calculator computes from the numbers given.
"""
# immunology-calculator-signature record 1: What An Immunology Calculator Is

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
    g = inp.get("igg")
    a = inp.get("iga")
    m = inp.get("igm")
    tp = inp.get("total_protein")
    for k, val, lo, hi in (("IgG", g, 100, 3000), ("IgA", a, 10, 1000), ("IgM", m, 10, 1000), ("total protein", tp, 1000, 20000)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    total = _r5(g + a + m)
    gpct = _r5(g / total * 100)
    ratio = _r5(a / m)
    share = _r5(g / tp * 100)
    return {"igg": g, "iga": a, "igm": m, "total_protein": tp,
            "total_immunoglobulin": total, "igg_pct": gpct, "iga_igm_ratio": ratio, "igg_share_of_protein": share}
def _inputs_phrase(inp):
    return f"IgG {_fmt(inp.get('igg'))}, IgA {_fmt(inp.get('iga'))}, IgM {_fmt(inp.get('igm'))}, and total protein {_fmt(inp.get('total_protein'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The whole is the three defenders added, which is {_fmt(res['total_immunoglobulin'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The whole is the three defenders added, which is {_fmt(res['total_immunoglobulin'])}." , f"The IgG share is the IgG over the whole times one hundred, which is {_fmt(res['igg_pct'])}." , f"The ratio is the IgA over the IgM, which is {_fmt(res['iga_igm_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the protein share the other way: the IgG over the total protein times one hundred is {_fmt(res['igg_share_of_protein'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["igg"] / res["total_protein"] * 100) - res["igg_share_of_protein"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"whole {_fmt(res['total_immunoglobulin'])}", f"IgG share {_fmt(res['igg_pct'])}", f"IgA over IgM {_fmt(res['iga_igm_ratio'])}", f"IgG share of protein {_fmt(res['igg_share_of_protein'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        g = rng.randrange(10000, 300001) / 100
        a = rng.randrange(1000, 100001) / 100
        m = rng.randrange(1000, 100001) / 100
        if g / (g + a + m) * 100 > 70:
            over += 1
    return f'100 seeded bloods: {over} carry more than seventy in a hundred of their defenders as IgG and {100 - over} carry seventy or less.'

inputs = {'igg': 1000, 'iga': 200, 'igm': 100, 'total_protein': 7000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

