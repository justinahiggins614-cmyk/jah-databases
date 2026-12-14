"""Demo program for the Art Conservation Calculator Database (art-conservation-calculator-signature).
Run: python3 demo-art-conservation-calculator-signature.py
The calculator computes from the numbers given.
"""
# art-conservation-calculator-signature record 1: What An Art Conservation Calculator Is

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
    artworks = inp.get("artworks")
    if not _is_whole(artworks) or artworks < 1 or artworks > 10000:
        return {"error": "The artworks must be a whole number from one to ten thousand."}
    hours = inp.get("hours")
    if not _is_num(hours) or hours < 1 or hours > 100000:
        return {"error": "The hours must be a number from one to one hundred thousand."}
    cost_k = inp.get("cost_k")
    if not _is_num(cost_k) or cost_k < 1 or cost_k > 100000:
        return {"error": "The cost in thousands must be a number from one to one hundred thousand."}
    hpa = _r5(hours / artworks)
    cpa = _r5(cost_k / artworks)
    cph = _r5(cost_k / hours)
    aph = _r5(artworks / hours)
    return {"artworks": int(artworks), "hours": hours, "cost_k": cost_k, "hours_per_artwork": hpa, "cost_per_artwork": cpa, "cost_per_hour": cph, "artworks_per_hour": aph}
def _inputs_phrase(inp):
    return f"a studio of {_fmt(inp.get('artworks'))} artworks with {_fmt(inp.get('hours'))} hours of work and a cost of {_fmt(inp.get('cost_k'))} thousand" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The hours per artwork are {_fmt(inp.get('hours'))} over {_fmt(inp.get('artworks'))}, which is {_fmt(res['hours_per_artwork'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The hours per artwork are {_fmt(inp.get('hours'))} over {_fmt(inp.get('artworks'))}, which is {_fmt(res['hours_per_artwork'])}." , f"The cost per artwork is {_fmt(inp.get('cost_k'))} over {_fmt(inp.get('artworks'))}, which is {_fmt(res['cost_per_artwork'])}." , f"The artworks per hour are {_fmt(inp.get('artworks'))} over {_fmt(inp.get('hours'))}, which is {_fmt(res['artworks_per_hour'])}." ]
def alt_line(inp, res):
    return f"Check the cost the other way: the cost per hour times the hours are {_fmt(_r5(res['cost_per_hour'] * res['hours']))}, which is the cost." 
def alt_agrees(inp, res):
    return abs(res["cost_per_hour"] * res["hours"] - res["cost_k"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"hours per artwork {_fmt(res['hours_per_artwork'])}", f"cost per artwork {_fmt(res['cost_per_artwork'])}", f"cost per hour {_fmt(res['cost_per_hour'])}", f"artworks per hour {_fmt(res['artworks_per_hour'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 10001)
        h = rng.randrange(100, 10000001) / 100.0
        if h / a > 20:
            over += 1
    return f'100 seeded studios: {over} with over twenty hours per artwork and {100 - over} at or under twenty.'

inputs = {'artworks': 40, 'hours': 800, 'cost_k': 120}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

