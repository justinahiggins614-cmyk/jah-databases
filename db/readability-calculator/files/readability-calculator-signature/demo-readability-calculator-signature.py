"""Demo program for the Readability Calculator Database (readability-calculator-signature).
Run: python3 demo-readability-calculator-signature.py
The calculator computes from the numbers given.
"""
# readability-calculator-signature record 1: What A Readability Calculator Is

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
    if not _is_whole(words) or words < 10 or words > 10000:
        return {"error": "The words must be a whole number from ten to ten thousand."}
    sentences = inp.get("sentences")
    if not _is_whole(sentences) or sentences < 1 or sentences > 1000:
        return {"error": "The sentences must be a whole number from one to one thousand."}
    syllables = inp.get("syllables")
    if not _is_whole(syllables) or syllables < 1 or syllables > 50000:
        return {"error": "The syllables must be a whole number from one to fifty thousand."}
    wps = _r5(words / sentences)
    spw = _r5(syllables / words)
    flesch = _r5(206.835 - 1.015 * wps - 84.6 * spw)
    grade = _r5(0.39 * wps + 11.8 * spw - 15.59)
    return {"words": int(words), "sentences": int(sentences), "syllables": int(syllables), "words_per_sentence": wps, "syllables_per_word": spw, "flesch_like": flesch, "grade_like": grade}
def _inputs_phrase(inp):
    return f"a text of {_fmt(inp.get('words'))} words in {_fmt(inp.get('sentences'))} sentences with {_fmt(inp.get('syllables'))} syllables" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The words per sentence are {_fmt(inp.get('words'))} over {_fmt(inp.get('sentences'))}, which is {_fmt(res['words_per_sentence'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The words per sentence are {_fmt(inp.get('words'))} over {_fmt(inp.get('sentences'))}, which is {_fmt(res['words_per_sentence'])}." , f"The syllables per word are {_fmt(inp.get('syllables'))} over {_fmt(inp.get('words'))}, which is {_fmt(res['syllables_per_word'])}." , f"The ease score is two hundred six point eight three five minus one point zero one five times {_fmt(res['words_per_sentence'])} minus eighty-four point six times {_fmt(res['syllables_per_word'])}, which is {_fmt(res['flesch_like'])}." ]
def alt_line(inp, res):
    return f"Check the grade the other way: zero point three nine times {_fmt(res['words_per_sentence'])} plus eleven point eight times {_fmt(res['syllables_per_word'])} minus fifteen point five nine is {_fmt(_r5(0.39 * res['words_per_sentence'] + 11.8 * res['syllables_per_word'] - 15.59))}, which is the grade." 
def alt_agrees(inp, res):
    return abs(res["grade_like"] - (0.39 * res["words_per_sentence"] + 11.8 * res["syllables_per_word"] - 15.59)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"words per sentence {_fmt(res['words_per_sentence'])}", f"syllables per word {_fmt(res['syllables_per_word'])}", f"ease score {_fmt(res['flesch_like'])}", f"grade score {_fmt(res['grade_like'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        w = rng.randrange(10, 10001)
        s = rng.randrange(1, 1001)
        if w / s > 20:
            over += 1
    return f'100 seeded texts: {over} with over twenty words per sentence and {100 - over} at or under twenty.'

inputs = {'words': 200, 'sentences': 10, 'syllables': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

