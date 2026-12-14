"""Demo program for the Universal Equation Discovery Calculator Database (universal-equation-discovery-calculator-signature).
Run: python3 demo-universal-equation-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-equation-discovery-calculator-signature record 1: What An Universal Equation Discovery Calculator Is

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
    data_points = inp.get("data_points")
    candidates = inp.get("candidates")
    terms = inp.get("terms")
    discovered = inp.get("discovered")
    if not _is_whole(data_points) or data_points < 1 or data_points > 1000000:
        return {"error": "The data point count must be a whole number from one to one million."}
    if not _is_whole(candidates) or candidates < 1 or candidates > 100000:
        return {"error": "The candidate count must be a whole number from one to one hundred thousand."}
    if not _is_whole(terms) or terms < 1 or terms > 1000:
        return {"error": "The term count must be a whole number from one to one thousand."}
    if not _is_whole(discovered) or discovered < 0 or discovered > 100000:
        return {"error": "The discovered count must be a whole number from zero to one hundred thousand."}
    candidates_per_point = _r5(inp.get("candidates") / inp.get("data_points") if inp.get("data_points") > 0 else 0)
    terms_per_candidate = _r5(inp.get("terms") / inp.get("candidates") if inp.get("candidates") > 0 else 0)
    discovery_rate = _r5(inp.get("discovered") / inp.get("candidates") * 100 if inp.get("candidates") > 0 else 0)
    total_terms = _r5(inp.get("terms") * inp.get("discovered"))
    return {"data_points": data_points, "candidates": candidates, "terms": terms, "discovered": discovered, "candidates_per_point": candidates_per_point, "terms_per_candidate": terms_per_candidate, "discovery_rate": discovery_rate, "total_terms": total_terms}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('data_points'))}, {_fmt(inp.get('candidates'))}, {_fmt(inp.get('terms'))}, and {_fmt(inp.get('discovered'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The candidates per point is {_fmt(res['candidates_per_point'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The candidates per point are the candidates over the data points, which is {_fmt(res['candidates_per_point'])}." , f"The terms per candidate are the terms over the candidates, which is {_fmt(res['terms_per_candidate'])}." , f"The discovery rate is the discovered over the candidates, times one hundred, which is {_fmt(res['discovery_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the candidates per point times the data points gives {_fmt(_r5(res['candidates_per_point'] * (inp.get('data_points'))))} which is the candidate count." 
def alt_agrees(inp, res):
    return abs(_r5(res['candidates_per_point'] * (inp.get('data_points'))) - (inp.get('candidates'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"candidates per point {_fmt(res['candidates_per_point'])}", f"terms per candidate {_fmt(res['terms_per_candidate'])}", f"discovery rate {_fmt(res['discovery_rate'])}", f"total terms {_fmt(res['total_terms'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'data_points': rng.randrange(1, 1000001), 'candidates': rng.randrange(1, 100001), 'terms': rng.randrange(1, 1001), 'discovered': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["candidates_per_point"] > 0.05:
            over += 1
    return f'100 seeded sets: {over} have a candidates per point above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'data_points': 10000, 'candidates': 500, 'terms': 20, 'discovered': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

