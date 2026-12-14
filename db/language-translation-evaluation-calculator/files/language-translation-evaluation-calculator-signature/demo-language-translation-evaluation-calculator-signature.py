"""Demo program for the Language Translation Evaluation Calculator Database (language-translation-evaluation-calculator-signature).
Run: python3 demo-language-translation-evaluation-calculator-signature.py
The calculator computes from the numbers given.
"""
# language-translation-evaluation-calculator-signature record 1: What A Language Translation Evaluation Calculator Is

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
    sentences = inp.get("sentences")
    if not _is_whole(sentences) or sentences < 1 or sentences > 10000:
        return {"error": "The sentences must be a whole number from one to ten thousand."}
    matched = inp.get("matched")
    if not _is_whole(matched) or matched < 0 or matched > 10000:
        return {"error": "The matched sentences must be a whole number from zero to ten thousand."}
    words = inp.get("words")
    if not _is_whole(words) or words < 1 or words > 100000:
        return {"error": "The words must be a whole number from one to one hundred thousand."}
    if matched > sentences:
        return {"error": "The matched sentences must not exceed the sentences."}
    rate = _r5(matched / sentences)
    pct = _r5(rate * 100)
    wps = _r5(words / sentences)
    mwords = _r5(words * rate)
    return {"sentences": int(sentences), "matched": int(matched), "words": int(words), "match_rate": rate, "match_pct": pct, "words_per_sentence": wps, "matched_words": mwords}
def _inputs_phrase(inp):
    return f"a translation of {_fmt(inp.get('sentences'))} sentences with {_fmt(inp.get('matched'))} matched and {_fmt(inp.get('words'))} words" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The match rate is {_fmt(inp.get('matched'))} over {_fmt(inp.get('sentences'))}, which is {_fmt(res['match_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The match rate is {_fmt(inp.get('matched'))} over {_fmt(inp.get('sentences'))}, which is {_fmt(res['match_rate'])}." , f"The match percent is the match rate times one hundred, which is {_fmt(res['match_pct'])}." , f"The matched words are {_fmt(inp.get('words'))} times {_fmt(res['match_rate'])}, which is {_fmt(res['matched_words'])}." ]
def alt_line(inp, res):
    return f"Check the matched words the other way: the words times the match rate are {_fmt(_r5(res['words'] * res['match_rate']))}, which is the matched words." 
def alt_agrees(inp, res):
    return abs(res["matched_words"] - res["words"] * res["match_rate"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"match rate {_fmt(res['match_rate'])}", f"match percent {_fmt(res['match_pct'])}", f"words per sentence {_fmt(res['words_per_sentence'])}", f"matched words {_fmt(res['matched_words'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10001)
        m = rng.randrange(0, s + 1)
        if m / s > 0.8:
            over += 1
    return f'100 seeded translations: {over} with a match rate over four fifths and {100 - over} at or under it.'

inputs = {'sentences': 100, 'matched': 80, 'words': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

