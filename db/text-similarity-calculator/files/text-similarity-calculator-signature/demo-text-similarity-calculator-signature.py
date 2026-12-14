"""Demo program for the Text Similarity Calculator Database (text-similarity-calculator-signature).
Run: python3 demo-text-similarity-calculator-signature.py
The calculator computes from the numbers given.
"""
# text-similarity-calculator-signature record 1: What A Text Similarity Calculator Is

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
    shared = inp.get("shared")
    if not _is_whole(shared) or shared < 0 or shared > 10000:
        return {"error": "The shared words must be a whole number from zero to ten thousand."}
    total_a = inp.get("total_a")
    if not _is_whole(total_a) or total_a < 1 or total_a > 10000:
        return {"error": "The words in first text must be a whole number from one to ten thousand."}
    total_b = inp.get("total_b")
    if not _is_whole(total_b) or total_b < 1 or total_b > 10000:
        return {"error": "The words in second text must be a whole number from one to ten thousand."}
    if shared > total_a or shared > total_b:
        return {"error": "The shared words must not exceed either text."}
    jaccard = _r5(shared / (total_a + total_b - shared))
    ov_a = _r5(shared / total_a)
    ov_b = _r5(shared / total_b)
    dice = _r5(2 * shared / (total_a + total_b))
    return {"shared": int(shared), "total_a": int(total_a), "total_b": int(total_b), "jaccard": jaccard, "overlap_a": ov_a, "overlap_b": ov_b, "dice": dice}
def _inputs_phrase(inp):
    return f"two texts of {_fmt(inp.get('total_a'))} and {_fmt(inp.get('total_b'))} words with {_fmt(inp.get('shared'))} words shared" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The jaccard is {_fmt(inp.get('shared'))} over {_fmt(inp.get('total_a'))} plus {_fmt(inp.get('total_b'))} minus {_fmt(inp.get('shared'))}, which is {_fmt(res['jaccard'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The jaccard is {_fmt(inp.get('shared'))} over the sum of the two texts minus the shared words, which is {_fmt(res['jaccard'])}." , f"The overlap with the first text is {_fmt(inp.get('shared'))} over {_fmt(inp.get('total_a'))}, which is {_fmt(res['overlap_a'])}." , f"The dice is twice {_fmt(inp.get('shared'))} over the sum of the two texts, which is {_fmt(res['dice'])}." ]
def alt_line(inp, res):
    return f"Check the dice the other way: twice the jaccard over one plus the jaccard is {_fmt(_r5(2 * res['jaccard'] / (1 + res['jaccard'])))}, which is the dice." 
def alt_agrees(inp, res):
    return abs(res["dice"] - 2 * res["jaccard"] / (1 + res["jaccard"])) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"jaccard {_fmt(res['jaccard'])}", f"overlap with first text {_fmt(res['overlap_a'])}", f"overlap with second text {_fmt(res['overlap_b'])}", f"dice {_fmt(res['dice'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 10001)
        b = rng.randrange(1, 10001)
        s = rng.randrange(0, min(a, b) + 1)
        if s / (a + b - s) > 0.5:
            over += 1
    return f'100 seeded text pairs: {over} with a jaccard over one half and {100 - over} at or under it.'

inputs = {'shared': 60, 'total_a': 100, 'total_b': 120}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

