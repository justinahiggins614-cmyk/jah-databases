"""Demo program for the Linguistic Frequency Calculator Database (linguistic-frequency-calculator-signature).
Run: python3 demo-linguistic-frequency-calculator-signature.py
The calculator computes from the numbers given.
"""
# linguistic-frequency-calculator-signature record 1: What A Linguistic Frequency Calculator Is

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
    words = inp.get("words")
    if not _is_whole(words) or words < 100 or words > 100000:
        return {"error": "The words must be a whole number from one hundred to one hundred thousand."}
    target = inp.get("target")
    if not _is_whole(target) or target < 0 or target > 10000:
        return {"error": "The target words must be a whole number from zero to ten thousand."}
    texts = inp.get("texts")
    if not _is_whole(texts) or texts < 1 or texts > 1000:
        return {"error": "The texts must be a whole number from one to one thousand."}
    if target > words:
        return {"error": "The target words must not exceed the words."}
    freq = _r5(target / words * 1000)
    share = _r5(target / words)
    per_text = _r5(target / texts)
    wpt = _r5(words / texts)
    return {"words": int(words), "target": int(target), "texts": int(texts), "frequency": freq, "share": share, "per_text": per_text, "words_per_text": wpt}
def _inputs_phrase(inp):
    return f"a corpus of {_fmt(inp.get('words'))} words with {_fmt(inp.get('target'))} target words across {_fmt(inp.get('texts'))} texts" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The frequency is {_fmt(inp.get('target'))} over {_fmt(inp.get('words'))} times one thousand, which is {_fmt(res['frequency'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The frequency is {_fmt(inp.get('target'))} over {_fmt(inp.get('words'))} times one thousand, which is {_fmt(res['frequency'])}." , f"The share is {_fmt(inp.get('target'))} over {_fmt(inp.get('words'))}, which is {_fmt(res['share'])}." , f"The target words per text are {_fmt(inp.get('target'))} over {_fmt(inp.get('texts'))}, which is {_fmt(res['per_text'])}." ]
def alt_line(inp, res):
    return f"Check the frequency the other way: the share times one thousand is {_fmt(_r5(res['share'] * 1000))}, which is the frequency." 
def alt_agrees(inp, res):
    return abs(res["frequency"] - res["share"] * 1000) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"frequency per thousand {_fmt(res['frequency'])}", f"share {_fmt(res['share'])}", f"target words per text {_fmt(res['per_text'])}", f"words per text {_fmt(res['words_per_text'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(100, 100001)
        t = rng.randrange(0, min(w, 10000) + 1)
        if t / w * 1000 > 20:
            over += 1
    return f'100 seeded corpora: {over} with a frequency over twenty per thousand and {100 - over} at or under it.'

inputs = {'words': 10000, 'target': 250, 'texts': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

