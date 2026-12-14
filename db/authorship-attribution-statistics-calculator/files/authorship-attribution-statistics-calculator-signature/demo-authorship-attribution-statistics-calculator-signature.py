"""Demo program for the Authorship Attribution Statistics Calculator Database (authorship-attribution-statistics-calculator-signature).
Run: python3 demo-authorship-attribution-statistics-calculator-signature.py
The calculator computes from the numbers given.
"""
# authorship-attribution-statistics-calculator-signature record 1: What An Authorship Attribution Statistics Calculator Is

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
    texts = inp.get("texts")
    if not _is_whole(texts) or texts < 1 or texts > 1000:
        return {"error": "The texts must be a whole number from one to one thousand."}
    markers = inp.get("markers")
    if not _is_whole(markers) or markers < 1 or markers > 10000:
        return {"error": "The markers must be a whole number from one to ten thousand."}
    matches = inp.get("matches")
    if not _is_whole(matches) or matches < 0 or matches > 10000:
        return {"error": "The matches must be a whole number from zero to ten thousand."}
    if matches > markers:
        return {"error": "The matches must not exceed the markers."}
    mpt = _r5(markers / texts)
    rate = _r5(matches / markers)
    pct = _r5(rate * 100)
    score = _r5(matches / texts)
    return {"texts": int(texts), "markers": int(markers), "matches": int(matches), "markers_per_text": mpt, "match_rate": rate, "match_pct": pct, "distinct_score": score}
def _inputs_phrase(inp):
    return f"a set of {_fmt(inp.get('texts'))} texts with {_fmt(inp.get('markers'))} markers and {_fmt(inp.get('matches'))} matches" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The match rate is {_fmt(inp.get('matches'))} over {_fmt(inp.get('markers'))}, which is {_fmt(res['match_rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The markers per text are {_fmt(inp.get('markers'))} over {_fmt(inp.get('texts'))}, which is {_fmt(res['markers_per_text'])}." , f"The match rate is {_fmt(inp.get('matches'))} over {_fmt(inp.get('markers'))}, which is {_fmt(res['match_rate'])}." , f"The distinct score is {_fmt(inp.get('matches'))} over {_fmt(inp.get('texts'))}, which is {_fmt(res['distinct_score'])}." ]
def alt_line(inp, res):
    return f"Check the match percent the other way: the match rate times one hundred is {_fmt(_r5(res['match_rate'] * 100))}, which is the match percent." 
def alt_agrees(inp, res):
    return abs(res["match_pct"] - res["match_rate"] * 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"markers per text {_fmt(res['markers_per_text'])}", f"match rate {_fmt(res['match_rate'])}", f"match percent {_fmt(res['match_pct'])}", f"distinct score {_fmt(res['distinct_score'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 10001)
        x = rng.randrange(0, m + 1)
        if x / m > 0.75:
            over += 1
    return f'100 seeded text sets: {over} with a match rate over three quarters and {100 - over} at or under it.'

inputs = {'texts': 20, 'markers': 200, 'matches': 150}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

