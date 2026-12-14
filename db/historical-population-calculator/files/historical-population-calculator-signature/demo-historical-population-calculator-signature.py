"""Demo program for the Historical Population Calculator Database (historical-population-calculator-signature).
Run: python3 demo-historical-population-calculator-signature.py
The calculator computes from the numbers given.
"""
# historical-population-calculator-signature record 1: What A Historical Population Calculator Is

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
    start_pop = inp.get("start_pop")
    if not _is_whole(start_pop) or start_pop < 100 or start_pop > 10000000:
        return {"error": "The start population must be a whole number from one hundred to ten million."}
    end_pop = inp.get("end_pop")
    if not _is_whole(end_pop) or end_pop < 100 or end_pop > 10000000:
        return {"error": "The end population must be a whole number from one hundred to ten million."}
    years = inp.get("years")
    if not _is_whole(years) or years < 1 or years > 10000:
        return {"error": "The years must be a whole number from one to ten thousand."}
    growth = _r5(end_pop - start_pop)
    gpct = _r5(growth / start_pop * 100)
    ag = _r5(growth / years)
    ar = _r5(gpct / years)
    return {"start_pop": int(start_pop), "end_pop": int(end_pop), "years": int(years), "growth": growth, "growth_pct": gpct, "annual_growth": ag, "annual_rate": ar}
def _inputs_phrase(inp):
    return f"a people of {_fmt(inp.get('start_pop'))} growing to {_fmt(inp.get('end_pop'))} over {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The growth percent is {_fmt(inp.get('end_pop'))} minus {_fmt(inp.get('start_pop'))} over {_fmt(inp.get('start_pop'))} times one hundred, which is {_fmt(res['growth_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The growth is {_fmt(inp.get('end_pop'))} minus {_fmt(inp.get('start_pop'))}, which is {_fmt(res['growth'])}." , f"The growth percent is {_fmt(res['growth'])} over {_fmt(inp.get('start_pop'))} times one hundred, which is {_fmt(res['growth_pct'])}." , f"The annual growth is {_fmt(res['growth'])} over {_fmt(inp.get('years'))}, which is {_fmt(res['annual_growth'])}." ]
def alt_line(inp, res):
    return f"Check the growth the other way: the annual growth times the years are {_fmt(_r5(res['annual_growth'] * res['years']))}, which is the growth." 
def alt_agrees(inp, res):
    return abs(res["annual_growth"] * res["years"] - res["growth"]) <= 0.1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"growth {_fmt(res['growth'])}", f"growth percent {_fmt(res['growth_pct'])}", f"annual growth {_fmt(res['annual_growth'])}", f"annual rate {_fmt(res['annual_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(100, 10000001)
        e = rng.randrange(100, 10000001)
        if (e - s) / s * 100 > 50:
            over += 1
    return f'100 seeded peoples: {over} with growth over fifty percent and {100 - over} at or under it.'

inputs = {'start_pop': 100000, 'end_pop': 150000, 'years': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

