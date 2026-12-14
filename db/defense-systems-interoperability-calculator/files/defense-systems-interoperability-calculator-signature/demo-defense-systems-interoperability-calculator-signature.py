"""Demo program for the Defense Systems Interoperability Calculator Database (defense-systems-interoperability-calculator-signature).
Run: python3 demo-defense-systems-interoperability-calculator-signature.py
The calculator computes from the numbers given.
"""
# defense-systems-interoperability-calculator-signature record 1: What A Defense Systems Interoperability Calculator Is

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
    sysn = inp.get("systems")
    sp = inp.get("shared_protocols")
    tp = inp.get("total_protocols")
    sf = inp.get("shared_formats")
    tf = inp.get("total_formats")
    for k, val, lo, hi in (("systems", sysn, 2, 100), ("shared protocols", sp, 0, 100), ("total protocols", tp, 1, 100), ("shared formats", sf, 0, 100), ("total formats", tf, 1, 100)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    ppct = _r5(sp / tp * 100)
    fpct = _r5(sf / tf * 100)
    links = _r5(sysn * (sysn - 1) / 2)
    comp = _r5((ppct + fpct) / 2)
    return {"systems": sysn, "shared_protocols": sp, "total_protocols": tp, "shared_formats": sf, "total_formats": tf,
            "protocol_pct": ppct, "format_pct": fpct, "pairwise_links": links, "composite_score": comp}
def _inputs_phrase(inp):
    return f"systems {_fmt(inp.get('systems'))}, shared tongues {_fmt(inp.get('shared_protocols'))} of {_fmt(inp.get('total_protocols'))}, and shared scripts {_fmt(inp.get('shared_formats'))} of {_fmt(inp.get('total_formats'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The tongue share is the shared tongues over all tongues times one hundred, which is {_fmt(res['protocol_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The tongue share is the shared tongues over all tongues times one hundred, which is {_fmt(res['protocol_pct'])}." , f"The script share is the shared scripts over all scripts times one hundred, which is {_fmt(res['format_pct'])}." , f"The links are the systems times the systems less one over two, which is {_fmt(res['pairwise_links'])}." ]
def alt_line(inp, res):
    return f"Check the whole score the other way: the tongue share plus the script share over two is {_fmt(res['composite_score'])}." 
def alt_agrees(inp, res):
    return abs(_r5((res["protocol_pct"] + res["format_pct"]) / 2) - res["composite_score"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"tongue share {_fmt(res['protocol_pct'])}", f"script share {_fmt(res['format_pct'])}", f"links {_fmt(res['pairwise_links'])}", f"whole score {_fmt(res['composite_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sp = rng.randrange(0, 101)
        tp = rng.randrange(1, 101)
        sf = rng.randrange(0, 101)
        tf = rng.randrange(1, 101)
        if (sp / tp * 100 + sf / tf * 100) / 2 > 70:
            over += 1
    return f'100 seeded systems: {over} score above seventy and {100 - over} score seventy or less.'

inputs = {'systems': 10, 'shared_protocols': 40, 'total_protocols': 50, 'shared_formats': 30, 'total_formats': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

