"""Demo program for the Phonetics Calculator Database (phonetics-calculator-signature).
Run: python3 demo-phonetics-calculator-signature.py
The calculator computes from the numbers given.
"""
# phonetics-calculator-signature record 1: What A Phonetics Calculator Is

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
    phonemes = inp.get("phonemes")
    if not _is_whole(phonemes) or phonemes < 1 or phonemes > 200:
        return {"error": "The phonemes must be a whole number from one to two hundred."}
    syllables = inp.get("syllables")
    if not _is_whole(syllables) or syllables < 1 or syllables > 1000:
        return {"error": "The syllables must be a whole number from one to one thousand."}
    words = inp.get("words")
    if not _is_whole(words) or words < 1 or words > 10000:
        return {"error": "The words must be a whole number from one to ten thousand."}
    pps = _r5(phonemes / syllables)
    ppw = _r5(phonemes / words)
    spw = _r5(syllables / words)
    wps = _r5(words / syllables)
    return {"phonemes": int(phonemes), "syllables": int(syllables), "words": int(words), "phonemes_per_syllable": pps, "phonemes_per_word": ppw, "syllables_per_word": spw, "words_per_syllable": wps}
def _inputs_phrase(inp):
    return f"a passage of {_fmt(inp.get('phonemes'))} phonemes in {_fmt(inp.get('syllables'))} syllables across {_fmt(inp.get('words'))} words" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The phonemes per syllable are {_fmt(inp.get('phonemes'))} over {_fmt(inp.get('syllables'))}, which is {_fmt(res['phonemes_per_syllable'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The phonemes per syllable are {_fmt(inp.get('phonemes'))} over {_fmt(inp.get('syllables'))}, which is {_fmt(res['phonemes_per_syllable'])}." , f"The phonemes per word are {_fmt(inp.get('phonemes'))} over {_fmt(inp.get('words'))}, which is {_fmt(res['phonemes_per_word'])}." , f"The syllables per word are {_fmt(inp.get('syllables'))} over {_fmt(inp.get('words'))}, which is {_fmt(res['syllables_per_word'])}." ]
def alt_line(inp, res):
    return f"Check the phonemes the other way: the phonemes per syllable times the syllables are {_fmt(_r5(res['phonemes_per_syllable'] * res['syllables']))}, which is the phonemes." 
def alt_agrees(inp, res):
    return abs(res["phonemes_per_syllable"] * res["syllables"] - res["phonemes"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"phonemes per syllable {_fmt(res['phonemes_per_syllable'])}", f"phonemes per word {_fmt(res['phonemes_per_word'])}", f"syllables per word {_fmt(res['syllables_per_word'])}", f"words per syllable {_fmt(res['words_per_syllable'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        p = rng.randrange(1, 201)
        s = rng.randrange(1, 1001)
        if p / s > 2:
            over += 1
    return f'100 seeded passages: {over} with over two phonemes per syllable and {100 - over} at or under two.'

inputs = {'phonemes': 44, 'syllables': 20, 'words': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

