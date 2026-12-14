"""Demo program for the Pathology Image Analysis Calculator Database (pathology-image-analysis-calculator-signature).
Run: python3 demo-pathology-image-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# pathology-image-analysis-calculator-signature record 1: What A Pathology Image Analysis Calculator Is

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
    total = inp.get("total_px")
    pos = inp.get("pos_px")
    weak = inp.get("weak_pct")
    mod = inp.get("mod_pct")
    strong = inp.get("strong_pct")
    if not _is_whole(total) or total < 100 or total > 100000000:
        return {"error": "The total pixels must be a whole number from one hundred to one hundred million."}
    if not _is_whole(pos) or pos < 0 or pos > total:
        return {"error": "The positive pixels must be a whole number from zero to the total pixels."}
    if not _is_num(weak) or weak < 0 or weak > 100:
        return {"error": "The weak staining must be a number from zero to one hundred."}
    if not _is_num(mod) or mod < 0 or mod > 100:
        return {"error": "The moderate staining must be a number from zero to one hundred."}
    if not _is_num(strong) or strong < 0 or strong > 100:
        return {"error": "The strong staining must be a number from zero to one hundred."}
    if weak + mod + strong > 100:
        return {"error": "The weak, moderate, and strong staining shares must add to no more than one hundred."}
    pos_pct = _r5(pos / total * 100)
    neg_pct = _r5(100 - pos_pct)
    h_score = _r5(weak + 2 * mod + 3 * strong)
    return {"total_px": int(total), "pos_px": int(pos), "weak_pct": weak,
            "mod_pct": mod, "strong_pct": strong, "pos_pct": pos_pct,
            "neg_pct": neg_pct, "h_score": h_score}
def _inputs_phrase(inp):
    return f"an image of {_fmt(inp.get('total_px'))} pixels with {_fmt(inp.get('pos_px'))} positive, stained weak {_fmt(inp.get('weak_pct'))}, moderate {_fmt(inp.get('mod_pct'))}, and strong {_fmt(inp.get('strong_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The positive share is {_fmt(inp.get('pos_px'))} over {_fmt(inp.get('total_px'))} times one hundred, which is {_fmt(res['pos_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The positive share is {_fmt(inp.get('pos_px'))} over {_fmt(inp.get('total_px'))} times one hundred, which is {_fmt(res['pos_pct'])}." , f"The negative share is one hundred minus {_fmt(res['pos_pct'])}, which is {_fmt(res['neg_pct'])}." , f"The H score is {_fmt(inp.get('weak_pct'))} plus twice {_fmt(inp.get('mod_pct'))} plus three times {_fmt(inp.get('strong_pct'))}, which is {_fmt(res['h_score'])}." ]
def alt_line(inp, res):
    return f"Check the shares the other way: the positive share plus the negative share is {_fmt(_r5(res['pos_pct'] + res['neg_pct']))}, which is one hundred." 
def alt_agrees(inp, res):
    return abs((res["pos_pct"] + res["neg_pct"]) - 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"positive share {_fmt(res['pos_pct'])}", f"negative share {_fmt(res['neg_pct'])}", f"H score {_fmt(res['h_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(100, 100000001)
        p = rng.randrange(0, t + 1)
        if p / t * 100 > 25:
            over += 1
    return f'100 seeded images: {over} with a positive share over twenty-five percent and {100 - over} at or under it.'

inputs = {'total_px': 1000000, 'pos_px': 250000, 'weak_pct': 10, 'mod_pct': 10, 'strong_pct': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

